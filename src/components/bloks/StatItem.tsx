import type { StatItemContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function StatItem({ block, editable }: BlokProps<StatItemContent>) {
  return (
    <div className="stat" {...editable}>
      <dt className="stat__label">{block.label || <EmptyState label="Add a label" />}</dt>
      <dd className="stat__value title-2">{block.value || <EmptyState label="Add the figure" />}</dd>
      {block.note && <dd className="stat__note">{block.note}</dd>}
    </div>
  );
}
