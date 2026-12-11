import type { Metadata } from "next";
import { Cormorant_Garamond, Roboto } from "next/font/google";
import { Suspense } from "react";
import PreviewBanner from "@/components/PreviewBanner";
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

// Phase 2 moves site name and default SEO into the Site settings story.
export const metadata: Metadata = {
  title: { default: "F.L.Putnam", template: "%s | F.L.Putnam" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${roboto.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
