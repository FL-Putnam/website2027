/**
 * Cache tags. Every cached Storyblok read is tagged so the publish webhook can
 * revalidate exactly what changed. Pure functions: unit-tested in tags.test.ts.
 */

/** On every Storyblok read: the "revalidate everything" escape hatch. */
export const TAG_ALL = "sb";
/** On list-style reads (links, feeds, sitemap) that any publish can affect. */
export const TAG_LISTS = "sb:lists";

const normalize = (slug: string) => slug.replace(/^\/+|\/+$/g, "");

export const storySlugTag = (fullSlug: string) => `sb:story:${normalize(fullSlug)}`;
export const storyIdTag = (id: number | string) => `sb:id:${id}`;
export const contentTypeTag = (component: string) => `sb:type:${component}`;
export const taxonomyTag = (vocabulary: string, term: string) => `sb:term:${vocabulary}:${term}`;

export interface StoryblokWebhookPayload {
  action?: string;
  story_id?: number | string;
  full_slug?: string;
  space_id?: number | string;
  text?: string;
}

/**
 * Tags to revalidate for a Storyblok story webhook. A story can be renamed or
 * moved, so its id tag is revalidated too; list reads always change.
 */
export function tagsForWebhook(payload: StoryblokWebhookPayload): string[] {
  const tags = new Set<string>([TAG_LISTS]);
  if (payload.full_slug) tags.add(storySlugTag(payload.full_slug));
  if (payload.story_id != null && payload.story_id !== "") tags.add(storyIdTag(payload.story_id));
  // Unknown shape (e.g. a datasource or asset event): revalidate everything.
  if (!payload.full_slug && (payload.story_id == null || payload.story_id === "")) tags.add(TAG_ALL);
  return [...tags];
}
