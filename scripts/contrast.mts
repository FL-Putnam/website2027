/**
 * WCAG 2.2 contrast checks over the design tokens in src/styles/tokens.css.
 * Shared by the CI script (check-contrast.mts) and the unit tests.
 */

export interface ContrastPair {
  /** Token names without the --color- prefix, e.g. "brand-navy". */
  foreground: string;
  background: string;
  /** "text" needs 4.5:1, "large-text" and "ui" need 3:1 (WCAG 1.4.3 / 1.4.11). */
  use: "text" | "large-text" | "ui";
  note: string;
}

/**
 * Every foreground/background combination the components are allowed to use.
 * Adding a pair here is how a new combination gets approved; CI fails if it
 * doesn't meet its minimum. Combinations the spec forbids (gold text, blue
 * body text on surface-2) are deliberately absent.
 */
export const APPROVED_PAIRS: ContrastPair[] = [
  { foreground: "brand-navy", background: "surface-1", use: "text", note: "Default text" },
  { foreground: "brand-navy", background: "surface-2", use: "text", note: "Text on alternate sections" },
  { foreground: "brand-navy", background: "white", use: "text", note: "Text on white" },
  { foreground: "brand-blue", background: "surface-1", use: "text", note: "Links; body text ≥ 1rem only" },
  { foreground: "ink-charcoal", background: "surface-1", use: "text", note: "Secondary text" },
  { foreground: "white", background: "brand-navy", use: "text", note: "Primary button label, dark sections" },
  { foreground: "white", background: "brand-blue", use: "text", note: "Text on blue sections" },
  { foreground: "surface-1", background: "brand-navy", use: "text", note: "Headings on dark" },
  { foreground: "surface-2", background: "brand-navy", use: "text", note: "Body text on navy" },
  { foreground: "brand-navy", background: "accent-amber", use: "text", note: "Text on amber card" },
  { foreground: "white", background: "accent-rose", use: "large-text", note: "Card titles on rose only" },
  { foreground: "white", background: "accent-rose", use: "text", note: "Audience card summary on rose (design-system rose only, DECISIONS 2.12)" },
  { foreground: "ink-charcoal", background: "white", use: "text", note: "Secondary text on white (menus, forms)" },
  { foreground: "ink-charcoal", background: "surface-2", use: "text", note: "Secondary text on alternate sections" },
  { foreground: "surface-1", background: "brand-blue", use: "text", note: "Disclosures on blue sections" },
  { foreground: "white", background: "brand-navy", use: "ui", note: "Focus ring on navy sections" },
  { foreground: "white", background: "brand-blue", use: "ui", note: "Focus ring on blue sections" },
  { foreground: "brand-blue", background: "surface-1", use: "ui", note: "Focus ring" },
  { foreground: "brand-blue", background: "surface-2", use: "ui", note: "Focus ring on alternate sections" },
];

export const MINIMUM: Record<ContrastPair["use"], number> = {
  text: 4.5,
  "large-text": 3,
  ui: 3,
};

/** Reads `--color-<name>: #hex;` declarations from tokens.css. */
export function parseColorTokens(css: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  for (const match of css.matchAll(/--color-([a-z0-9-]+)\s*:\s*(#[0-9a-f]{3,6})\b/gi)) {
    tokens[match[1].toLowerCase()] = match[2].toLowerCase();
  }
  return tokens;
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`Not a hex color: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export interface PairResult extends ContrastPair {
  ratio: number;
  minimum: number;
  pass: boolean;
  error?: string;
}

export function checkPairs(tokens: Record<string, string>, pairs = APPROVED_PAIRS): PairResult[] {
  return pairs.map((pair) => {
    const minimum = MINIMUM[pair.use];
    const fg = tokens[pair.foreground];
    const bg = tokens[pair.background];
    if (!fg || !bg) {
      const missing = [!fg && pair.foreground, !bg && pair.background].filter(Boolean).join(", ");
      return { ...pair, ratio: 0, minimum, pass: false, error: `Missing token: ${missing}` };
    }
    const ratio = contrastRatio(fg, bg);
    return { ...pair, ratio, minimum, pass: ratio >= minimum };
  });
}
