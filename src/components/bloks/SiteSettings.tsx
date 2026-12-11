import type { SiteSettingsContent } from "@/lib/storyblok/types";
import type { BlokProps } from "./types";

/**
 * Shown only when the Site settings story is opened in the Visual Editor (it
 * is never a page on the live site). The header and footer around it are the
 * real ones and update live as the settings are edited.
 */
export default function SiteSettings({ editable }: BlokProps<SiteSettingsContent>) {
  return (
    <section className="section" {...editable}>
      <div className="container prose">
        <p className="overline">Site settings</p>
        <h1 className="title-3">Header, footer and site-wide settings</h1>
        <p>
          The header above and the footer below show these settings and update as you edit them. Use the tabs on
          the right for the menu, footer, disclosures, default SEO and the page-not-found text. Changes appear on
          every page once you publish.
        </p>
      </div>
    </section>
  );
}
