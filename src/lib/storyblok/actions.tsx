"use server";

import { draftMode } from "next/headers";
import { StoryblokBlock } from "./registry";
import type { LivePreviewStory } from "@storyblok/react";
import type { SbStory } from "./types";

/**
 * Server Action that StoryblokPreview calls on every change in the Visual
 * Editor. It's a public endpoint, so it refuses to render outside Draft Mode.
 */
export async function renderStoryContent(story: LivePreviewStory<SbStory>) {
  const { isEnabled } = await draftMode();
  if (!isEnabled) {
    throw new Error("Live editing requires Draft Mode.");
  }
  return story.content ? <StoryblokBlock block={story.content} /> : null;
}
