"use server";

import { draftMode } from "next/headers";
import type { LivePreviewStory } from "@storyblok/react";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { getLabels } from "./labels";
import { StoryblokBlock } from "./registry";
import type { SbStory, SiteSettingsContent } from "./types";

/**
 * Server Actions that StoryblokPreview calls on every change in the Visual
 * Editor. They're public endpoints, so they refuse to render outside Draft Mode.
 */
async function assertDraft() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) throw new Error("Live editing requires Draft Mode.");
}

export async function renderStoryContent(story: LivePreviewStory<SbStory>) {
  await assertDraft();
  return story.content ? <StoryblokBlock block={story.content} /> : null;
}

export async function renderSiteHeader(story: LivePreviewStory<SbStory>) {
  await assertDraft();
  const labels = await getLabels();
  return <SiteHeader content={(story.content ?? null) as Partial<SiteSettingsContent> | null} labels={labels} />;
}

export async function renderSiteFooter(story: LivePreviewStory<SbStory>) {
  await assertDraft();
  return <SiteFooter content={(story.content ?? null) as Partial<SiteSettingsContent> | null} />;
}
