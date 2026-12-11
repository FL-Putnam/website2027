/**
 * Applies the committed SQL migrations in ./drizzle to the Neon database.
 * Runs on Vercel before `next build` (the "vercel-build" script), so every
 * deployment, and each preview's database branch, has the current schema.
 * Already-applied migrations are skipped (Drizzle records them in the
 * database), so re-running is safe.
 *
 * Without a database URL (CI, local builds) it does nothing.
 */
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!url) {
  console.log("[migrate] No DATABASE_URL set: skipping database migrations.");
  process.exit(0);
}

const host = (() => {
  try {
    return new URL(url).host;
  } catch {
    return "(unparseable URL)";
  }
})();

console.log(`[migrate] Applying migrations from ./drizzle to ${host} ...`);
await migrate(drizzle(neon(url)), { migrationsFolder: "drizzle" });
console.log("[migrate] Database schema is up to date.");
