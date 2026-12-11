import { describe, expect, it } from "vitest";
import {
  isRoutableSlug,
  safePreviewPath,
  segmentsToSlug,
  slugToPath,
  slugToSegments,
} from "./paths";

describe("slug and path mapping", () => {
  it("maps the homepage both ways", () => {
    expect(segmentsToSlug(undefined)).toBe("home");
    expect(segmentsToSlug([])).toBe("home");
    expect(slugToPath("home")).toBe("/");
    expect(slugToSegments("home")).toEqual([]);
  });

  it("maps nested pages and trims slashes", () => {
    expect(segmentsToSlug(["who-we-serve", "family-offices"])).toBe("who-we-serve/family-offices");
    expect(slugToPath("about/team/")).toBe("/about/team");
    expect(slugToSegments("/insights/market-outlook/")).toEqual(["insights", "market-outlook"]);
  });

  it("decodes URL-encoded segments", () => {
    expect(segmentsToSlug(["a%20b"])).toBe("a b");
  });

  it("excludes heroes and settings from routing", () => {
    expect(isRoutableSlug("heroes/homepage")).toBe(false);
    expect(isRoutableSlug("settings/site-settings")).toBe(false);
    expect(isRoutableSlug("about")).toBe(true);
  });
});

describe("safePreviewPath", () => {
  it("accepts story slugs", () => {
    expect(safePreviewPath("home")).toBe("/");
    expect(safePreviewPath("")).toBe("/");
    expect(safePreviewPath("about/team")).toBe("/about/team");
    expect(safePreviewPath("/insights/")).toBe("/insights");
  });

  it("rejects open redirects and traversal", () => {
    expect(safePreviewPath(null)).toBeNull();
    expect(safePreviewPath("https://evil.example")).toBeNull();
    expect(safePreviewPath("javascript:alert(1)")).toBeNull();
    expect(safePreviewPath("//evil.example")).toBeNull();
    expect(safePreviewPath("\\\\evil.example")).toBeNull();
    expect(safePreviewPath("a/../b")).toBeNull();
    expect(safePreviewPath("a?b=c")).toBeNull();
  });
});
