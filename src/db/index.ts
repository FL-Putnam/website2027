import "server-only";

import { drizzle } from "drizzle-orm/neon-http";
import { env } from "@/lib/env";
import * as schema from "./schema";

/**
 * Neon over HTTP: suits serverless functions (no connection pool to manage).
 * Throws on first use, not at import, so pages that don't touch the database
 * still build and run without DATABASE_URL.
 */
let instance: ReturnType<typeof drizzle<typeof schema>> | undefined;

export function getDb() {
  if (!env.databaseUrl) {
    throw new Error("DATABASE_URL is not set. See .env.example.");
  }
  instance ??= drizzle(env.databaseUrl, { schema });
  return instance;
}

export { schema };
