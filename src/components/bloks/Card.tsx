import SbImage from "@/components/ui/SbImage";
import SbLink from "@/components/ui/SbLink";
import { resolveLink } from "@/lib/storyblok/links";
import type { CardContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/** A card. With a link, the title is the link and the whole card is clickable (CSS stretched link). */
export default function Card({ block, editable }: BlokProps<CardContent>) {
  const linked = Boolean(resolveLink(block.link));
  return (
    <article className={`card ${linked ? "card--linked" : ""}`} {...editable}>
      {block.image && <SbImage asset={block.image} sizes="(min-width: 960px) 33vw, 100vw" className="card__image" />}
      <h3 className="title-5 card__title">
        {block.title ? (
          <SbLink link={block.link} className="card__link">
            {block.title}
          </SbLink>
        ) : (
          <EmptyState label="Add a title" />
        )}
      </h3>
      {block.text && <p className="card__text">{block.text}</p>}
      {linked && block.link_label && (
        <span className="card__cta" aria-hidden="true">
          {block.link_label} →
        </span>
      )}
    </article>
  );
}
