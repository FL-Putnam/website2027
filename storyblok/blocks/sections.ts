import { defineBlock, defineField } from "@storyblok/schema";
import { audiencesField, linkField, officesField, sectionFields, topicsField } from "../fields";
import { contentFormat, insightCategory } from "../datasources";
import { pageSections } from "../folders";
import {
  COLUMN_COUNTS,
  EVENT_TIMEFRAMES,
  FEED_SORTS,
  IMAGE_POSITIONS,
  MEDIA_TYPES,
  SPACER_SIZES,
} from "../options";
import {
  accordionItem,
  audienceCard,
  button,
  card,
  documentItem,
  statItem,
  tabItem,
} from "./parts";

/**
 * Page sections: the reusable body blocks editors add, remove and reorder on
 * any page (BUILD-SPEC: Reusable body blocks). Each has background and spacing
 * options from the design tokens.
 */

const heading = (description?: string) =>
  defineField("heading", { type: "text", display_name: "Heading", description, max_length: 120 });

const intro = () =>
  defineField("intro", { type: "textarea", display_name: "Introduction", max_length: 400 });

const RICH_TOOLBAR = [
  "bold",
  "italic",
  "link",
  "list",
  "olist",
  "paragraph",
  "h2",
  "h3",
  "h4",
  "quote",
  "hrule",
] as const;

export const richTextSection = defineBlock({
  name: "rich_text",
  display_name: "Rich text",
  description: "Formatted text: headings, paragraphs, lists and links.",
  folder: pageSections,
  fields: [
    defineField("text", {
      type: "richtext",
      display_name: "Text",
      required: true,
      customize_toolbar: true,
      toolbar: [...RICH_TOOLBAR],
    }),
    ...sectionFields(),
  ],
});

export const textImage = defineBlock({
  name: "text_image",
  display_name: "Text and image",
  description: "Two columns: text on one side, an image on the other.",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    defineField("text", {
      type: "richtext",
      display_name: "Text",
      required: true,
      customize_toolbar: true,
      toolbar: [...RICH_TOOLBAR],
    }),
    defineField("image", {
      type: "asset",
      display_name: "Image",
      description: "Add alt text to the image in the asset library: it describes the image to screen-reader users.",
      required: true,
      filetypes: ["images"],
    }),
    defineField("image_position", {
      type: "option",
      display_name: "Image position",
      options: IMAGE_POSITIONS,
      default_value: "right",
      exclude_empty_option: true,
    }),
    defineField("buttons", { type: "bloks", display_name: "Buttons", allow: [button], maximum: 2 }),
    ...sectionFields(),
  ],
});

export const cardGrid = defineBlock({
  name: "card_grid",
  display_name: "Card grid",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    intro(),
    defineField("cards", { type: "bloks", display_name: "Cards", required: true, allow: [card] }),
    defineField("columns", {
      type: "option",
      display_name: "Columns on wide screens",
      options: COLUMN_COUNTS,
      default_value: "3",
      exclude_empty_option: true,
    }),
    ...sectionFields(),
  ],
});

export const audienceCardRow = defineBlock({
  name: "audience_card_row",
  display_name: "Audience card row",
  description: "The row of audience cards (homepage). Each card links to an audience page and uses its card fields.",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    defineField("heading", {
      type: "text",
      display_name: "Heading (screen readers only)",
      description: "Read aloud by screen readers to introduce the cards; not shown on the page.",
      max_length: 80,
    }),
    defineField("cards", {
      type: "bloks",
      display_name: "Cards",
      description: "Drag to reorder.",
      required: true,
      allow: [audienceCard],
      maximum: 6,
    }),
    defineField("cta_label", {
      type: "text",
      display_name: "Card link label",
      description: "Shown on each card on hover and focus, e.g. “Explore”.",
      max_length: 20,
      default_value: "Explore",
    }),
    ...sectionFields(),
  ],
});

export const ctaBanner = defineBlock({
  name: "cta_banner",
  display_name: "Call to action banner",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    defineField("heading", { type: "text", display_name: "Heading", required: true, max_length: 100 }),
    defineField("text", { type: "textarea", display_name: "Text", max_length: 300 }),
    defineField("buttons", { type: "bloks", display_name: "Buttons", allow: [button], maximum: 2 }),
    ...sectionFields(),
  ],
});

export const statsRow = defineBlock({
  name: "stats_row",
  display_name: "Statistics row",
  description: "Key figures in a row. Compliance-sensitive: performance and asset figures need a footnote and disclosure.",
  folder: pageSections,
  preview_field: "heading",
  tags: ["Compliance-sensitive"],
  fields: [
    heading(),
    defineField("stats", { type: "bloks", display_name: "Figures", required: true, allow: [statItem], maximum: 6 }),
    defineField("disclosure", {
      type: "textarea",
      display_name: "Disclosure",
      description: "Shown under the figures. Required when any figure relates to performance, assets or rankings.",
      max_length: 600,
    }),
    ...sectionFields(),
  ],
});

export const quote = defineBlock({
  name: "quote",
  display_name: "Quote or testimonial",
  description: "Compliance-sensitive: testimonials and endorsements need the disclosure filled in.",
  folder: pageSections,
  preview_field: "quote",
  tags: ["Compliance-sensitive"],
  fields: [
    defineField("quote", { type: "textarea", display_name: "Quote", required: true, max_length: 500 }),
    defineField("attribution", { type: "text", display_name: "Name", max_length: 80 }),
    defineField("role", { type: "text", display_name: "Role or organization", max_length: 100 }),
    defineField("is_testimonial", {
      type: "boolean",
      display_name: "This is a client testimonial or endorsement",
      description: "Turn on for any statement by a client or third party about the firm. The disclosure is then required.",
    }),
    defineField("disclosure", {
      type: "textarea",
      display_name: "Disclosure",
      description: "Required for testimonials: whether the person is a client, any compensation, and conflicts of interest.",
      max_length: 600,
    }),
    ...sectionFields(),
  ],
});

export const accordion = defineBlock({
  name: "accordion",
  display_name: "Questions and answers (accordion)",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    defineField("items", { type: "bloks", display_name: "Questions", required: true, allow: [accordionItem] }),
    ...sectionFields(),
  ],
});

export const tabs = defineBlock({
  name: "tabs",
  display_name: "Tabbed content",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    defineField("tabs", { type: "bloks", display_name: "Tabs", required: true, allow: [tabItem], maximum: 6 }),
    ...sectionFields(),
  ],
});

export const videoEmbed = defineBlock({
  name: "video_embed",
  display_name: "Video",
  description: "A YouTube or Vimeo video.",
  folder: pageSections,
  preview_field: "title",
  fields: [
    defineField("url", {
      type: "text",
      display_name: "Video address",
      description: "The YouTube or Vimeo address of the video.",
      required: true,
    }),
    defineField("title", {
      type: "text",
      display_name: "Video title",
      description: "Describes the video for screen-reader users.",
      required: true,
      max_length: 100,
    }),
    defineField("caption", { type: "text", display_name: "Caption", max_length: 200 }),
    ...sectionFields(),
  ],
});

export const imageGallery = defineBlock({
  name: "image_gallery",
  display_name: "Image gallery",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    defineField("images", {
      type: "multiasset",
      display_name: "Images",
      description: "Add alt text and a title (used as the caption) to each image in the asset library.",
      required: true,
      filetypes: ["images"],
    }),
    ...sectionFields(),
  ],
});

export const insightsFeed = defineBlock({
  name: "insights_feed",
  display_name: "Insights feed",
  description: "A list of articles chosen by filters. Leave a filter blank to include everything.",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    defineField("categories", {
      type: "options",
      display_name: "Categories",
      source: "internal",
      datasource: insightCategory,
    }),
    topicsField(),
    audiencesField("Leave blank on an audience page to show that page's audience."),
    defineField("formats", {
      type: "options",
      display_name: "Content formats",
      source: "internal",
      datasource: contentFormat,
    }),
    defineField("sort", {
      type: "option",
      display_name: "Order",
      options: FEED_SORTS,
      default_value: "newest",
      exclude_empty_option: true,
    }),
    defineField("count", {
      type: "number",
      display_name: "Number of articles",
      default_value: "3",
      min_value: 1,
      max_value: 12,
    }),
    defineField("pinned", {
      type: "options",
      display_name: "Pinned articles",
      description: "Shown first, in this order, whatever the filters.",
      source: "internal_stories",
      folder_slug: "insights/",
      filter_content_type: ["article"],
    }),
    defineField("link_label", { type: "text", display_name: "“See all” link label", max_length: 30 }),
    linkField("link", "“See all” link"),
    ...sectionFields(),
  ],
});

export const eventsFeed = defineBlock({
  name: "events_feed",
  display_name: "Media & events feed",
  description: "A list of press mentions, events or webinars chosen by filters.",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    defineField("types", {
      type: "options",
      display_name: "Types",
      description: "Leave blank for all types.",
      options: MEDIA_TYPES,
    }),
    defineField("timeframe", {
      type: "option",
      display_name: "Which items",
      options: EVENT_TIMEFRAMES,
      default_value: "upcoming",
      exclude_empty_option: true,
    }),
    audiencesField("Leave blank on an audience page to show that page's audience."),
    topicsField(),
    officesField(),
    defineField("count", {
      type: "number",
      display_name: "Number of items",
      default_value: "3",
      min_value: 1,
      max_value: 12,
    }),
    defineField("pinned", {
      type: "options",
      display_name: "Pinned items",
      description: "Shown first, in this order, whatever the filters.",
      source: "internal_stories",
      folder_slug: "media-events/",
      filter_content_type: ["media_event"],
    }),
    defineField("link_label", { type: "text", display_name: "“See all” link label", max_length: 30 }),
    linkField("link", "“See all” link"),
    ...sectionFields(),
  ],
});

export const teamGrid = defineBlock({
  name: "team_grid",
  display_name: "Team grid",
  description: "Team members chosen by filters, or picked by hand.",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    intro(),
    audiencesField("Leave blank on an audience page to show that page's audience."),
    officesField(),
    defineField("count", {
      type: "number",
      display_name: "Maximum number of people",
      description: "Leave blank to show everyone who matches.",
      min_value: 1,
      max_value: 100,
    }),
    defineField("pinned", {
      type: "options",
      display_name: "Pinned people",
      description: "Shown first, in this order, whatever the filters.",
      source: "internal_stories",
      folder_slug: "team/",
      filter_content_type: ["team_member"],
    }),
    defineField("pinned_only", {
      type: "boolean",
      display_name: "Show only the pinned people",
    }),
    ...sectionFields(),
  ],
});

export const documentList = defineBlock({
  name: "document_list",
  display_name: "Document list",
  description: "A list of PDF downloads.",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    defineField("documents", { type: "bloks", display_name: "Documents", required: true, allow: [documentItem] }),
    ...sectionFields(),
  ],
});

export const contactForm = defineBlock({
  name: "contact_form",
  display_name: "Contact form",
  description: "The contact form. All wording is editable here; which fields are required is fixed by the website.",
  folder: pageSections,
  preview_field: "heading",
  fields: [
    heading(),
    intro(),
    defineField("tab-labels", {
      type: "tab",
      display_name: "Field labels",
      keys: [
        "name_label",
        "email_label",
        "phone_label",
        "phone_help",
        "audience_label",
        "message_label",
        "message_help",
        "required_note",
      ],
    }),
    defineField("name_label", { type: "text", display_name: "Name label", default_value: "Name", max_length: 40 }),
    defineField("email_label", { type: "text", display_name: "Email label", default_value: "Email", max_length: 40 }),
    defineField("phone_label", {
      type: "text",
      display_name: "Phone label",
      default_value: "Phone (optional)",
      max_length: 40,
    }),
    defineField("phone_help", { type: "text", display_name: "Phone help text", max_length: 120 }),
    defineField("audience_label", {
      type: "text",
      display_name: "“I am…” label",
      description: "Label for the list of audiences visitors can pick from. Leave blank to hide the question.",
      max_length: 60,
    }),
    defineField("message_label", {
      type: "text",
      display_name: "Message label",
      default_value: "How can we help?",
      max_length: 60,
    }),
    defineField("message_help", { type: "text", display_name: "Message help text", max_length: 120 }),
    defineField("required_note", {
      type: "text",
      display_name: "Required fields note",
      default_value: "All fields are required unless marked optional.",
      max_length: 120,
    }),
    defineField("tab-messages", {
      type: "tab",
      display_name: "Consent and messages",
      keys: ["consent_text", "submit_label", "success_message", "error_message"],
    }),
    defineField("consent_text", {
      type: "richtext",
      display_name: "Consent statement",
      description: "The statement visitors agree to by ticking the consent box. It is stored with each submission.",
      required: true,
      customize_toolbar: true,
      toolbar: ["bold", "italic", "link"],
    }),
    defineField("submit_label", {
      type: "text",
      display_name: "Send button label",
      default_value: "Send",
      max_length: 30,
    }),
    defineField("success_message", {
      type: "textarea",
      display_name: "Message after sending",
      required: true,
      max_length: 300,
    }),
    defineField("error_message", {
      type: "textarea",
      display_name: "Message if sending fails",
      required: true,
      max_length: 300,
    }),
    ...sectionFields(),
  ],
});

export const spacer = defineBlock({
  name: "spacer",
  display_name: "Spacer or divider",
  folder: pageSections,
  fields: [
    defineField("size", {
      type: "option",
      display_name: "Size",
      options: SPACER_SIZES,
      default_value: "medium",
      exclude_empty_option: true,
    }),
    defineField("divider", { type: "boolean", display_name: "Show a divider line" }),
  ],
});

export const sectionBlocks = {
  richTextSection,
  textImage,
  cardGrid,
  audienceCardRow,
  ctaBanner,
  statsRow,
  quote,
  accordion,
  tabs,
  videoEmbed,
  imageGallery,
  insightsFeed,
  eventsFeed,
  teamGrid,
  documentList,
  contactForm,
  spacer,
};
