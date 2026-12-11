import { CARD_COLORS, pick } from "@schema/options";
import Sketch from "@/components/ui/Sketch";
import SbImage from "@/components/ui/SbImage";
import { slugToPath } from "@/lib/storyblok/paths";
import { referencedStory } from "@/lib/storyblok/relations";
import type { AudienceCardContent, AudiencePageContent } from "@/lib/storyblok/types";
import Link from "next/link";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/**
 * One audience card. Title, link, color and art come from the referenced
 * audience page (one source of truth); the summary can be overridden here.
 */
export default function AudienceCard({
  block,
  editable,
}: BlokProps<AudienceCardContent & { cta_label?: string }>) {
  const page = referencedStory<Partial<AudiencePageContent>>(block.audience_page);
  if (!page) {
    return (
      <div className="audience-card audience-card--empty" {...editable}>
        <EmptyState label="Pick an audience page (it must be published to show on the live site)" />
      </div>
    );
  }
  const content = page.content;
  const color = pick(CARD_COLORS, block.color || content.card_color, "surface-2");
  const summary = block.summary_override || content.card_summary;
  const title = content.short_name || page.name;
  return (
    <Link href={slugToPath(page.full_slug)} className={`audience-card audience-card--${color}`} {...editable}>
      <span className="audience-card__title title-4">{title}</span>
      {summary && <span className="audience-card__summary">{summary}</span>}
      <span className="audience-card__cta">
        {block.cta_label}
        <span aria-hidden="true"> ↗</span>
      </span>
      {content.card_image ? (
        <SbImage asset={content.card_image} fill sizes="(min-width: 1200px) 20vw, 50vw" decorative className="audience-card__image" />
      ) : (
        <Sketch name={content.card_sketch} position="full" opacity="20" className="audience-card__sketch" />
      )}
    </Link>
  );
}
