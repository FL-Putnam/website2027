import "server-only";

import { getSiteSettings } from "./fetch";
import type { SiteSettingsContent } from "./types";

/**
 * Short interface labels, editable in Site settings → Labels. The defaults
 * match the schema's default values and are used until the settings story has
 * them (so a fresh space still renders sensibly).
 */
const DEFAULTS = {
  label_skip_link: "Skip to main content",
  label_menu: "Menu",
  label_close: "Close",
  label_related: "Related insights",
  label_reviewed: "Reviewed",
  label_register: "Register",
  label_read_article: "Read the article",
  label_linkedin: "LinkedIn",
} satisfies Partial<Record<keyof SiteSettingsContent, string>>;

export type Labels = Record<keyof typeof DEFAULTS, string>;

export async function getLabels(): Promise<Labels> {
  const settings = await getSiteSettings();
  const content = (settings?.content ?? {}) as Partial<Record<keyof Labels, string>>;
  const labels = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS) as (keyof Labels)[]) {
    const value = content[key];
    if (typeof value === "string" && value.trim()) labels[key] = value.trim();
  }
  return labels;
}
