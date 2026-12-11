import type { Story } from "@storyblok/react";
import type { Block, BlockContent } from "@storyblok/schema";
import type * as ContentTypes from "@schema/blocks/content-types";
import type * as Inline from "@schema/blocks/inline";
import type * as Parts from "@schema/blocks/parts";
import type * as Sections from "@schema/blocks/sections";

/**
 * Story shape used by the app: the SDK's own Story type, so fetched stories
 * pass straight into StoryblokPreview.
 */
export type SbStory = Story;

/**
 * Content of each block, derived from the schema in storyblok/ (one source of
 * truth: a field added there is typed here). Reference fields hold a story
 * once resolved; read them with referencedStory()/referencedStories().
 */
type C<T extends Block> = BlockContent<T>;

export type HeroContent = C<typeof ContentTypes.hero>;
export type PageContent = C<typeof ContentTypes.page>;
export type AudiencePageContent = C<typeof ContentTypes.audiencePage>;
export type ArticleContent = C<typeof ContentTypes.article>;
export type MediaEventContent = C<typeof ContentTypes.mediaEvent>;
export type TeamMemberContent = C<typeof ContentTypes.teamMember>;
export type ClientLoginContent = C<typeof ContentTypes.clientLogin>;
export type SiteSettingsContent = C<typeof ContentTypes.siteSettings>;

export type RichTextContent = C<typeof Sections.richTextSection>;
export type TextImageContent = C<typeof Sections.textImage>;
export type CardGridContent = C<typeof Sections.cardGrid>;
export type AudienceCardRowContent = C<typeof Sections.audienceCardRow>;
export type CtaBannerContent = C<typeof Sections.ctaBanner>;
export type StatsRowContent = C<typeof Sections.statsRow>;
export type QuoteContent = C<typeof Sections.quote>;
export type AccordionContent = C<typeof Sections.accordion>;
export type TabsContent = C<typeof Sections.tabs>;
export type VideoEmbedContent = C<typeof Sections.videoEmbed>;
export type ImageGalleryContent = C<typeof Sections.imageGallery>;
export type InsightsFeedContent = C<typeof Sections.insightsFeed>;
export type EventsFeedContent = C<typeof Sections.eventsFeed>;
export type TeamGridContent = C<typeof Sections.teamGrid>;
export type DocumentListContent = C<typeof Sections.documentList>;
export type ContactFormContent = C<typeof Sections.contactForm>;
export type SpacerContent = C<typeof Sections.spacer>;

export type ButtonContent = C<typeof Parts.button>;
export type CardContent = C<typeof Parts.card>;
export type AudienceCardContent = C<typeof Parts.audienceCard>;
export type StatItemContent = C<typeof Parts.statItem>;
export type AccordionItemContent = C<typeof Parts.accordionItem>;
export type TabItemContent = C<typeof Parts.tabItem>;
export type DocumentItemContent = C<typeof Parts.documentItem>;
export type CollageBlockContent = C<typeof Parts.collageBlock>;
export type PlatformCardContent = C<typeof Parts.platformCard>;
export type NavLinkContent = C<typeof Parts.navLink>;
export type NavItemContent = C<typeof Parts.navItem>;
export type FooterColumnContent = C<typeof Parts.footerColumn>;
export type FooterStripItemContent = C<typeof Parts.footerStripItem>;
export type SocialLinkContent = C<typeof Parts.socialLink>;

export type InlineImageContent = C<typeof Inline.inlineImage>;
export type ChartImageContent = C<typeof Inline.chartImage>;
export type CalloutContent = C<typeof Inline.callout>;
