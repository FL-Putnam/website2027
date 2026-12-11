import type { BlockContent } from "@storyblok/react";
import { IMAGE_POSITIONS, pick } from "@schema/options";
import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import SbImage from "@/components/ui/SbImage";
import Section from "@/components/ui/Section";
import { hasAsset } from "@/lib/storyblok/assets";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { TextImageContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function TextImage({ block, editable }: BlokProps<TextImageContent>) {
  const position = pick(IMAGE_POSITIONS, block.image_position, "right");
  const buttons = (Array.isArray(block.buttons) ? block.buttons : []) as BlockContent[];
  return (
    <Section block={block} editable={editable}>
      <div className={`text-image text-image--image-${position}`}>
        <div className="text-image__text">
          {block.heading && <h2 className="title-3">{block.heading}</h2>}
          {isRichTextEmpty(block.text) ? <EmptyState label="Add text" /> : <RichText doc={block.text} />}
          {buttons.length > 0 && (
            <div className="button-row">
              {buttons.map((b) => (
                <StoryblokBlock key={b._uid} block={b} />
              ))}
            </div>
          )}
        </div>
        <div className="text-image__image">
          {hasAsset(block.image) ? (
            <SbImage asset={block.image} sizes="(min-width: 960px) 50vw, 100vw" className="rounded" />
          ) : (
            <EmptyState label="Add an image" />
          )}
        </div>
      </div>
    </Section>
  );
}
