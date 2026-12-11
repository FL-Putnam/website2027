import type { Metadata } from "next";
import { Cormorant_Garamond, Roboto } from "next/font/google";
import { Suspense } from "react";
import PreviewBanner from "@/components/PreviewBanner";
import SiteChrome from "@/components/site/SiteChrome";
import SkipLink from "@/components/site/SkipLink";
import { getSiteSettings } from "@/lib/storyblok/fetch";
import "./globals.css";

/*
 * Fonts are self-hosted by next/font (no layout shift, no request to Google
 * at runtime). The family is swapped in one place: --font-heading in
 * src/styles/tokens.css reads the variable set here.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cormorant",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-roboto",
  display: "swap",
});

/** Site name (title suffix) and default description come from Site settings. */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const content = (settings?.content ?? {}) as { site_name?: string; default_meta_description?: string };
  const siteName = content.site_name?.trim() || "F.L.Putnam";
  return {
    title: { default: siteName, template: `%s | ${siteName}` },
    description: content.default_meta_description || undefined,
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${roboto.variable}`}>
      <body>
        <Suspense fallback={null}>
          <SkipLink />
        </Suspense>
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>
        <Suspense fallback={<div className="site-header site-header--placeholder" />}>
          <SiteChrome part="header" />
        </Suspense>
        <main id="main">{children}</main>
        <Suspense fallback={null}>
          <SiteChrome part="footer" />
        </Suspense>
      </body>
    </html>
  );
}
