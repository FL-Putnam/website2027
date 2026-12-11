import { draftMode } from "next/headers";
import { StoryblokPreview } from "@storyblok/react/rsc";
import { renderSiteFooter, renderSiteHeader } from "@/lib/storyblok/actions";
import { getSiteSettings } from "@/lib/storyblok/fetch";
import { getLabels } from "@/lib/storyblok/labels";
import type { SiteSettingsContent } from "@/lib/storyblok/types";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

/**
 * Header or footer from the Site settings story. In Draft Mode it's wrapped in
 * its own live preview, so editing Site settings in the Visual Editor updates
 * the header and footer as you type, on any page.
 */
export default async function SiteChrome({ part }: { part: "header" | "footer" }) {
  const [settings, labels, { isEnabled: draft }] = await Promise.all([getSiteSettings(), getLabels(), draftMode()]);
  const content = (settings?.content ?? null) as Partial<SiteSettingsContent> | null;

  if (draft && settings) {
    return (
      <StoryblokPreview
        story={settings}
        renderContent={part === "header" ? renderSiteHeader : renderSiteFooter}
      />
    );
  }
  return part === "header" ? <SiteHeader content={content} labels={labels} /> : <SiteFooter content={content} />;
}
