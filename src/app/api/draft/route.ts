import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { env } from "@/lib/env";
import { safePreviewPath } from "@/lib/storyblok/paths";
import { verifyEditorToken, verifySecret } from "@/lib/storyblok/security";

/**
 * Enables Draft Mode and redirects to the page being previewed.
 *
 * Set the Storyblok Visual Editor's preview URL to
 *   https://<host>/api/draft?slug=
 * Storyblok appends the story's full_slug and signed `_storyblok_tk[...]`
 * parameters, which are verified against the preview token. For a manual
 * preview link outside the editor, pass `secret=<STORYBLOK_PREVIEW_SECRET>`.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const fromEditor =
    env.storyblokSpaceId && env.storyblokPreviewToken
      ? verifyEditorToken(params, {
          spaceId: env.storyblokSpaceId,
          previewToken: env.storyblokPreviewToken,
        })
      : false;
  const withSecret = verifySecret(params.get("secret"), env.previewSecret);

  if (!fromEditor && !withSecret) {
    return new Response("Invalid or expired preview link.", { status: 401 });
  }

  const path = safePreviewPath(params.get("slug") ?? "");
  if (!path) {
    return new Response("Invalid slug.", { status: 400 });
  }

  const draft = await draftMode();
  draft.enable();

  // The Visual Editor shows the site in a cross-site iframe. Next.js sets the
  // bypass cookie with SameSite=Lax in development, which the iframe never
  // sends back, so re-set it as SameSite=None; Secure; Partitioned (CHIPS,
  // for browsers that block third-party cookies). Requires HTTPS, which the
  // dev server provides via `next dev --experimental-https`.
  const jar = await cookies();
  const bypass = jar.get("__prerender_bypass");
  if (bypass) {
    jar.set({
      name: bypass.name,
      value: bypass.value,
      httpOnly: true,
      path: "/",
      secure: true,
      sameSite: "none",
      partitioned: true,
    });
  }

  // Keep the Visual Editor's own query parameters (the Storyblok Bridge needs
  // them); drop ours.
  const forward = new URLSearchParams();
  for (const [key, value] of params) {
    if (key.startsWith("_storyblok")) forward.append(key, value);
  }
  const query = forward.toString();
  redirect(query ? `${path}?${query}` : path);
}
