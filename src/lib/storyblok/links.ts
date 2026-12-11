import { slugToPath } from "./paths";

/**
 * Storyblok link fields (multilink) to plain hrefs.
 * Pure functions: unit-tested in links.test.ts.
 */

export interface MultilinkValue {
  linktype?: string | null;
  url?: string | null;
  cached_url?: string | null;
  email?: string | null;
  anchor?: string | null;
  target?: string | null;
  story?: { full_slug?: string | null } | null;
}

export interface ResolvedLink {
  href: string;
  /** Opens in a new tab: chosen by the editor, or a link to another site. */
  newTab: boolean;
  /** Points away from this site (another host, email or a file). */
  external: boolean;
}

/** Turns a multilink field into an href, or null when the field is empty. */
export function resolveLink(value: MultilinkValue | null | undefined): ResolvedLink | null {
  if (!value || typeof value !== "object") return null;
  const newTab = value.target === "_blank";

  switch (value.linktype) {
    case "story": {
      const slug = value.story?.full_slug ?? value.cached_url ?? "";
      if (!slug) return null;
      const path = /^(https?:)?\/\//.test(slug) ? slug : slugToPath(slug);
      const anchor = value.anchor ? `#${value.anchor}` : "";
      return { href: `${path}${anchor}`, newTab, external: false };
    }
    case "email": {
      const email = (value.email ?? value.url ?? "").replace(/^mailto:/i, "").trim();
      return email ? { href: `mailto:${email}`, newTab: false, external: true } : null;
    }
    case "asset": {
      const url = (value.url ?? value.cached_url ?? "").trim();
      return url ? { href: url, newTab: true, external: true } : null;
    }
    default: {
      const url = (value.url ?? value.cached_url ?? "").trim();
      if (!url) return null;
      if (url.startsWith("/") || url.startsWith("#")) return { href: url, newTab, external: false };
      if (/^(mailto|tel):/i.test(url)) return { href: url, newTab: false, external: true };
      const href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
      return { href, newTab, external: true };
    }
  }
}

/** Props to spread onto an <a> for a resolved link. */
export function linkProps(link: ResolvedLink): { href: string; target?: string; rel?: string } {
  return link.newTab ? { href: link.href, target: "_blank", rel: "noopener noreferrer" } : { href: link.href };
}
