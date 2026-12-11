import SbImage from "@/components/ui/SbImage";
import { hasAsset } from "@/lib/storyblok/assets";
import type { ChartImageContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function ChartImage({ block, editable }: BlokProps<ChartImageContent>) {
  return (
    <figure className="inline-figure chart" {...editable}>
      <figcaption className="chart__title title-6">{block.title || <EmptyState label="Add a chart title" />}</figcaption>
      {hasAsset(block.image) ? (
        <SbImage asset={block.image} sizes="(min-width: 960px) 960px, 100vw" />
      ) : (
        <EmptyState label="Add the chart image" />
      )}
      {block.source && <p className="chart__source">{block.source}</p>}
    </figure>
  );
}
