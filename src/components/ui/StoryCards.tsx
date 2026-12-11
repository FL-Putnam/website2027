import Link from "next/link";
import { MEDIA_TYPES } from "@schema/options";
import { slugToPath } from "@/lib/storyblok/paths";
import type { InlinedStory } from "@/lib/storyblok/relations";
import type { ArticleContent, MediaEventContent, TeamMemberContent } from "@/lib/storyblok/types";
import { resolveLink } from "@/lib/storyblok/links";
import SbImage from "./SbImage";

/** Cards for stories listed by feeds. The title is the link; the card is clickable as a whole via CSS. */

export function formatDate(value: string | null | undefined, withTime = false): string | null {
  if (!value) return null;
  const date = new Date(value.replace(" ", "T") + (value.length <= 16 ? "Z" : ""));
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    ...(withTime ? { timeStyle: "short" } : {}),
    timeZone: "America/New_York",
  }).format(date);
}

export function ArticleCard({ story }: { story: InlinedStory<Partial<ArticleContent>> }) {
  const c = story.content;
  return (
    <article className="card card--linked story-card">
      {c.featured_image && <SbImage asset={c.featured_image} sizes="(min-width: 960px) 33vw, 100vw" className="card__image" />}
      <h3 className="title-5 card__title">
        <Link href={slugToPath(story.full_slug)} className="card__link">
          {c.title || story.name}
        </Link>
      </h3>
      {c.publish_date && <p className="card__meta">{formatDate(c.publish_date)}</p>}
      {c.summary && <p className="card__text">{c.summary}</p>}
    </article>
  );
}

export function EventCard({ story }: { story: InlinedStory<Partial<MediaEventContent>> }) {
  const c = story.content;
  const type = MEDIA_TYPES.find((t) => t.value === c.type)?.name;
  // Press mentions link straight to the external article when there is one.
  const external = c.type === "press" ? resolveLink(c.url) : null;
  const title = c.title || story.name;
  return (
    <article className="card card--linked story-card">
      {type && <p className="overline">{type}</p>}
      <h3 className="title-5 card__title">
        {external ? (
          <a href={external.href} target="_blank" rel="noopener noreferrer" className="card__link">
            {title}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          <Link href={slugToPath(story.full_slug)} className="card__link">
            {title}
          </Link>
        )}
      </h3>
      <p className="card__meta">
        {formatDate(c.start, c.type !== "press")}
        {c.source_name && ` · ${c.source_name}`}
        {c.location && ` · ${c.location}`}
      </p>
      {c.summary && <p className="card__text">{c.summary}</p>}
    </article>
  );
}

export function PersonCard({ story }: { story: InlinedStory<Partial<TeamMemberContent>> }) {
  const c = story.content;
  return (
    <article className="card card--linked person-card">
      {c.photo && <SbImage asset={c.photo} sizes="(min-width: 960px) 25vw, 50vw" className="card__image" />}
      <h3 className="title-5 card__title">
        <Link href={slugToPath(story.full_slug)} className="card__link">
          {c.name || story.name}
        </Link>
      </h3>
      {c.job_title && <p className="card__meta">{c.job_title}</p>}
    </article>
  );
}
