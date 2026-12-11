import Image from "next/image";
import Link from "next/link";
import { storyblokEditable, type BlockContent } from "@storyblok/react";
import EmptyState from "@/components/bloks/EmptyState";
import SbImage from "@/components/ui/SbImage";
import { hasAsset } from "@/lib/storyblok/assets";
import type { Labels } from "@/lib/storyblok/labels";
import { resolveLink, type MultilinkValue } from "@/lib/storyblok/links";
import type { NavItemContent, SiteSettingsContent } from "@/lib/storyblok/types";
import NavMenu, { type NavItemData, type NavLinkData } from "./NavMenu";

type LinkLike = BlockContent & { label?: string; link?: unknown; description?: string | null };

function toLink(block: LinkLike): NavLinkData {
  const link = resolveLink(block.link as MultilinkValue);
  return {
    label: block.label || "",
    href: link?.href ?? null,
    newTab: link?.newTab ?? false,
    description: block.description ?? null,
    editable: storyblokEditable(block) as Record<string, string>,
  };
}

/** The site header, from Site settings → Header (BUILD-SPEC: Client homepage draft, Header). */
export default function SiteHeader({
  content,
  labels,
}: {
  content: Partial<SiteSettingsContent> | null;
  labels: Labels;
}) {
  const siteName = content?.site_name || "F.L.Putnam";
  const nav = (Array.isArray(content?.header_nav) ? content.header_nav : []) as (Partial<NavItemContent> &
    BlockContent)[];
  const items: NavItemData[] = nav
    .filter((item) => item.label)
    .map((item) => ({
      ...toLink(item as LinkLike),
      children: ((Array.isArray(item.children) ? item.children : []) as LinkLike[])
        .filter((c) => c.label)
        .map(toLink),
    }));
  const loginLink = resolveLink(content?.login_link as MultilinkValue);
  const login: NavLinkData | null =
    content?.login_label && loginLink
      ? { label: content.login_label, href: loginLink.href, newTab: loginLink.newTab }
      : null;

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo">
          {hasAsset(content?.logo) ? (
            <SbImage asset={{ ...content.logo, alt: siteName }} sizes="200px" priority />
          ) : (
            // Official logo from the repo (docs/reference/logos) until one is set in Site settings.
            <Image src="/brand/flp-logo.svg" alt={siteName} width={243} height={36} unoptimized priority />
          )}
        </Link>
        {content ? (
          <NavMenu
            items={items}
            login={login}
            labels={{ menu: labels.label_menu, close: labels.label_close }}
            navLabel={siteName}
          />
        ) : (
          <EmptyState label="Create the Site settings story (slug settings/site) to set up the menu." />
        )}
      </div>
    </header>
  );
}
