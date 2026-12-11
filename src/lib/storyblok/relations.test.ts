import { describe, expect, it } from "vitest";
import { schema } from "@schema/schema";
import { collectInlinedStoryIds, referencedStories, referencedStory, RESOLVE_RELATIONS } from "./relations";

const story = (id: number, content: Record<string, unknown> = {}) => ({
  id,
  uuid: `uuid-${id}`,
  name: `Story ${id}`,
  full_slug: `s/${id}`,
  content: { component: "x", _uid: `u${id}`, ...content },
});

describe("relations", () => {
  it("resolves every story reference field in the schema", () => {
    const referenceFields = Object.values(schema.blocks).flatMap((block) =>
      block.fields
        .filter((f) => (f.type === "option" || f.type === "options") && "source" in f && f.source === "internal_stories")
        .map((f) => `${block.name}.${f.name}`),
    );
    expect([...RESOLVE_RELATIONS].sort()).toEqual(referenceFields.sort());
  });

  it("reads resolved references and ignores unresolved UUIDs", () => {
    expect(referencedStory(story(1))?.id).toBe(1);
    expect(referencedStory("a-uuid")).toBeNull();
    expect(referencedStories([story(1), "dangling-uuid", story(2)]).map((s) => s.id)).toEqual([1, 2]);
  });

  it("collects ids of nested inlined stories for cache tags", () => {
    const content = {
      hero: story(10),
      body: [{ component: "audience_card_row", cards: [{ audience_page: story(20, { hero: story(30) }) }] }],
    };
    expect([...collectInlinedStoryIds(content)].sort()).toEqual([10, 20, 30]);
  });
});
