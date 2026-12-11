import type { CSSProperties } from "react";
import type { BlockContent } from "@storyblok/react";
import { HERO_LAYOUTS, OVERLAYS, pick } from "@schema/options";
import RichText from "@/components/ui/RichText";
import SbImage from "@/components/ui/SbImage";
import Sketch from "@/components/ui/Sketch";
import { assetDimensions, hasAsset } from "@/lib/storyblok/assets";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { ButtonContent, HeroContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/**
 * Hero banner. Layouts: left-aligned or centered over an optional background
 * image or video; split with an image; split with a sketch collage (homepage
 * draft, BUILD-SPEC: Client homepage draft).
 */
export default function Hero({ block, editable }: BlokProps<HeroContent>) {
  const layout = pick(HERO_LAYOUTS, block.layout, "left");
  const overlay = pick(OVERLAYS, block.overlay, "medium");
  const split = layout === "split_image" || layout === "split_collage";
  const background = !split && hasAsset(block.image);
  const buttons = (Array.isArray(block.buttons) ? block.buttons : []) as ButtonContent[];
  const collage = (Array.isArray(block.collage) ? block.collage : []) as BlockContent[];
  const video = !split && hasAsset(block.video) ? block.video : null;
  const dims = hasAsset(block.image) ? assetDimensions(block.image.filename) : null;
  const imageRatio = dims ? `${dims.width} / ${dims.height}` : null;

  const copy = (
    <div className="hero__copy">
      {block.eyebrow && <p className="overline hero__overline">{block.eyebrow}</p>}
      <h1 className="title-1 hero__headline">{block.headline || <EmptyState label="Add a headline" />}</h1>
      <RichText doc={block.subheadline} className="hero__lead" />
      {buttons.length > 0 && (
        <div className="button-row">
          {buttons.map((button) => (
            <StoryblokBlock key={button._uid} block={button as BlockContent} />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section
      className={`hero hero--${layout} ${background || video ? `hero--has-media hero--overlay-${overlay}` : ""}`}
      {...editable}
    >
      {(background || video) && (
        <div className="hero__media" aria-hidden="true">
          {background && <SbImage asset={block.image} fill priority sizes="100vw" decorative />}
          {video && (
            <video className="hero__video" autoPlay muted loop playsInline preload="none">
              <source src={video.filename} />
            </video>
          )}
        </div>
      )}
      {!split && (
        <Sketch
          name={block.sketch}
          position={block.sketch_position}
          scale={block.sketch_scale}
          opacity={block.sketch_opacity}
          flip={block.sketch_flip}
        />
      )}
      <div className="container hero__inner">
        {copy}
        {layout === "split_image" && (
          <div
            className="hero__visual hero__visual--image"
            style={imageRatio ? ({ "--hero-image-ratio": imageRatio } as CSSProperties) : undefined}
          >
            {hasAsset(block.image) ? (
              <SbImage asset={block.image} fill priority sizes="(min-width: 960px) 55vw, 100vw" />
            ) : (
              <EmptyState label="Add an image (Image and sketch tab)" />
            )}
          </div>
        )}
        {layout === "split_collage" && (
          <div className="hero__visual hero__collage">
            <Sketch
              name={block.sketch}
              position="full"
              scale={block.sketch_scale}
              opacity="100"
              flip={block.sketch_flip}
            />
            {collage.map((item) => (
              <StoryblokBlock key={item._uid} block={item} />
            ))}
            {!block.sketch && collage.length === 0 && (
              <EmptyState label="Pick a sketch and add up to three color blocks (Image and sketch tab)" />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
