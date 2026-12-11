import { defineSchema, type Schema as InferSchema } from "@storyblok/schema";
import { contentTypeBlocks } from "./blocks/content-types";
import { inlineBlocks } from "./blocks/inline";
import { partBlocks } from "./blocks/parts";
import { sectionBlocks } from "./blocks/sections";
import { datasources } from "./datasources";
import { folders } from "./folders";

/**
 * The Storyblok schema, in code (BUILD-SPEC: Content model). Push it to a space
 * with `npm run schema:push`; check it offline with `npm run schema:validate`.
 * Never edit blocks in the Storyblok UI: the next push would overwrite them.
 */
export const schema = defineSchema({
  blocks: {
    ...contentTypeBlocks,
    ...sectionBlocks,
    ...partBlocks,
    ...inlineBlocks,
  },
  folders,
  datasources,
});

export default schema;

export type Schema = InferSchema<typeof schema>;
