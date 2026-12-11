import type { StoryblokBlockComponentProps, StoryblokEditableProps } from "@storyblok/react";

/** Props passed to every blok besides `block` and `editable` (see registry.tsx). */
export type BlokExtraProps = {
  /** On an audience page: its audience term, the default for feed filters. */
  pageAudience?: string;
};

/**
 * Props of a blok component. Fields are Partial: in the Visual Editor a
 * required field can still be blank, and the blok must show an empty state
 * rather than crash.
 */
export type BlokProps<T> = StoryblokBlockComponentProps<Partial<T>, BlokExtraProps>;

/** Whether the blok is rendered in the Visual Editor (draft content carries editable attributes). */
export function inEditor(editable: StoryblokEditableProps | undefined): boolean {
  return Boolean(editable && Object.keys(editable).length > 0);
}
