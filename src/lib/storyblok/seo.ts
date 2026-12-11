import type { Metadata } from "next";
import { hasAsset, imageServiceUrl, type AssetValue } from "./assets";
import type { SbStory } from "./types";

/**
 * Page metadata from a story's SEO fields, falling back to its title and
 * summary, then to the defaults in Site settings. Pure function: unit-tested
 * in seo.test.ts.
 */
export function storyMetadata(story: SbStory, settings: SbStory | null, draft: boolean): Metadata {
  const c = story.content as Record<string, unknown>;
  const s = (settings?.content ?? {}) as Record<string, unknown>;
  const text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);

  const title = text(c.meta_title) ?? text(c.title) ?? text(c.short_name) ?? text(c.name) ?? story.name;
  const description = text(c.meta_description) ?? text(c.summary) ?? text(s.default_meta_description);
  const image = [c.og_image, c.featured_image, s.default_og_image].find((a) => hasAsset(a as AssetValue)) as
    | (AssetValue & { filename: string })
    | undefined;
  const noindex = draft || c.noindex === true;

  return {
    title,
    description,
    alternates: text(c.canonical_url) ? { canonical: text(c.canonical_url) } : undefined,
    openGraph: {
      title,
      description,
      siteName: text(s.site_name),
      images: image ? [{ url: imageServiceUrl(image.filename, 1200), alt: image.alt ?? undefined }] : undefined,
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
