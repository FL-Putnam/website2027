import type { StoryblokBlockComponentProps, StoryblokBlockData } from "@storyblok/react";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import EmptyState from "./EmptyState";

type Props = StoryblokBlockComponentProps<{ columns?: StoryblokBlockData[] }>;

export default function Grid({ block, editable }: Props) {
  const columns = block.columns ?? [];
  return (
    <section className="section section--alt" {...editable}>
      <div className="container grid">
        {columns.length === 0 ? (
          <EmptyState label="Add items to the Columns field" />
        ) : (
          columns.map((nested) => <StoryblokBlock key={nested._uid} block={nested} />)
        )}
      </div>
    </section>
  );
}
