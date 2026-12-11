import type { BlockContent } from "@storyblok/react";
import { referencedStory } from "@/lib/storyblok/relations";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { PageContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/** Renders a page body: the sections, or an empty state while there are none. */
export function PageBody({ body, pageAudience }: { body: unknown; pageAudience?: string }) {
  const sections = Array.isArray(body) ? (body as BlockContent[]) : [];
  if (sections.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <EmptyState label="This page has no sections yet. Add one in the Page sections field." />
        </div>
      </section>
    );
  }
  return sections.map((section) => (
    <StoryblokBlock key={section._uid} block={section} pageAudience={pageAudience} />
  ));
}

/** The hero a page references, rendered inline (it stays editable in the Visual Editor). */
export function PageHero({ hero }: { hero: unknown }) {
  const story = referencedStory(hero);
  return story ? <StoryblokBlock block={story.content as BlockContent} /> : null;
}

export default function Page({ block, editable }: BlokProps<PageContent>) {
  return (
    <div className="page" {...editable}>
      <PageHero hero={block.hero} />
      <PageBody body={block.body} />
    </div>
  );
}
