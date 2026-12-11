import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { env } from "@/lib/env";
import { verifyWebhookSignature } from "@/lib/storyblok/security";
import { tagsForWebhook, type StoryblokWebhookPayload } from "@/lib/storyblok/tags";

/**
 * Storyblok webhook target (Settings → Webhooks): story published, unpublished,
 * deleted and moved events. Revalidates the cache tags of the affected story
 * plus list reads, so changes are live on the next request without a rebuild.
 */
export async function POST(request: NextRequest) {
  if (!env.webhookSecret) {
    return Response.json({ error: "STORYBLOK_WEBHOOK_SECRET is not set." }, { status: 500 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("webhook-signature");
  if (!verifyWebhookSignature(rawBody, signature, env.webhookSecret)) {
    return Response.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload: StoryblokWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as StoryblokWebhookPayload;
  } catch {
    return Response.json({ error: "Body is not JSON." }, { status: 400 });
  }

  const tags = tagsForWebhook(payload);
  // expire: 0 → the next visitor gets fresh content rather than a stale copy.
  for (const tag of tags) revalidateTag(tag, { expire: 0 });

  return Response.json({ revalidated: true, tags, now: Date.now() });
}
