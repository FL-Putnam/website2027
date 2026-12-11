import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DATASOURCE_ENTRIES } from "./datasource-entries";
import * as options from "./options";
import { schema } from "./schema";

const registry = readFileSync(new URL("../src/lib/storyblok/registry.tsx", import.meta.url), "utf8");
const registered = new Set(
  [...(registry.match(/BLOK_COMPONENTS = \{([\s\S]*?)\n\};/)?.[1] ?? "").matchAll(/^\s+([a-z_]+):/gm)].map((m) => m[1]),
);
const chrome: string[] = (registry.match(/SITE_CHROME_BLOKS = \[([^\]]*)\]/)?.[1] ?? "").match(/[a-z_]+/g) ?? [];

describe("Storyblok schema", () => {
  const blocks = Object.values(schema.blocks);

  it("has a React component (or header/footer handling) for every block", () => {
    expect(registered.size).toBeGreaterThan(30);
    const missing = blocks.map((b) => b.name).filter((name) => !registered.has(name) && !chrome.includes(name));
    expect(missing).toEqual([]);
  });

  it("has unique block names", () => {
    const names = blocks.map((b) => b.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("marks content types as root-only and everything else as nestable", () => {
    for (const block of blocks) {
      if (block.is_root) expect(block.is_nestable, block.name).toBe(false);
      else expect(block.is_nestable, block.name).not.toBe(false);
    }
  });

  it("gives every field editor-facing text", () => {
    for (const block of blocks) {
      expect(block.display_name, block.name).toBeTruthy();
      for (const field of block.fields) {
        expect(field.display_name, `${block.name}.${field.name}`).toBeTruthy();
      }
    }
  });

  it("lists every tab's fields, and only existing ones", () => {
    for (const block of blocks) {
      const names = new Set<string>(block.fields.map((f) => f.name));
      for (const field of block.fields) {
        if (field.type !== "tab") continue;
        for (const key of (field as { keys?: string[] }).keys ?? []) expect(names.has(key), `${block.name}: ${key}`).toBe(true);
      }
    }
  });

  it("seeds terms only for datasources the schema defines", () => {
    const slugs = Object.values(schema.datasources).map((d) => d.slug);
    expect(Object.keys(DATASOURCE_ENTRIES).sort()).toEqual([...slugs].sort());
    for (const [slug, entries] of Object.entries(DATASOURCE_ENTRIES)) {
      const values = entries.map((e) => e.value);
      expect(new Set(values).size, slug).toBe(values.length);
      for (const v of values) expect(v, slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("has unique values in every option list", () => {
    for (const [name, list] of Object.entries(options)) {
      if (!Array.isArray(list)) continue;
      const values = list.map((o: { value: string }) => o.value);
      expect(new Set(values).size, name).toBe(values.length);
    }
  });
});
