import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkPairs, contrastRatio, parseColorTokens } from "./contrast.mts";

const tokens = parseColorTokens(readFileSync("src/styles/tokens.css", "utf8"));

describe("contrastRatio", () => {
  it("matches the ratios measured in the build spec", () => {
    expect(contrastRatio("#004260", "#eceff2")).toBeCloseTo(9.3, 1);
    expect(contrastRatio("#306e9a", "#d2dbe1")).toBeCloseTo(3.9, 1);
    expect(contrastRatio("#b9893d", "#eceff2")).toBeCloseTo(2.7, 1);
    expect(contrastRatio("#ffffff", "#004260")).toBeCloseTo(10.8, 1);
  });

  it("is symmetric and 21:1 for black on white", () => {
    expect(contrastRatio("#000", "#fff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#fff", "#000")).toBeCloseTo(21, 5);
  });
});

describe("design tokens", () => {
  it("defines every brand color from the spec", () => {
    expect(tokens).toMatchObject({
      "brand-navy": "#004260",
      "brand-blue": "#306e9a",
      "surface-1": "#eceff2",
      "surface-2": "#d2dbe1",
      "accent-gold": "#b9893d",
    });
  });

  it("passes WCAG AA for every approved pair", () => {
    const failures = checkPairs(tokens).filter((r) => !r.pass);
    expect(failures).toEqual([]);
  });

  it("would reject gold used as text", () => {
    const [result] = checkPairs(tokens, [
      { foreground: "accent-gold", background: "surface-1", use: "text", note: "forbidden" },
    ]);
    expect(result.pass).toBe(false);
  });
});
