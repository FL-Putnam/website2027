import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { getDraftClient, getPublishedClient } from "./client";
import { isRoutableSlug, HOME_SLUG } from "./paths";
import { contentTypeTag, storyIdTag, storySlugTag, TAG_ALL, TAG_LISTS } from "./tags";
import type { SbStory } from "./types";

/**
 * Relations resolved on every story fetch, so referenced stories render inline.
 * Phase 2 adds e.g. "page.hero". Keep in sync with StoryblokPreview's bridgeOptions.
 */
export const RESOLVE_RELATIONS: string[] = [];

export type StoryResult =
  | { status: "ok"; story: SbStory; draft: boolean }
  | { status: "not-found"; draft: boolean }
  | { status: "unconfigured"; draft: boolean };

/**
 * Fetches one story by full_slug.
 *
 * Published reads are cached indefinitely and tagged (slug, id, content type),
 * so the publish webhook can revalidate them. In Draft Mode, Next.js re-runs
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
    query: {
      version: draft ? "draft" : "published",
      ...(RESOLVE_RELATIONS.length ? { resolve_relations: RESOLVE_RELATIONS.join(",") } : {}),
    },
  });

  if (error?.response.status === 404) return { status: "not-found", draft };
  if (error) throw error;

  const story = (data as { story: SbStory }).story;
  cacheTag(storyIdTag(story.id), contentTypeTag(story.content.component));
  return { status: "ok", story, draft };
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
