/**
 * Query builders for the dynamic feed blocks (insights feed, media & events
 * feed, team grid), on Storyblok's Content Delivery API filter queries.
 * Pure functions: unit-tested in feeds.test.ts.
 */

export type FilterQuery = Record<string, Record<string, string>>;

export interface ListQuery {
  content_type: string;
  starts_with: string;
  filter_query?: FilterQuery;
  sort_by?: string;
  per_page: number;
}

/** Cleans an editor's multi-option value into a list of terms. */
export function terms(value: unknown): string[] {
  const list = Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : [];
  return list.map((v) => String(v).trim()).filter(Boolean);
}

function addAny(filter: FilterQuery, field: string, values: string[]) {
  if (values.length) filter[field] = { any_in_array: values.join(",") };
}

function addIn(filter: FilterQuery, field: string, values: string[]) {
  if (values.length) filter[field] = { in: values.join(",") };
}

/** Storyblok date filters take "YYYY-MM-DD HH:mm" in UTC. */
export function storyblokDate(date: Date): string {
  return date.toISOString().slice(0, 16).replace("T", " ");
}

export function clampCount(value: unknown, fallback: number, max = 24): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? Math.min(Math.floor(n), max) : fallback;
}

export interface ArticleFilters {
  categories?: unknown;
  topics?: unknown;
  audiences?: unknown;
  formats?: unknown;
  sort?: unknown;
  count?: unknown;
  /** Only featured articles (used to put them first). */
  featuredOnly?: boolean;
}

export function articleQuery(f: ArticleFilters): ListQuery {
  const filter: FilterQuery = {};
  addIn(filter, "category", terms(f.categories));
  addAny(filter, "topics", terms(f.topics));
  addAny(filter, "audiences", terms(f.audiences));
  addIn(filter, "format", terms(f.formats));
  if (f.featuredOnly) filter.featured = { is: "true" };
  const direction = f.sort === "oldest" ? "asc" : "desc";
  return {
    content_type: "article",
    starts_with: "insights/",
    filter_query: Object.keys(filter).length ? filter : undefined,
    sort_by: `content.publish_date:${direction}`,
    per_page: clampCount(f.count, 3),
  };
}

export interface EventFilters {
  types?: unknown;
  timeframe?: unknown;
  audiences?: unknown;
  topics?: unknown;
  offices?: unknown;
  count?: unknown;
}

export function eventQuery(f: EventFilters, now: Date): ListQuery {
  const filter: FilterQuery = {};
  addIn(filter, "type", terms(f.types));
  addAny(filter, "audiences", terms(f.audiences));
  addAny(filter, "topics", terms(f.topics));
  addAny(filter, "offices", terms(f.offices));
  const timeframe = f.timeframe === "past" || f.timeframe === "all" ? f.timeframe : "upcoming";
  if (timeframe === "upcoming") filter.start = { gt_date: storyblokDate(now) };
  if (timeframe === "past") filter.start = { lt_date: storyblokDate(now) };
  return {
    content_type: "media_event",
    starts_with: "media-events/",
    filter_query: Object.keys(filter).length ? filter : undefined,
    sort_by: `content.start:${timeframe === "upcoming" ? "asc" : "desc"}`,
    per_page: clampCount(f.count, 3),
  };
}

export interface TeamFilters {
  audiences?: unknown;
  offices?: unknown;
  count?: unknown;
}

export function teamQuery(f: TeamFilters): ListQuery {
  const filter: FilterQuery = {};
  addAny(filter, "audiences", terms(f.audiences));
  addAny(filter, "offices", terms(f.offices));
  return {
    content_type: "team_member",
    starts_with: "team/",
    filter_query: Object.keys(filter).length ? filter : undefined,
    sort_by: "content.sort_order:asc:int,content.name:asc",
    per_page: clampCount(f.count, 100, 100),
  };
}

/**
 * Combines pinned items, featured items and the filtered list: pinned first in
 * the editor's order, no duplicates, cut to `count`.
 */
export function mergeFeed<T extends { uuid: string }>(groups: T[][], count: number): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const group of groups) {
    for (const item of group) {
      if (out.length >= count) return out;
      if (seen.has(item.uuid)) continue;
      seen.add(item.uuid);
      out.push(item);
    }
  }
  return out;
}
