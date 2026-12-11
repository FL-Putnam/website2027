/**
 * Mapping between Storyblok `full_slug` values and site URL paths.
 * Pure functions: unit-tested in paths.test.ts.
 */

/** Storyblok slug of the homepage story. */
export const HOME_SLUG = "home";

/** Storyblok slug of the single Site settings story. */
export const SETTINGS_SLUG = "settings/site";

/** Folders whose stories are never pages of their own (rendered inside other pages). */
export const NON_PAGE_FOLDERS = ["heroes/", "settings/"] as const;

/** Route segments (from the catch-all route) to a Storyblok full_slug. */
export function segmentsToSlug(segments: readonly string[] | undefined): string {
  const clean = (segments ?? []).map((s) => decodeURIComponent(s)).filter(Boolean);
  return clean.length === 0 ? HOME_SLUG : clean.join("/");
}

/** Storyblok full_slug to a site path, e.g. "home" -> "/", "about/team/" -> "/about/team". */
export function slugToPath(fullSlug: string): string {
  const trimmed = fullSlug.replace(/^\/+|\/+$/g, "");
  if (trimmed === "" || trimmed === HOME_SLUG) return "/";
  return `/${trimmed}`;
}

/** Storyblok full_slug to the catch-all route's segments. */
export function slugToSegments(fullSlug: string): string[] {
  const path = slugToPath(fullSlug);
  return path === "/" ? [] : path.slice(1).split("/");
}

/** Whether a story with this full_slug should be served as its own URL. */
export function isRoutableSlug(fullSlug: string): boolean {
  const normalized = fullSlug.replace(/^\/+/, "");
  return !NON_PAGE_FOLDERS.some((folder) => normalized.startsWith(folder));
}

/**
 * Normalizes an untrusted slug (from a query string) to a safe, same-site path,
 * or returns null. Prevents open redirects such as "//evil.com" or "https://...".
 */
export function safePreviewPath(rawSlug: string | null | undefined): string | null {
  if (rawSlug == null) return null;
  const slug = rawSlug.trim();
  if (/^[a-z][a-z0-9+.-]*:/i.test(slug)) return null; // has a scheme
  if (slug.includes("\\")) return null;
  const trimmed = slug.replace(/^\/+|\/+$/g, "");
  if (trimmed.split("/").some((part) => part === ".." || part === ".")) return null;
  if (!/^[a-z0-9\-_/]*$/i.test(trimmed)) return null;
  return slugToPath(trimmed);
}
