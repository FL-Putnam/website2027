import type { StoryblokBlockComponentProps, StoryblokBlockData } from "@storyblok/react";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import EmptyState from "./EmptyState";

type Props = StoryblokBlockComponentProps<{ body?: StoryblokBlockData[] }>;

export default function Page({ block, editable }: Props) {
  const body = block.body ?? [];
  return (
    <div className="page" {...editable}>
      {body.length === 0 ? (
        <section className="section">
          <div className="container">
            <EmptyState label="This page is empty. Add a block to the Body field to get started." />
          </div>
        </section>
      ) : (
        body.map((nested) => <StoryblokBlock key={nested._uid} block={nested} />)
      )}
    </div>
  );
}
