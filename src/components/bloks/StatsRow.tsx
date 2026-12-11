import type { BlockContent } from "@storyblok/react";
import Section from "@/components/ui/Section";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { StatsRowContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function StatsRow({ block, editable }: BlokProps<StatsRowContent>) {
  const stats = (Array.isArray(block.stats) ? block.stats : []) as BlockContent[];
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {stats.length === 0 ? (
        <EmptyState label="Add figures" />
      ) : (
        <dl className="stats">
          {stats.map((s) => (
            <StoryblokBlock key={s._uid} block={s} />
          ))}
        </dl>
      )}
      {block.disclosure && <p className="disclosure">{block.disclosure}</p>}
    </Section>
  );
}
