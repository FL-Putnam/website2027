import type { BlockContent } from "@storyblok/react";
import { storyblokEditable } from "@storyblok/react";
import { SOCIAL_PLATFORMS } from "@schema/options";
import RichText from "@/components/ui/RichText";
import SbLink from "@/components/ui/SbLink";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type {
  FooterColumnContent,
  FooterStripItemContent,
  NavLinkContent,
  SiteSettingsContent,
  SocialLinkContent,
} from "@/lib/storyblok/types";

type Blok<T> = Partial<T> & BlockContent;
const list = <T,>(value: unknown) => (Array.isArray(value) ? (value as Blok<T>[]) : []);

/** The site footer, from Site settings → Footer and Disclosures. */
export default function SiteFooter({ content }: { content: Partial<SiteSettingsContent> | null }) {
  if (!content) return null;
  const strip = list<FooterStripItemContent>(content.footer_strip);
  const columns = list<FooterColumnContent>(content.footer_columns);
  const social = list<SocialLinkContent>(content.social_links);
  const legal = list<NavLinkContent>(content.legal_links);
  const documents = list<BlockContent>(content.regulatory_documents);

  return (
    <footer className="site-footer">
      {strip.length > 0 && (
        <div className="container footer-strip">
          <ul className="footer-strip__list" role="list">
            {strip.map((item) => (
              <li key={item._uid} {...storyblokEditable(item)}>
                <SbLink link={item.link}>{item.text}</SbLink>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="container site-footer__main">
        {columns.map((column) => (
          <nav key={column._uid} className="site-footer__column" aria-label={column.heading || undefined} {...storyblokEditable(column)}>
            {column.heading && <h2 className="title-6">{column.heading}</h2>}
            <ul role="list">
              {list<NavLinkContent>(column.links).map((link) => (
                <li key={link._uid} {...storyblokEditable(link)}>
                  <SbLink link={link.link}>{link.label}</SbLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="site-footer__contact">
          <RichText doc={content.footer_text} />
          {social.length > 0 && (
            <ul className="site-footer__social" role="list">
              {social.map((item) => (
                <li key={item._uid} {...storyblokEditable(item)}>
                  <SbLink link={item.url}>{SOCIAL_PLATFORMS.find((p) => p.value === item.platform)?.name ?? item.platform}</SbLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="container site-footer__legal">
        {documents.length > 0 && (
          <ul className="site-footer__documents" role="list">
            {documents.map((doc) => (
              <li key={doc._uid}>
                <StoryblokBlock block={doc} />
              </li>
            ))}
          </ul>
        )}
        {legal.length > 0 && (
          <ul className="site-footer__legal-links" role="list">
            {legal.map((link) => (
              <li key={link._uid} {...storyblokEditable(link)}>
                <SbLink link={link.link}>{link.label}</SbLink>
              </li>
            ))}
          </ul>
        )}
        <RichText doc={content.global_disclosure} className="disclosure" />
      </div>
    </footer>
  );
}
