import type { BlockContent } from "@storyblok/react";
import { BACKGROUNDS, pick, SPACING } from "@schema/options";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { AudienceCardRowContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/**
 * The row of audience cards: full-bleed, square corners (BUILD-SPEC: Audience
 * cards). Each card is one link target; the summary and CTA are revealed on
 * hover and focus, and are also in the link's accessible text.
 */
export default function AudienceCardRow({ block, editable }: BlokProps<AudienceCardRowContent>) {
  const cards = (Array.isArray(block.cards) ? block.cards : []) as BlockContent[];
  const background = pick(BACKGROUNDS, block.background, "surface-1");
  const spacing = pick(SPACING, block.spacing, "none");
  const headingId = `audiences-${block._uid}`;
  return (
    <section
      className={`audience-row bg-${background} space-${spacing}`}
      aria-labelledby={block.heading ? headingId : undefined}
      {...editable}
    >
      {block.heading && (
        <h2 id={headingId} className="visually-hidden">
          {block.heading}
        </h2>
      )}
      {cards.length === 0 ? (
        <div className="container">
          <EmptyState label="Add audience cards" />
        </div>
      ) : (
        <ul className="audience-row__list" role="list">
          {cards.map((card) => (
            <li key={card._uid} className="audience-row__item">
              <StoryblokBlock block={{ ...card, cta_label: block.cta_label || "Explore" }} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
