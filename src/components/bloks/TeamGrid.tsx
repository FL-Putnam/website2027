import Section from "@/components/ui/Section";
import { PersonCard } from "@/components/ui/StoryCards";
import { getTeamMembers } from "@/lib/storyblok/fetch";
import { clampCount, mergeFeed, terms } from "@/lib/storyblok/feeds";
import { referencedStories } from "@/lib/storyblok/relations";
import type { TeamGridContent, TeamMemberContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import { inEditor, type BlokProps } from "./types";

export default async function TeamGrid({ block, editable, pageAudience }: BlokProps<TeamGridContent>) {
  const pinned = referencedStories<Partial<TeamMemberContent>>(block.pinned);
  const count = clampCount(block.count, 100, 100);
  let items = pinned;
  if (!block.pinned_only) {
    const audiences = terms(block.audiences).length ? terms(block.audiences) : pageAudience ? [pageAudience] : [];
    const listed = await getTeamMembers({ audiences, offices: terms(block.offices), count });
    items = mergeFeed([pinned, listed], count);
  }

  if (items.length === 0 && !inEditor(editable)) return null;
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {block.intro && <p className="intro">{block.intro}</p>}
      {items.length === 0 ? (
        <EmptyState label="No published team members match these filters yet." />
      ) : (
        <ul className="card-grid card-grid--cols-4" role="list">
          {items.map((story) => (
            <li key={story.uuid}>
              <PersonCard story={story} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
