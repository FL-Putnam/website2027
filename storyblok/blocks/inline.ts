import { defineBlock, defineField } from "@storyblok/schema";
import { articleInline } from "../folders";
import { CALLOUT_TONES } from "../options";

/**
 * Blocks editors can insert inside an article's rich text body (BUILD-SPEC:
 * Articles, Body). Quote, video, PDF download and CTA reuse the page section
 * blocks; these three exist only inside articles.
 */

export const inlineImage = defineBlock({
  name: "inline_image",
  display_name: "Image",
  folder: articleInline,
  fields: [
    defineField("image", {
      type: "asset",
      display_name: "Image",
      description: "Add alt text to the image in the asset library.",
      required: true,
      filetypes: ["images"],
    }),
    defineField("caption", { type: "text", display_name: "Caption", max_length: 200 }),
    defineField("wide", { type: "boolean", display_name: "Wider than the text column" }),
  ],
});

export const chartImage = defineBlock({
  name: "chart_image",
  display_name: "Chart",
  description: "A chart as an image, with a title and source line.",
  folder: articleInline,
  preview_field: "title",
  fields: [
    defineField("title", { type: "text", display_name: "Chart title", required: true, max_length: 120 }),
    defineField("image", {
      type: "asset",
      display_name: "Chart image",
      description: "In the asset library, give the image alt text that states what the chart shows.",
      required: true,
      filetypes: ["images"],
    }),
    defineField("source", {
      type: "text",
      display_name: "Source",
      description: "Data source and date, e.g. “Source: Bloomberg, as of June 30, 2026”.",
      max_length: 200,
    }),
  ],
});

export const callout = defineBlock({
  name: "callout",
  display_name: "Callout",
  description: "A highlighted box for a key point or note.",
  folder: articleInline,
  preview_field: "heading",
  fields: [
    defineField("heading", { type: "text", display_name: "Heading", max_length: 80 }),
    defineField("text", {
      type: "richtext",
      display_name: "Text",
      required: true,
      customize_toolbar: true,
      toolbar: ["bold", "italic", "link", "list"],
    }),
    defineField("tone", {
      type: "option",
      display_name: "Style",
      options: CALLOUT_TONES,
      default_value: "note",
      exclude_empty_option: true,
    }),
  ],
});

export const inlineBlocks = { inlineImage, chartImage, callout };
