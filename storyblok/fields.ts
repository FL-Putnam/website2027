import { defineField } from "@storyblok/schema";
import { audience, officeLocation, service, topic } from "./datasources";
import {
  BACKGROUNDS,
  SKETCHES,
  SKETCH_OPACITIES,
  SKETCH_POSITIONS,
  SKETCH_SCALES,
  SPACING,
} from "./options";

/**
 * Field groups shared by several blocks. Each helper returns a fixed list of
 * `defineField` calls, so every block that uses a group gets identical fields
 * (same names, help text and limits).
 */

/** Section look: background and spacing from the design tokens (BUILD-SPEC: Content model). */
export const sectionFields = () =>
  [
    defineField("background", {
      type: "option",
      display_name: "Background",
      description: "Section background color. Pick a different one from the section above it.",
      options: BACKGROUNDS,
      default_value: "surface-1",
      exclude_empty_option: true,
    }),
    defineField("spacing", {
      type: "option",
      display_name: "Spacing",
      description: "Space above and below this section.",
      options: SPACING,
      default_value: "default",
      exclude_empty_option: true,
    }),
  ] as const;

/** SEO fields on every page-like content type, in their own tab. */
export const seoFields = () =>
  [
    defineField("tab-seo", {
      type: "tab",
      display_name: "SEO",
      keys: ["meta_title", "meta_description", "og_image", "canonical_url", "noindex"],
    }),
    defineField("meta_title", {
      type: "text",
      display_name: "Meta title",
      description: "Title shown in search results and browser tabs. Leave blank to use the page name.",
      max_length: 60,
    }),
    defineField("meta_description", {
      type: "textarea",
      display_name: "Meta description",
      description: "One or two sentences shown under the title in search results.",
      max_length: 160,
    }),
    defineField("og_image", {
      type: "asset",
      display_name: "Social sharing image",
      description: "Image shown when the page is shared on LinkedIn and other sites. 1200 × 630 px works best.",
      filetypes: ["images"],
    }),
    defineField("canonical_url", {
      type: "text",
      display_name: "Canonical URL",
      description: "Only if this page copies content published elsewhere: the full address of the original. Usually leave blank.",
    }),
    defineField("noindex", {
      type: "boolean",
      display_name: "Hide from search engines",
      description: "Turn on to stop search engines listing this page.",
    }),
  ] as const;

/** Background sketch picker and its options (BUILD-SPEC: Geometric background sketches). */
export const sketchFields = () =>
  [
    defineField("sketch", {
      type: "option",
      display_name: "Background sketch",
      description: "One of the eight brand sketches. Leave blank for none.",
      options: SKETCHES,
    }),
    defineField("sketch_position", {
      type: "option",
      display_name: "Sketch position",
      options: SKETCH_POSITIONS,
      default_value: "right",
      exclude_empty_option: true,
    }),
    defineField("sketch_scale", {
      type: "option",
      display_name: "Sketch size",
      options: SKETCH_SCALES,
      default_value: "medium",
      exclude_empty_option: true,
    }),
    defineField("sketch_opacity", {
      type: "option",
      display_name: "Sketch strength",
      options: SKETCH_OPACITIES,
      default_value: "16",
      exclude_empty_option: true,
    }),
    defineField("sketch_flip", {
      type: "boolean",
      display_name: "Flip sketch horizontally",
    }),
  ] as const;

/** Audience tags (controlled vocabulary). */
export const audiencesField = (description = "Which audiences this is relevant to. Used to filter feeds.") =>
  defineField("audiences", {
    type: "options",
    display_name: "Audiences",
    description,
    source: "internal",
    datasource: audience,
  });

export const topicsField = () =>
  defineField("topics", {
    type: "options",
    display_name: "Topic tags",
    source: "internal",
    datasource: topic,
  });

export const servicesField = () =>
  defineField("services", {
    type: "options",
    display_name: "Services",
    source: "internal",
    datasource: service,
  });

export const officesField = () =>
  defineField("offices", {
    type: "options",
    display_name: "Office locations",
    source: "internal",
    datasource: officeLocation,
  });

/** A link to a page on this site, another site, an email address or a file. */
export const linkField = <const N extends string>(
  name: N,
  displayName: string,
  description?: string,
  required = false,
) =>
  defineField(name, {
    type: "multilink",
    display_name: displayName,
    description,
    required,
    allow_target_blank: true,
    email_link_type: true,
    asset_link_type: true,
    show_anchor: true,
  });
