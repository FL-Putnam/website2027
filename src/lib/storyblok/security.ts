import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Verification helpers for the two ways Storyblok talks to the site.
 * Pure functions (inputs in, boolean out): unit-tested in security.test.ts.
 */

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

/**
 * Storyblok signs webhook bodies with HMAC-SHA1 of the raw body using the
 * webhook secret, sent in the `webhook-signature` header (hex).
 */
export function verifyWebhookSignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature) return false;
  const expected = createHmac("sha1", secret).update(rawBody).digest("hex");
  return safeEqual(expected, signature.trim().toLowerCase());
}

/** Maximum age of a Visual Editor preview link. */
export const EDITOR_TOKEN_MAX_AGE_SECONDS = 60 * 60;

/**
 * The Visual Editor loads the preview URL with `_storyblok_tk[space_id]`,
 * `_storyblok_tk[timestamp]` and `_storyblok_tk[token]`, where token is
 * sha1("<space_id>:<preview token>:<timestamp>"). Validating it proves the
 * request came from someone inside this Storyblok space.
 */
export function verifyEditorToken(
  params: URLSearchParams,
  options: { spaceId: string; previewToken: string; nowSeconds?: number },
): boolean {
  const spaceId = params.get("_storyblok_tk[space_id]");
  const timestamp = params.get("_storyblok_tk[timestamp]");
  const token = params.get("_storyblok_tk[token]");
  if (!spaceId || !timestamp || !token) return false;
  if (spaceId !== options.spaceId) return false;

  const ts = Number(timestamp);
  const now = options.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (!Number.isFinite(ts) || ts > now + 60 || now - ts > EDITOR_TOKEN_MAX_AGE_SECONDS) {
    return false;
  }

  const expected = createHash("sha1")
    .update(`${spaceId}:${options.previewToken}:${timestamp}`)
    .digest("hex");
  return safeEqual(expected, token);
}

/** Constant-time comparison for the manual preview secret. */
export function verifySecret(given: string | null, expected: string | undefined): boolean {
  if (!given || !expected) return false;
  return safeEqual(given, expected);
}
