import "server-only";

import { createApiClient } from "@storyblok/api-client";
import { env } from "@/lib/env";

/**
 * Content Delivery API clients. Server-only: both tokens stay on the server.
 *
 * Caching is done by Next.js (`'use cache'` + cache tags, see fetch.ts), so the
 * client's own in-memory cache is turned off (network-only strategy) and the
 * `cv` parameter is not managed by the client. Otherwise a webhook revalidation
 * could re-read a stale copy from the client's cache.
 */
function makeClient(accessToken: string) {
  return createApiClient({
    accessToken,
    region: env.storyblokRegion,
    ...(env.storyblokApiBaseUrl ? { baseUrl: env.storyblokApiBaseUrl } : {}),
    inlineRelations: true,
    cache: {
      strategy: ({ loadNetwork }) => loadNetwork(),
      cv: "manual",
      flush: "manual",
    },
  });
}

type Client = ReturnType<typeof makeClient>;

let publishedClient: Client | undefined;
let draftClient: Client | undefined;

/** Reads published content. Null when no token is configured. */
export function getPublishedClient(): Client | null {
  const token = env.storyblokPublicToken ?? env.storyblokPreviewToken;
  if (!token) return null;
  publishedClient ??= makeClient(token);
  return publishedClient;
}

/** Reads draft content. Only call while Draft Mode is on. */
export function getDraftClient(): Client | null {
  if (!env.storyblokPreviewToken) return null;
  draftClient ??= makeClient(env.storyblokPreviewToken);
  return draftClient;
}
