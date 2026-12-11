import type { AudiencePageContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import { PageBody, PageHero } from "./Page";
import { inEditor, type BlokProps } from "./types";

export default function AudiencePage({ block, editable }: BlokProps<AudiencePageContent>) {
  const missing = [
    !block.audience && "Audience",
    !block.short_name && "Short name (Card tab)",
  ].filter(Boolean);
  return (
    <div className="page" {...editable}>
      {inEditor(editable) && missing.length > 0 && (
        <div className="container editor-note">
          <EmptyState label={`Fill in: ${missing.join(", ")}. The homepage card uses these fields.`} />
        </div>
      )}
      <PageHero hero={block.hero} />
      <PageBody body={block.body} pageAudience={block.audience ?? undefined} />
    </div>
  );
}
