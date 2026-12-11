/**
 * CI check: every approved token pair meets its WCAG 2.2 AA minimum.
 * Run with `npm run check:contrast`.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { checkPairs, parseColorTokens } from "./contrast.mts";

const tokensPath = fileURLToPath(new URL("../src/styles/tokens.css", import.meta.url));
const results = checkPairs(parseColorTokens(readFileSync(tokensPath, "utf8")));

for (const r of results) {
  const status = r.pass ? "pass" : "FAIL";
  const detail = r.error ?? `${r.ratio.toFixed(2)}:1 (needs ${r.minimum}:1)`;
  console.log(`${status}  ${r.foreground} on ${r.background}  ${detail}  ${r.note}`);
}

const failures = results.filter((r) => !r.pass);
if (failures.length) {
  console.error(`\n${failures.length} token pair(s) fail WCAG 2.2 AA contrast.`);
  process.exit(1);
}
console.log(`\nAll ${results.length} approved token pairs pass.`);
