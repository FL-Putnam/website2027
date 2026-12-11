/**
 * Story references (relations). Reference fields store story UUIDs; the fetch
 * resolves the fields listed here and inlines the referenced stories, so a hero
 * or an audience page renders inside the page that picks it.
 * Pure functions: unit-tested in relations.test.ts.
 */

/**
 * `<block>.<field>` for every reference field in storyblok/blocks. Keep in sync
 * with the schema (relations.test.ts checks it). The same list is passed to the
 * Visual Editor so references stay resolved while editing.
 */
export const RESOLVE_RELATIONS = [
  "page.hero",
  "audience_page.hero",
  "audience_card.audience_page",
  "article.authors",
  "article.related",
  "insights_feed.pinned",
  "events_feed.pinned",
  "team_grid.pinned",
] as const;

export interface InlinedStory<C = Record<string, unknown>> {
  id: number;
  uuid: string;
  name: string;
  full_slug: string;
  published_at?: string | null;
  first_published_at?: string | null;
  content: C & { component: string; _uid: string; _editable?: string };
}

function isInlinedStory(value: unknown): value is InlinedStory {
  return (
    typeof value === "object" &&
    value !== null &&
    "uuid" in value &&
    "full_slug" in value &&
    typeof (value as { content?: unknown }).content === "object"
  );
}

/**
 * A single reference field's story, if it was resolved. An unresolved value (a
 * bare UUID: the story was deleted or unpublished) gives null.
 */
export function referencedStory<C = Record<string, unknown>>(value: unknown): InlinedStory<C> | null {
  return isInlinedStory(value) ? (value as InlinedStory<C>) : null;
}

/** A multi-reference field's resolved stories, in the editor's order. */
export function referencedStories<C = Record<string, unknown>>(value: unknown): InlinedStory<C>[] {
  return Array.isArray(value) ? value.filter(isInlinedStory).map((s) => s as InlinedStory<C>) : [];
}

/**
 * IDs of every story inlined in a story's content. A page is tagged with them,
 * so publishing a hero or an audience page refreshes the pages that show it.
 */
export function collectInlinedStoryIds(content: unknown, ids = new Set<number>()): Set<number> {
  if (Array.isArray(content)) {
    for (const item of content) collectInlinedStoryIds(item, ids);
  } else if (typeof content === "object" && content !== null) {
    if (isInlinedStory(content)) ids.add(content.id);
    for (const value of Object.values(content)) collectInlinedStoryIds(value, ids);
  }
  return ids;
}
