import { describe, expect, it } from "vitest";
import { storyMetadata } from "./seo";
import type { SbStory } from "./types";

const story = (content: Record<string, unknown>, name = "Story") =>
  ({ name, content: { component: "page", _uid: "u", ...content } }) as unknown as SbStory;

describe("storyMetadata", () => {
  const settings = story({ site_name: "F.L.Putnam", default_meta_description: "Default description" });

  it("uses SEO fields first", () => {
    const meta = storyMetadata(story({ meta_title: "SEO title", meta_description: "SEO desc", title: "T" }), settings, false);
    expect(meta.title).toBe("SEO title");
    expect(meta.description).toBe("SEO desc");
    expect(meta.robots).toBeUndefined();
  });

  it("falls back to the title, summary and site defaults", () => {
    expect(storyMetadata(story({ title: "Article", summary: "Sum" }), settings, false)).toMatchObject({
      title: "Article",
      description: "Sum",
    });
    expect(storyMetadata(story({}, "Name"), settings, false)).toMatchObject({
      title: "Name",
      description: "Default description",
    });
  });

  it("hides drafts and noindex pages from search engines", () => {
    expect(storyMetadata(story({ noindex: true }), settings, false).robots).toEqual({ index: false, follow: false });
    expect(storyMetadata(story({}), settings, true).robots).toEqual({ index: false, follow: false });
  });
});
