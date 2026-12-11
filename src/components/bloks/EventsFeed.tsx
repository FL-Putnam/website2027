import Section from "@/components/ui/Section";
import SbLink from "@/components/ui/SbLink";
import { EventCard } from "@/components/ui/StoryCards";
import { getMediaEvents } from "@/lib/storyblok/fetch";
import { clampCount, mergeFeed, terms } from "@/lib/storyblok/feeds";
import { referencedStories } from "@/lib/storyblok/relations";
import type { EventsFeedContent, MediaEventContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import { inEditor, type BlokProps } from "./types";

export default async function EventsFeed({ block, editable, pageAudience }: BlokProps<EventsFeedContent>) {
  const audiences = terms(block.audiences).length ? terms(block.audiences) : pageAudience ? [pageAudience] : [];
  const count = clampCount(block.count, 3, 12);
  const listed = await getMediaEvents({
    types: terms(block.types),
    timeframe: block.timeframe,
    audiences,
    topics: terms(block.topics),
    offices: terms(block.offices),
    count,
  });
  const pinned = referencedStories<Partial<MediaEventContent>>(block.pinned);
  const items = mergeFeed([pinned, listed], count);

  if (items.length === 0 && !inEditor(editable)) return null;
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {items.length === 0 ? (
        <EmptyState label="No published items match these filters yet." />
      ) : (
        <ul className="card-grid card-grid--cols-3" role="list">
          {items.map((story) => (
            <li key={story.uuid}>
              <EventCard story={story} />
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
