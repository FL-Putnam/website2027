import { describe, expect, it } from "vitest";
import { articleQuery, clampCount, eventQuery, mergeFeed, storyblokDate, teamQuery, terms } from "./feeds";

describe("feed queries", () => {
  it("cleans editor term lists", () => {
    expect(terms(["a", " ", "b"])).toEqual(["a", "b"]);
    expect(terms("a,b")).toEqual(["a", "b"]);
    expect(terms(undefined)).toEqual([]);
  });

  it("builds article filters from the chosen terms", () => {
    const q = articleQuery({ categories: ["tax"], audiences: ["family-offices", "private-clients"], count: "5" });
    expect(q).toMatchObject({
      content_type: "article",
      starts_with: "insights/",
      per_page: 5,
      sort_by: "content.publish_date:desc",
      filter_query: { category: { in: "tax" }, audiences: { any_in_array: "family-offices,private-clients" } },
    });
  });

  it("leaves filter_query out when nothing is filtered", () => {
    expect(articleQuery({}).filter_query).toBeUndefined();
    expect(articleQuery({ sort: "oldest" }).sort_by).toBe("content.publish_date:asc");
  });

  it("filters featured articles", () => {
    expect(articleQuery({ featuredOnly: true }).filter_query).toEqual({ featured: { is: "true" } });
  });

  it("filters upcoming and past events by start date", () => {
    const now = new Date("2026-12-11T18:05:00Z");
    expect(eventQuery({}, now).filter_query).toEqual({ start: { gt_date: "2026-12-11 18:05" } });
    expect(eventQuery({}, now).sort_by).toBe("content.start:asc");
    expect(eventQuery({ timeframe: "past" }, now).filter_query).toEqual({ start: { lt_date: "2026-12-11 18:05" } });
    expect(eventQuery({ timeframe: "all", types: ["webinar"] }, now).filter_query).toEqual({ type: { in: "webinar" } });
  });

  it("sorts team members by sort order, then name", () => {
    expect(teamQuery({ offices: ["boston"] })).toMatchObject({
      sort_by: "content.sort_order:asc:int,content.name:asc",
      filter_query: { offices: { any_in_array: "boston" } },
    });
  });

  it("clamps counts", () => {
    expect(clampCount("abc", 3)).toBe(3);
    expect(clampCount(0, 3)).toBe(3);
    expect(clampCount(50, 3, 12)).toBe(12);
    expect(storyblokDate(new Date("2026-01-02T03:04:59Z"))).toBe("2026-01-02 03:04");
  });

  it("merges pinned, featured and listed items without duplicates", () => {
    const s = (uuid: string) => ({ uuid });
    expect(mergeFeed([[s("p")], [s("f"), s("p")], [s("a"), s("f"), s("b")]], 3).map((x) => x.uuid)).toEqual([
      "p",
      "f",
      "a",
    ]);
  });
});
