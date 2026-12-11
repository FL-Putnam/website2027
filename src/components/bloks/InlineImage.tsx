import SbImage from "@/components/ui/SbImage";
import { hasAsset } from "@/lib/storyblok/assets";
import type { InlineImageContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function InlineImage({ block, editable }: BlokProps<InlineImageContent>) {
  return (
    <figure className={`inline-figure ${block.wide ? "inline-figure--wide" : ""}`} {...editable}>
      {hasAsset(block.image) ? (
        <SbImage asset={block.image} sizes="(min-width: 960px) 960px, 100vw" />
      ) : (
        <EmptyState label="Add an image" />
      )}
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}
