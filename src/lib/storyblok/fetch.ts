import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { getDraftClient, getPublishedClient } from "./client";
import { articleQuery, eventQuery, teamQuery, type ArticleFilters, type EventFilters, type ListQuery, type TeamFilters } from "./feeds";
import { isRoutableSlug, HOME_SLUG, SETTINGS_SLUG } from "./paths";
import { collectInlinedStoryIds, RESOLVE_RELATIONS, type InlinedStory } from "./relations";
import { contentTypeTag, storyIdTag, storySlugTag, TAG_ALL, TAG_LISTS } from "./tags";
import type { SbStory } from "./types";

export { RESOLVE_RELATIONS };

export type StoryResult =
  | { status: "ok"; story: SbStory; draft: boolean }
  | { status: "not-found"; draft: boolean }
  | { status: "unconfigured"; draft: boolean };

const relationsQuery = { resolve_relations: RESOLVE_RELATIONS.join(",") } as const;

/**
 * Fetches one story by full_slug, with its references (hero, audience pages,
 * authors…) resolved and inlined.
 *
 * Published reads are cached indefinitely and tagged with the story's slug, id
 * and content type, plus the id of every story inlined in it, so publishing a
 * hero also refreshes the pages that show it. In Draft Mode, Next.js re-runs
 * this function on every request without caching, and the draft client is used.
 */
export async function getStory(fullSlug: string): Promise<StoryResult> {
  "use cache";
  cacheLife("max");
  cacheTag(TAG_ALL, storySlugTag(fullSlug));

  const { isEnabled: draft } = await draftMode();
  const client = draft ? getDraftClient() : getPublishedClient();
  if (!client) return { status: "unconfigured", draft };

  const { data, error } = await client.stories.get(fullSlug, {
    query: { version: draft ? "draft" : "published", ...relationsQuery },
  });

  if (error?.response.status === 404) return { status: "not-found", draft };
  if (error) throw error;

  const story = (data as { story: SbStory }).story;
  cacheTag(storyIdTag(story.id), contentTypeTag(story.content.component));
  for (const id of collectInlinedStoryIds(story.content)) cacheTag(storyIdTag(id));
  return { status: "ok", story, draft };
}

/** The Site settings story (header, footer, disclosures, default SEO), or null if it doesn't exist yet. */
export async function getSiteSettings(): Promise<SbStory | null> {
  const result = await getStory(SETTINGS_SLUG);
  return result.status === "ok" && result.story.content.component === "site_settings" ? result.story : null;
}

/**
 * One page of stories for a list query. Tagged as a list read, so any publish
 * refreshes it (the webhook always revalidates list reads).
 */
async function listStories(query: ListQuery): Promise<InlinedStory[]> {
  const { isEnabled: draft } = await draftMode();
  const client = draft ? getDraftClient() : getPublishedClient();
  if (!client) return [];

  const { data, error } = await client.stories.list({
    query: {
      ...query,
      version: draft ? "draft" : "published",
      ...relationsQuery,
    },
  });
  if (error) throw error;
  return ((data as { stories?: InlinedStory[] }).stories ?? []) as InlinedStory[];
}

/** Articles for an insights feed: featured first, then the filtered list. */
export async function getArticles(filters: ArticleFilters): Promise<InlinedStory[][]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAG_ALL, TAG_LISTS, contentTypeTag("article"));
  const [featured, rest] = await Promise.all([
    listStories(articleQuery({ ...filters, featuredOnly: true })),
    listStories(articleQuery(filters)),
  ]);
  return [featured, rest];
}

/** Media and event items. "Upcoming" moves with time, so this is refreshed hourly too. */
export async function getMediaEvents(filters: EventFilters): Promise<InlinedStory[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAG_ALL, TAG_LISTS, contentTypeTag("media_event"));
  return listStories(eventQuery(filters, new Date()));
}

export async function getTeamMembers(filters: TeamFilters): Promise<InlinedStory[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAG_ALL, TAG_LISTS, contentTypeTag("team_member"));
  return listStories(teamQuery(filters));
}

export interface Term {
  name: string;
  value: string;
}

/**
 * A vocabulary's terms (datasource entries), for display names and form
 * options. Datasource changes don't send a story webhook, so these refresh
 * hourly as well as on any full revalidation.
 */
export async function getTerms(datasource: string): Promise<Term[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAG_ALL, `sb:datasource:${datasource}`);

  const client = getPublishedClient();
  if (!client) return [];
  const terms: Term[] = [];
  for await (const entry of client.datasourceEntries.iterate({ query: { datasource, per_page: 1000 } })) {
    const { name, value } = entry as { name?: string; value?: string };
    if (name && value) terms.push({ name, value });
  }
  return terms;
}

/**
 * Full slugs of every published, routable story, for static generation.
 * Falls back to the homepage alone when Storyblok isn't configured, so the
 * build still succeeds (e.g. in CI without secrets).
 */
export async function getRoutableSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAG_ALL, TAG_LISTS);

  const client = getPublishedClient();
  if (!client) return [HOME_SLUG];

  const slugs: string[] = [];
  for await (const link of client.links.iterate({ query: { version: "published" } })) {
    const entry = link as LinkEntry;
    if (!entry.is_folder && entry.published !== false && isRoutableSlug(entry.slug)) {
      slugs.push(entry.slug);
    }
  }
  return slugs.length ? slugs : [HOME_SLUG];
}

interface LinkEntry {
  slug: string;
  is_folder?: boolean;
  published?: boolean;
}
