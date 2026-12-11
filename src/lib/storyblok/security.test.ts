import { createHash, createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyEditorToken, verifySecret, verifyWebhookSignature } from "./security";

describe("verifyWebhookSignature", () => {
  const secret = "webhook-secret";
  const body = JSON.stringify({ action: "published", full_slug: "about" });
  const valid = createHmac("sha1", secret).update(body).digest("hex");

  it("accepts a correct signature", () => {
    expect(verifyWebhookSignature(body, valid, secret)).toBe(true);
  });

  it("rejects a missing, wrong or tampered signature", () => {
    expect(verifyWebhookSignature(body, null, secret)).toBe(false);
    expect(verifyWebhookSignature(body, "abc", secret)).toBe(false);
    expect(verifyWebhookSignature(`${body} `, valid, secret)).toBe(false);
    expect(verifyWebhookSignature(body, valid, "other-secret")).toBe(false);
  });
});

describe("verifyEditorToken", () => {
  const spaceId = "123456";
  const previewToken = "preview-token";
  const now = 1_800_000_000;

  function params(timestamp: number, overrides: Record<string, string> = {}) {
    const token = createHash("sha1")
      .update(`${spaceId}:${previewToken}:${timestamp}`)
      .digest("hex");
    return new URLSearchParams({
      "_storyblok_tk[space_id]": spaceId,
      "_storyblok_tk[timestamp]": String(timestamp),
      "_storyblok_tk[token]": token,
      ...overrides,
    });
  }

  it("accepts a fresh token from the right space", () => {
    expect(verifyEditorToken(params(now - 30), { spaceId, previewToken, nowSeconds: now })).toBe(true);
  });

  it("rejects expired, future, wrong-space and forged tokens", () => {
    const opts = { spaceId, previewToken, nowSeconds: now };
    expect(verifyEditorToken(params(now - 7200), opts)).toBe(false);
    expect(verifyEditorToken(params(now + 3600), opts)).toBe(false);
    expect(verifyEditorToken(params(now, { "_storyblok_tk[space_id]": "999" }), opts)).toBe(false);
    expect(verifyEditorToken(params(now, { "_storyblok_tk[token]": "0".repeat(40) }), opts)).toBe(false);
    expect(verifyEditorToken(new URLSearchParams(), opts)).toBe(false);
  });
});

describe("verifySecret", () => {
  it("requires both values to match", () => {
    expect(verifySecret("s3cret", "s3cret")).toBe(true);
    expect(verifySecret("nope", "s3cret")).toBe(false);
    expect(verifySecret(null, "s3cret")).toBe(false);
    expect(verifySecret("s3cret", undefined)).toBe(false);
  });
});
