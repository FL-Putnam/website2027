import { defineBlock, defineField } from "@storyblok/schema";
import { linkField } from "../fields";
import { parts, siteParts } from "../folders";
import {
  BUTTON_STYLES,
  CARD_COLORS,
  COLLAGE_COLORS,
  COLLAGE_OPACITIES,
  COLLAGE_POSITIONS,
  COLLAGE_SIZES,
  SOCIAL_PLATFORMS,
} from "../options";

/**
 * Parts: small blocks that only live inside other blocks (buttons, cards,
 * list items). They are restricted to the fields that hold them.
 */

export const button = defineBlock({
  name: "button",
  display_name: "Button",
  folder: parts,
  preview_field: "label",
  fields: [
    defineField("label", {
      type: "text",
      display_name: "Label",
      description: "Short action, e.g. “Explore” or “Contact us”.",
      required: true,
      max_length: 30,
    }),
    linkField("link", "Link", undefined, true),
    defineField("style", {
      type: "option",
      display_name: "Style",
      options: BUTTON_STYLES,
      default_value: "primary",
      exclude_empty_option: true,
    }),
  ],
});

export const card = defineBlock({
  name: "card",
  display_name: "Card",
  folder: parts,
  preview_field: "title",
  fields: [
    defineField("title", { type: "text", display_name: "Title", required: true, max_length: 80 }),
    defineField("text", { type: "textarea", display_name: "Text", max_length: 300 }),
    defineField("image", { type: "asset", display_name: "Image", filetypes: ["images"] }),
    linkField("link", "Link", "Optional. Makes the whole card a link."),
    defineField("link_label", {
      type: "text",
      display_name: "Link label",
      description: "Optional call to action shown on the card, e.g. “Read more”.",
      max_length: 30,
    }),
  ],
});

export const audienceCard = defineBlock({
  name: "audience_card",
  display_name: "Audience card",
  description: "One card in an audience card row. Title, link and default summary come from the audience page.",
  folder: parts,
  preview_field: "summary_override",
  fields: [
    defineField("audience_page", {
      type: "option",
      display_name: "Audience page",
      description: "The audience page this card links to.",
      required: true,
      source: "internal_stories",
      folder_slug: "who-we-serve/",
      filter_content_type: ["audience_page"],
    }),
    defineField("summary_override", {
      type: "textarea",
      display_name: "Summary for this card (optional)",
      description: "Leave blank to use the audience page's card summary.",
      max_length: 160,
    }),
    defineField("color", {
      type: "option",
      display_name: "Card color (optional)",
      description: "Leave blank to use the audience page's card color.",
      options: CARD_COLORS,
    }),
  ],
});

export const statItem = defineBlock({
  name: "stat_item",
  display_name: "Statistic",
  folder: parts,
  preview_field: "value",
  fields: [
    defineField("value", {
      type: "text",
      display_name: "Figure",
      description: "The number itself, e.g. “40+” or “$4.2B”.",
      required: true,
      max_length: 12,
    }),
    defineField("label", { type: "text", display_name: "Label", required: true, max_length: 60 }),
    defineField("note", {
      type: "text",
      display_name: "Footnote",
      description: "Source or as-of date, e.g. “As of June 30, 2026”. Required for performance or asset figures.",
      max_length: 120,
    }),
  ],
});

export const accordionItem = defineBlock({
  name: "accordion_item",
  display_name: "Question and answer",
  folder: parts,
  preview_field: "question",
  fields: [
    defineField("question", { type: "text", display_name: "Question", required: true, max_length: 160 }),
    defineField("answer", {
      type: "richtext",
      display_name: "Answer",
      required: true,
      customize_toolbar: true,
      toolbar: ["bold", "italic", "link", "list", "olist", "paragraph"],
    }),
  ],
});

export const tabItem = defineBlock({
  name: "tab_item",
  display_name: "Tab",
  folder: parts,
  preview_field: "label",
  fields: [
    defineField("label", { type: "text", display_name: "Tab label", required: true, max_length: 30 }),
    defineField("content", {
      type: "richtext",
      display_name: "Content",
      required: true,
      customize_toolbar: true,
      toolbar: ["bold", "italic", "link", "list", "olist", "paragraph", "h3", "h4"],
    }),
  ],
});

export const documentItem = defineBlock({
  name: "document_item",
  display_name: "Document (PDF)",
  description: "A PDF from the asset library, with a label. Upload PDFs to a folder such as Insights/PDFs or Regulatory.",
  folder: parts,
  preview_field: "label",
  fields: [
    defineField("label", { type: "text", display_name: "Label", required: true, max_length: 80 }),
    defineField("file", {
      type: "asset",
      display_name: "PDF file",
      required: true,
      filetypes: ["texts"],
      restrict_assets: true,
      asset_whitelist: ["pdf"],
    }),
    defineField("description", { type: "textarea", display_name: "Description", max_length: 200 }),
  ],
});

export const collageBlock = defineBlock({
  name: "collage_block",
  display_name: "Collage color block",
  description: "A translucent color block over the hero sketch.",
  folder: parts,
  preview_field: "color",
  fields: [
    defineField("color", {
      type: "option",
      display_name: "Color",
      options: COLLAGE_COLORS,
      required: true,
      exclude_empty_option: true,
      default_value: "amber",
    }),
    defineField("size", {
      type: "option",
      display_name: "Size",
      options: COLLAGE_SIZES,
      default_value: "medium",
      exclude_empty_option: true,
    }),
    defineField("position", {
      type: "option",
      display_name: "Position",
      options: COLLAGE_POSITIONS,
      default_value: "center",
      exclude_empty_option: true,
    }),
    defineField("opacity", {
      type: "option",
      display_name: "Opacity",
      options: COLLAGE_OPACITIES,
      default_value: "75",
      exclude_empty_option: true,
    }),
  ],
});

export const platformCard = defineBlock({
  name: "platform_card",
  display_name: "Client platform",
  description: "An external platform clients log in to (e.g. Schwab, Fidelity).",
  folder: parts,
  preview_field: "name",
  fields: [
    defineField("name", { type: "text", display_name: "Platform name", required: true, max_length: 50 }),
    defineField("logo", { type: "asset", display_name: "Logo", filetypes: ["images"] }),
    defineField("description", { type: "textarea", display_name: "Description", max_length: 200 }),
    linkField("url", "Login address", "The platform's login page.", true),
    defineField("new_tab", {
      type: "boolean",
      display_name: "Open in a new tab",
      default_value: true,
    }),
  ],
});

/* Site settings parts --------------------------------------------------- */

export const navLink = defineBlock({
  name: "nav_link",
  display_name: "Link",
  folder: siteParts,
  preview_field: "label",
  fields: [
    defineField("label", { type: "text", display_name: "Label", required: true, max_length: 40 }),
    linkField("link", "Link", undefined, true),
    defineField("description", {
      type: "text",
      display_name: "Description",
      description: "Optional short text under the link in dropdown menus.",
      max_length: 90,
    }),
  ],
});

export const navItem = defineBlock({
  name: "nav_item",
  display_name: "Menu item",
  description: "A top-level menu item. Add links under it to make a dropdown.",
  folder: siteParts,
  preview_field: "label",
  fields: [
    defineField("label", { type: "text", display_name: "Label", required: true, max_length: 30 }),
    linkField("link", "Link", "Where the item itself goes (the landing page). Optional if it has a dropdown."),
    defineField("children", {
      type: "bloks",
      display_name: "Dropdown links",
      allow: [navLink],
    }),
  ],
});

export const footerColumn = defineBlock({
  name: "footer_column",
  display_name: "Footer column",
  folder: siteParts,
  preview_field: "heading",
  fields: [
    defineField("heading", { type: "text", display_name: "Heading", max_length: 40 }),
    defineField("links", { type: "bloks", display_name: "Links", allow: [navLink] }),
  ],
});

export const footerStripItem = defineBlock({
  name: "footer_strip_item",
  display_name: "Footer strip item",
  description: "One of the short items in the strip under the homepage cards, e.g. “Independent since 1983”.",
  folder: siteParts,
  preview_field: "text",
  fields: [
    defineField("text", { type: "text", display_name: "Text", required: true, max_length: 50 }),
    linkField("link", "Link", "Optional."),
  ],
});

export const socialLink = defineBlock({
  name: "social_link",
  display_name: "Social link",
  folder: siteParts,
  preview_field: "platform",
  fields: [
    defineField("platform", {
      type: "option",
      display_name: "Platform",
      options: SOCIAL_PLATFORMS,
      required: true,
      exclude_empty_option: true,
      default_value: "linkedin",
    }),
    linkField("url", "Profile address", undefined, true),
  ],
});

export const partBlocks = {
  button,
  card,
  audienceCard,
  statItem,
  accordionItem,
  tabItem,
  documentItem,
  collageBlock,
  platformCard,
  navLink,
  navItem,
  footerColumn,
  footerStripItem,
  socialLink,
};
