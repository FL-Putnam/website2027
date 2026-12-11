import type { BlockContent } from "@storyblok/react";
import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import SbImage from "@/components/ui/SbImage";
import { ArticleCard, formatDate } from "@/components/ui/StoryCards";
import { getArticles, getSiteSettings } from "@/lib/storyblok/fetch";
import { getLabels } from "@/lib/storyblok/labels";
import { mergeFeed, terms } from "@/lib/storyblok/feeds";
import { referencedStories } from "@/lib/storyblok/relations";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { ArticleContent, SiteSettingsContent, TeamMemberContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/**
 * Article detail. Phase 2 renders every field; Phase 3 finishes the template
 * (print styles, sharing links, JSON-LD, author box, reading time).
 */
export default async function Article({ block, editable }: BlokProps<ArticleContent>) {
  const authors = referencedStories<Partial<TeamMemberContent>>(block.authors);
  const byline = authors.length ? authors.map((a) => a.content.name || a.name).join(", ") : block.guest_author;
  const attachments = (Array.isArray(block.attachments) ? block.attachments : []) as BlockContent[];

  const labels = await getLabels();
  const settings = block.include_standard_disclosure !== false ? await getSiteSettings() : null;
  const standardDisclosure = (settings?.content as Partial<SiteSettingsContent> | undefined)?.standard_disclosure;

  // Related: the editor's picks, else the latest in the same category.
  let related = referencedStories(block.related);
  if (related.length === 0 && block.category) {
    const [featured, rest] = await getArticles({ categories: [block.category], topics: terms(block.topics), count: 4 });
    related = mergeFeed([featured, rest], 4)
      .filter((s) => s.content._uid !== block._uid)
      .slice(0, 3);
  }

  return (
    <article className="article" {...editable}>
      <header className="section article__header">
        <div className="container prose">
          <h1 className="title-2">{block.title || <EmptyState label="Add a title" />}</h1>
          <p className="article__meta">
            {formatDate(block.publish_date) ?? <EmptyState label="Add a publish date" />}
            {byline && <> · {byline}</>}
            {block.last_reviewed && <> · {labels.label_reviewed} {formatDate(block.last_reviewed)}</>}
          </p>
          {block.summary ? <p className="intro">{block.summary}</p> : <EmptyState label="Add a summary" />}
          {!block.category && <EmptyState label="Pick a category (Tags tab)" />}
        </div>
      </header>
      <div className="container">
        {block.featured_image ? (
          <SbImage asset={block.featured_image} priority sizes="(min-width: 1280px) 1280px, 100vw" className="rounded" />
        ) : (
          <EmptyState label="Add a featured image" />
        )}
      </div>
      <div className="section">
        <div className="container prose article__body">
          <RichText doc={block.body} />
          {attachments.length > 0 && (
            <ul className="documents" role="list">
              {attachments.map((doc) => (
                <li key={doc._uid}>
                  <StoryblokBlock block={doc} />
                </li>
              ))}
            </ul>
          )}
          {(!isRichTextEmpty(block.disclosure) || !isRichTextEmpty(standardDisclosure)) && (
            <footer className="disclosure article__disclosure">
              <RichText doc={block.disclosure} />
              <RichText doc={standardDisclosure} />
            </footer>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <section className="section bg-surface-2" aria-labelledby={`related-${block._uid}`}>
          <div className="container">
            <h2 id={`related-${block._uid}`} className="title-4">
              {labels.label_related}
            </h2>
            <ul className="card-grid card-grid--cols-3" role="list">
              {related.map((story) => (
                <li key={story.uuid}>
                  <ArticleCard story={story} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
