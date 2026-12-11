import type { BlockContent } from "@storyblok/react";
import { COLUMN_COUNTS, pick } from "@schema/options";
import Section from "@/components/ui/Section";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { CardGridContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function CardGrid({ block, editable }: BlokProps<CardGridContent>) {
  const cards = (Array.isArray(block.cards) ? block.cards : []) as BlockContent[];
  const columns = pick(COLUMN_COUNTS, block.columns, "3");
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {block.intro && <p className="intro">{block.intro}</p>}
      {cards.length === 0 ? (
        <EmptyState label="Add cards" />
      ) : (
        <ul className={`card-grid card-grid--cols-${columns}`} role="list">
          {cards.map((card) => (
            <li key={card._uid}>
              <StoryblokBlock block={card} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
