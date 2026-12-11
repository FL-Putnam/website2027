import { describe, expect, it } from "vitest";
import { storySlugTag, tagsForWebhook, TAG_ALL, TAG_LISTS } from "./tags";

describe("cache tags", () => {
  it("normalizes slugs so fetch and webhook agree", () => {
    expect(storySlugTag("/about/team/")).toBe(storySlugTag("about/team"));
  });

  it("revalidates the story, its id and list reads on publish", () => {
    expect(tagsForWebhook({ action: "published", full_slug: "about", story_id: 42 }).sort()).toEqual(
      [TAG_LISTS, "sb:id:42", "sb:story:about"].sort(),
    );
  });

  it("revalidates everything for events without a story", () => {
    expect(tagsForWebhook({ action: "release_merged" })).toContain(TAG_ALL);
  });
});
