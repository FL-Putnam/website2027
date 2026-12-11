import "server-only";

import type { ContentApiClientConfig } from "@storyblok/api-client";

type Region = NonNullable<ContentApiClientConfig["region"]>;

/**
 * Server-only environment access. Nothing here may be imported by a Client
 * Component: the `server-only` import above makes that a build error.
 */

const REGIONS: readonly Region[] = ["eu", "us", "ap", "ca", "cn"];

function optional(name: string): string | undefined {
  const value = process.env[name];
  return value && value.trim() !== "" ? value.trim() : undefined;
}

export const env = {
  /** Public (published-only) Content Delivery API token. */
  storyblokPublicToken: optional("STORYBLOK_PUBLIC_TOKEN"),
  /** Preview token: reads drafts. Used only while Draft Mode is on. */
  storyblokPreviewToken: optional("STORYBLOK_PREVIEW_TOKEN"),
  storyblokSpaceId: optional("STORYBLOK_SPACE_ID"),
  storyblokRegion: ((): Region => {
    const value = optional("STORYBLOK_REGION") as Region | undefined;
    return value && REGIONS.includes(value) ? value : "eu";
  })(),
  /** Shared secret for manual preview links (`/api/draft?secret=...`). */
  previewSecret: optional("STORYBLOK_PREVIEW_SECRET"),
  /** Secret Storyblok signs webhook bodies with. */
  webhookSecret: optional("STORYBLOK_WEBHOOK_SECRET"),
  databaseUrl: optional("DATABASE_URL"),
  /**
   * Tests only: points the Content Delivery API client at a mock server
   * (scripts/mock-storyblok.mjs). Never set on Vercel.
   */
  storyblokApiBaseUrl: optional("STORYBLOK_API_BASE_URL"),
} as const;

export function isStoryblokConfigured(): boolean {
  return Boolean(env.storyblokPublicToken || env.storyblokPreviewToken);
}
