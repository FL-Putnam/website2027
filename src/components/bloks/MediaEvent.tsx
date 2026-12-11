import { MEDIA_TYPES } from "@schema/options";
import RichText from "@/components/ui/RichText";
import SbImage from "@/components/ui/SbImage";
import SbLink from "@/components/ui/SbLink";
import { formatDate } from "@/components/ui/StoryCards";
import { getLabels } from "@/lib/storyblok/labels";
import { resolveLink } from "@/lib/storyblok/links";
import type { MediaEventContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/** Media or event detail. Phase 3 finishes the template (Event JSON-LD, add to calendar). */
export default async function MediaEvent({ block, editable }: BlokProps<MediaEventContent>) {
  const type = MEDIA_TYPES.find((t) => t.value === block.type)?.name;
  const isPress = block.type === "press";
  const labels = await getLabels();
  return (
    <article className="page" {...editable}>
      <section className="section">
        <div className="container prose">
          {type && <p className="overline">{type}</p>}
          <h1 className="title-2">{block.title || <EmptyState label="Add a title" />}</h1>
          <p className="article__meta">
            {formatDate(block.start, !isPress) ?? <EmptyState label="Add a date" />}
            {block.end && <> – {formatDate(block.end, true)}</>}
            {block.location && <> · {block.location}</>}
            {block.source_name && <> · {block.source_name}</>}
          </p>
          {block.summary ? <p className="intro">{block.summary}</p> : <EmptyState label="Add a summary" />}
          {block.image && <SbImage asset={block.image} sizes="(min-width: 960px) 70ch, 100vw" className="rounded" />}
          <RichText doc={block.body} />
          <div className="button-row">
            {!isPress && resolveLink(block.link) && (
              <SbLink link={block.link} className="button button--primary">
                {labels.label_register}
              </SbLink>
            )}
            {isPress && resolveLink(block.url) && (
              <SbLink link={block.url} className="button button--primary">
                {labels.label_read_article}
              </SbLink>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
