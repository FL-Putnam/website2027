import { defineDatasource } from "@storyblok/schema";

/**
 * Controlled vocabularies (BUILD-SPEC: Taxonomy). Each is a Storyblok
 * datasource; content picks terms through option fields sourced from it.
 * `schema push` creates the datasources; their entries (the terms) are seeded
 * by `npm run storyblok:seed-terms` from datasource-entries.ts, after which
 * administrators maintain them in Storyblok.
 */
export const audience = defineDatasource({ name: "Audience", slug: "audience" });
export const insightCategory = defineDatasource({ name: "Insight category", slug: "insight-category" });
export const topic = defineDatasource({ name: "Topic tags", slug: "topic" });
export const contentFormat = defineDatasource({ name: "Content format", slug: "content-format" });
export const service = defineDatasource({ name: "Service", slug: "service" });
export const officeLocation = defineDatasource({ name: "Office location", slug: "office-location" });

export const datasources = {
  audience,
  insightCategory,
  topic,
  contentFormat,
  service,
  officeLocation,
};
