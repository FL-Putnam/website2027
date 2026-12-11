import Section from "@/components/ui/Section";
import SbLink from "@/components/ui/SbLink";
import { ArticleCard } from "@/components/ui/StoryCards";
import { getArticles } from "@/lib/storyblok/fetch";
import { clampCount, mergeFeed, terms } from "@/lib/storyblok/feeds";
import { referencedStories } from "@/lib/storyblok/relations";
import type { ArticleContent, InsightsFeedContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import { inEditor, type BlokProps } from "./types";

/**
 * Articles chosen by the editor's filters: pinned first, then featured, then
 * the rest. On an audience page, a blank audience filter means that audience.
 */
export default async function InsightsFeed({ block, editable, pageAudience }: BlokProps<InsightsFeedContent>) {
  const audiences = terms(block.audiences).length ? terms(block.audiences) : pageAudience ? [pageAudience] : [];
  const count = clampCount(block.count, 3, 12);
  const [featured, rest] = await getArticles({
    categories: terms(block.categories),
    topics: terms(block.topics),
    audiences,
    formats: terms(block.formats),
    sort: block.sort,
    count,
  });
  const pinned = referencedStories<Partial<ArticleContent>>(block.pinned);
  const items = mergeFeed([pinned, featured, rest], count);

  if (items.length === 0 && !inEditor(editable)) return null;
  const headingId = `feed-${block._uid}`;
  return (
    <Section block={block} editable={editable} labelledBy={block.heading ? headingId : undefined}>
      {block.heading && (
        <h2 id={headingId} className="title-3">
          {block.heading}
        </h2>
      )}
      {items.length === 0 ? (
        <EmptyState label="No published articles match these filters yet." />
      ) : (
        <ul className="card-grid card-grid--cols-3" role="list">
          {items.map((story) => (
            <li key={story.uuid}>
              <ArticleCard story={story} />
            </li>
          ))}
        </ul>
      )}
      {block.link_label && (
        <p className="feed__more">
          <SbLink link={block.link}>{block.link_label}</SbLink>
        </p>
      )}
    </Section>
  );
}
