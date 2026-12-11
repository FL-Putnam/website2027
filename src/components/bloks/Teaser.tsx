import type { StoryblokBlockComponentProps } from "@storyblok/react";
import EmptyState from "./EmptyState";

type Props = StoryblokBlockComponentProps<{ headline?: string }>;

export default function Teaser({ block, editable }: Props) {
  return (
    <section className="section" {...editable}>
      <div className="container">
        <h1 className="title-1">{block.headline || <EmptyState label="Add a headline" />}</h1>
      </div>
    </section>
  );
}
