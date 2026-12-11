import type { StoryblokBlockComponentProps } from "@storyblok/react";

/**
 * Rendered for a blok that has no React component yet. Visible only in Draft
 * Mode previews (the editor sets data attributes via `editable`); on the live
 * site it renders nothing rather than exposing developer text to visitors.
 */
export default function UnknownBlok({ block, editable }: StoryblokBlockComponentProps) {
  if (!editable || Object.keys(editable).length === 0) return null;
  return (
    <div className="container" {...editable}>
      <p className="empty-state" role="note">
        The block “{block.component}” isn’t available on the website yet.
      </p>
    </div>
  );
}
