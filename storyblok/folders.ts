import { defineFolder } from "@storyblok/schema";

/**
 * Block library folders, as editors see them in Storyblok's block picker.
 * Restrictions use them too: a page body accepts every block in "Page sections",
 * so a new section block is available everywhere once it's in that folder.
 */
export const contentTypes = defineFolder({ name: "Content types" });
export const pageSections = defineFolder({ name: "Page sections" });
export const parts = defineFolder({ name: "Parts" });
export const articleInline = defineFolder({ name: "Article inline blocks" });
export const siteParts = defineFolder({ name: "Site settings parts" });

export const folders = { contentTypes, pageSections, parts, articleInline, siteParts };
