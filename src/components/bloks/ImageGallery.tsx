import SbImage from "@/components/ui/SbImage";
import Section from "@/components/ui/Section";
import { hasAsset, type AssetValue } from "@/lib/storyblok/assets";
import type { ImageGalleryContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function ImageGallery({ block, editable }: BlokProps<ImageGalleryContent>) {
  const images = (Array.isArray(block.images) ? block.images : []).filter((a) => hasAsset(a as AssetValue)) as AssetValue[];
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {images.length === 0 ? (
        <EmptyState label="Add images" />
      ) : (
        <ul className="gallery" role="list">
          {images.map((image, i) => (
            <li key={image.id ?? i}>
              <figure>
                <SbImage asset={image} sizes="(min-width: 960px) 33vw, 100vw" className="rounded" />
                {image.title && <figcaption>{image.title}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
