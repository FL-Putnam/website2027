/**
 * Fixed option lists used by schema fields. Values are what the website reads;
 * names are what editors see. Every value here must have a matching style or
 * asset on the website, so editors can never pick a free-form color or size
 * (BUILD-SPEC: Visual design, Components).
 *
 * Shared by the schema (storyblok/) and the React components (src/), so the two
 * can't drift apart.
 */

type Option = { readonly name: string; readonly value: string };

/** Section background, from the design tokens. */
export const BACKGROUNDS = [
  { name: "Light (default)", value: "surface-1" },
  { name: "Light grey-blue", value: "surface-2" },
  { name: "Navy", value: "navy" },
  { name: "Blue", value: "blue" },
] as const satisfies readonly Option[];

/** Vertical space above and below a section. */
export const SPACING = [
  { name: "Default", value: "default" },
  { name: "Compact", value: "compact" },
  { name: "Spacious", value: "spacious" },
  { name: "None", value: "none" },
] as const satisfies readonly Option[];

/** The eight supplied geometric sketches (BUILD-SPEC: Geometric background sketches). */
export const SKETCHES = [
  { name: "Triangle", value: "triangle" },
  { name: "Spiral", value: "spiral" },
  { name: "Divergence", value: "divergence" },
  { name: "Balance", value: "balance" },
  { name: "Circle", value: "circle" },
  { name: "Connection", value: "connection" },
  { name: "Guidance", value: "guidance" },
  { name: "Perspective", value: "perspective" },
] as const satisfies readonly Option[];

export const SKETCH_POSITIONS = [
  { name: "Right", value: "right" },
  { name: "Left", value: "left" },
  { name: "Center", value: "center" },
  { name: "Full width", value: "full" },
] as const satisfies readonly Option[];

export const SKETCH_SCALES = [
  { name: "Medium", value: "medium" },
  { name: "Small", value: "small" },
  { name: "Large", value: "large" },
] as const satisfies readonly Option[];

export const SKETCH_OPACITIES = [
  { name: "Subtle (12%)", value: "12" },
  { name: "Light (16%)", value: "16" },
  { name: "Medium (20%)", value: "20" },
  { name: "Full strength", value: "100" },
] as const satisfies readonly Option[];

export const HERO_LAYOUTS = [
  { name: "Left-aligned", value: "left" },
  { name: "Centered", value: "centered" },
  { name: "Split: text and image", value: "split_image" },
  { name: "Split: text and sketch collage", value: "split_collage" },
] as const satisfies readonly Option[];

export const OVERLAYS = [
  { name: "None", value: "none" },
  { name: "Light", value: "light" },
  { name: "Medium", value: "medium" },
  { name: "Strong", value: "strong" },
] as const satisfies readonly Option[];

/** Translucent color blocks in the hero's sketch collage. */
export const COLLAGE_COLORS = [
  { name: "Amber", value: "amber" },
  { name: "Rose", value: "rose" },
  { name: "Blue", value: "blue" },
] as const satisfies readonly Option[];

export const COLLAGE_SIZES = [
  { name: "Small", value: "small" },
  { name: "Medium", value: "medium" },
  { name: "Large", value: "large" },
] as const satisfies readonly Option[];

export const COLLAGE_POSITIONS = [
  { name: "Top left", value: "top-left" },
  { name: "Top right", value: "top-right" },
  { name: "Center", value: "center" },
  { name: "Bottom left", value: "bottom-left" },
  { name: "Bottom right", value: "bottom-right" },
] as const satisfies readonly Option[];

export const COLLAGE_OPACITIES = [
  { name: "60%", value: "60" },
  { name: "75%", value: "75" },
  { name: "90%", value: "90" },
] as const satisfies readonly Option[];

/** Audience card colors (homepage draft; awaiting client confirmation, DECISIONS 1.14). */
export const CARD_COLORS = [
  { name: "Pale blue-grey", value: "surface-2" },
  { name: "Deep blue", value: "blue" },
  { name: "Amber", value: "amber" },
  { name: "Rose", value: "rose" },
  { name: "Navy", value: "navy" },
] as const satisfies readonly Option[];

export const BUTTON_STYLES = [
  { name: "Primary (filled)", value: "primary" },
  { name: "Secondary (outlined)", value: "secondary" },
] as const satisfies readonly Option[];

export const IMAGE_POSITIONS = [
  { name: "Image on the right", value: "right" },
  { name: "Image on the left", value: "left" },
] as const satisfies readonly Option[];

export const COLUMN_COUNTS = [
  { name: "3 columns", value: "3" },
  { name: "2 columns", value: "2" },
  { name: "4 columns", value: "4" },
] as const satisfies readonly Option[];

export const FEED_SORTS = [
  { name: "Newest first", value: "newest" },
  { name: "Oldest first", value: "oldest" },
] as const satisfies readonly Option[];

export const EVENT_TIMEFRAMES = [
  { name: "Upcoming", value: "upcoming" },
  { name: "Past", value: "past" },
  { name: "All", value: "all" },
] as const satisfies readonly Option[];

export const MEDIA_TYPES = [
  { name: "Press mention", value: "press" },
  { name: "Event", value: "event" },
  { name: "Webinar", value: "webinar" },
] as const satisfies readonly Option[];

export const CALLOUT_TONES = [
  { name: "Note", value: "note" },
  { name: "Key point", value: "key" },
  { name: "Important", value: "important" },
] as const satisfies readonly Option[];

export const SOCIAL_PLATFORMS = [
  { name: "LinkedIn", value: "linkedin" },
  { name: "X (Twitter)", value: "x" },
  { name: "YouTube", value: "youtube" },
  { name: "Facebook", value: "facebook" },
  { name: "Instagram", value: "instagram" },
] as const satisfies readonly Option[];

export const SPACER_SIZES = [
  { name: "Medium", value: "medium" },
  { name: "Small", value: "small" },
  { name: "Large", value: "large" },
] as const satisfies readonly Option[];

/** Option values of a list, as a union type. */
export type OptionValue<T extends readonly Option[]> = T[number]["value"];

/** Narrows an untrusted string to one of a list's values, or the fallback. */
export function pick<T extends readonly Option[]>(
  list: T,
  value: unknown,
  fallback: OptionValue<T>,
): OptionValue<T> {
  return list.some((o) => o.value === value) ? (value as OptionValue<T>) : fallback;
}
