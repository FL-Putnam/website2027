import { defineStoryblokBlocks } from "@storyblok/react";
import Feature from "@/components/bloks/Feature";
import Grid from "@/components/bloks/Grid";
import Page from "@/components/bloks/Page";
import Teaser from "@/components/bloks/Teaser";
import UnknownBlok from "@/components/bloks/UnknownBlok";

/**
 * The single component map: every Storyblok blok (technical name, left) maps to
 * exactly one React component (right). Add new bloks here and nowhere else.
 *
 * Phase 1 registers the four bloks a new Storyblok space starts with, so the
 * demo "Home" story renders end to end. Phase 2 replaces them with the content
 * model from docs/BUILD-SPEC.md.
 */
export const { StoryblokBlock } = defineStoryblokBlocks(() => ({
  components: {
    page: Page,
    teaser: Teaser,
    grid: Grid,
    feature: Feature,
  },
  fallback: UnknownBlok,
}));
