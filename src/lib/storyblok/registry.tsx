import { defineStoryblokBlocks } from "@storyblok/react";
import Accordion from "@/components/bloks/Accordion";
import AccordionItem from "@/components/bloks/AccordionItem";
import Article from "@/components/bloks/Article";
import AudienceCard from "@/components/bloks/AudienceCard";
import AudienceCardRow from "@/components/bloks/AudienceCardRow";
import AudiencePage from "@/components/bloks/AudiencePage";
import Button from "@/components/bloks/Button";
import Callout from "@/components/bloks/Callout";
import Card from "@/components/bloks/Card";
import CardGrid from "@/components/bloks/CardGrid";
import ChartImage from "@/components/bloks/ChartImage";
import ClientLogin from "@/components/bloks/ClientLogin";
import CollageBlock from "@/components/bloks/CollageBlock";
import ContactForm from "@/components/bloks/ContactForm";
import CtaBanner from "@/components/bloks/CtaBanner";
import DocumentItem from "@/components/bloks/DocumentItem";
import DocumentList from "@/components/bloks/DocumentList";
import EventsFeed from "@/components/bloks/EventsFeed";
import Feature from "@/components/bloks/Feature";
import Grid from "@/components/bloks/Grid";
import Hero from "@/components/bloks/Hero";
import ImageGallery from "@/components/bloks/ImageGallery";
import InlineImage from "@/components/bloks/InlineImage";
import InsightsFeed from "@/components/bloks/InsightsFeed";
import MediaEvent from "@/components/bloks/MediaEvent";
import Page from "@/components/bloks/Page";
import PlatformCard from "@/components/bloks/PlatformCard";
import Quote from "@/components/bloks/Quote";
import RichTextSection from "@/components/bloks/RichTextSection";
import SiteSettings from "@/components/bloks/SiteSettings";
import Spacer from "@/components/bloks/Spacer";
import StatItem from "@/components/bloks/StatItem";
import StatsRow from "@/components/bloks/StatsRow";
import TabItem from "@/components/bloks/TabItem";
import Tabs from "@/components/bloks/Tabs";
import TeamGrid from "@/components/bloks/TeamGrid";
import TeamMember from "@/components/bloks/TeamMember";
import Teaser from "@/components/bloks/Teaser";
import TextImage from "@/components/bloks/TextImage";
import type { BlokExtraProps } from "@/components/bloks/types";
import UnknownBlok from "@/components/bloks/UnknownBlok";
import VideoEmbed from "@/components/bloks/VideoEmbed";

/**
 * The single component map: every Storyblok blok (technical name, left) maps to
 * exactly one React component (right). Add new bloks here and nowhere else;
 * registry.test.ts checks every block in the schema (storyblok/) is listed.
 *
 * Site settings parts (nav_item, nav_link, footer_column, footer_strip_item,
 * social_link) aren't here: the header and footer render them directly.
 */
export const BLOK_COMPONENTS = {
  // Content types
  page: Page,
  audience_page: AudiencePage,
  hero: Hero,
  article: Article,
  media_event: MediaEvent,
  team_member: TeamMember,
  client_login: ClientLogin,
  site_settings: SiteSettings,
  // Page sections
  rich_text: RichTextSection,
  text_image: TextImage,
  card_grid: CardGrid,
  audience_card_row: AudienceCardRow,
  cta_banner: CtaBanner,
  stats_row: StatsRow,
  quote: Quote,
  accordion: Accordion,
  tabs: Tabs,
  video_embed: VideoEmbed,
  image_gallery: ImageGallery,
  insights_feed: InsightsFeed,
  events_feed: EventsFeed,
  team_grid: TeamGrid,
  document_list: DocumentList,
  contact_form: ContactForm,
  spacer: Spacer,
  // Parts
  button: Button,
  card: Card,
  audience_card: AudienceCard,
  stat_item: StatItem,
  accordion_item: AccordionItem,
  tab_item: TabItem,
  document_item: DocumentItem,
  collage_block: CollageBlock,
  platform_card: PlatformCard,
  // Article inline blocks
  inline_image: InlineImage,
  chart_image: ChartImage,
  callout: Callout,
  // Storyblok starter bloks: kept until the demo Home story is rebuilt with the
  // content model (DECISIONS 2.10), then removed.
  teaser: Teaser,
  grid: Grid,
  feature: Feature,
};

/** Bloks rendered by the header and footer instead of the component map. */
export const SITE_CHROME_BLOKS = ["nav_item", "nav_link", "footer_column", "footer_strip_item", "social_link"];

export const { StoryblokBlock } = defineStoryblokBlocks<BlokExtraProps>(() => ({
  components: BLOK_COMPONENTS,
  fallback: UnknownBlok,
}));
