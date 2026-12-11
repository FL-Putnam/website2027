import type { Story } from "@storyblok/react";

/**
 * Story shape used by the app: the SDK's own Story type, so fetched stories
 * pass straight into StoryblokPreview. Phase 2 narrows `content` with types
 * generated from the schema committed in the repo.
 */
export type SbStory = Story;
