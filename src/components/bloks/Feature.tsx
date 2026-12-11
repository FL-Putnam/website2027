import type { StoryblokBlockComponentProps } from "@storyblok/react";
import EmptyState from "./EmptyState";

type Props = StoryblokBlockComponentProps<{ name?: string }>;

export default function Feature({ block, editable }: Props) {
  return (
    <div className="card" {...editable}>
      <h2 className="title-5">{block.name || <EmptyState label="Add a name" />}</h2>
    </div>
  );
}
