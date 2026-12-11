import { draftMode } from "next/headers";

/** Shown only in Draft Mode, so editors know they're seeing unpublished content. */
export default async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  return (
    <aside className="preview-banner" role="status">
      <span>Preview: you are seeing draft content.</span>
      <form action="/api/draft/disable" method="post">
        <button type="submit">Exit preview</button>
      </form>
    </aside>
  );
}
