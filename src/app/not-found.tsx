import Link from "next/link";
import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import { getSiteSettings } from "@/lib/storyblok/fetch";
import type { SiteSettingsContent } from "@/lib/storyblok/types";

/** Page-not-found text comes from Site settings → Page not found. */
export default async function NotFound() {
  const settings = await getSiteSettings();
  const content = (settings?.content ?? {}) as Partial<SiteSettingsContent>;
  return (
    <section className="section">
      <div className="container prose">
        <h1 className="title-2">{content.not_found_heading || "Page not found"}</h1>
        {isRichTextEmpty(content.not_found_text) ? (
          <p>
            <Link href="/">{content.site_name || "Home"}</Link>
          </p>
        ) : (
          <RichText doc={content.not_found_text} />
        )}
      </div>
    </section>
  );
}
