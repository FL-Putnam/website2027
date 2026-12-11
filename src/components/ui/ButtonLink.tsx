import { BUTTON_STYLES, pick } from "@schema/options";
import type { ButtonContent } from "@/lib/storyblok/types";
import type { StoryblokEditableProps } from "@storyblok/react";
import EmptyState from "@/components/bloks/EmptyState";
import SbLink from "./SbLink";

/** A CMS button (label, link, style). Used by the `button` blok and inside other bloks. */
export default function ButtonLink({
  block,
  editable,
}: {
  block: Partial<ButtonContent>;
  editable?: StoryblokEditableProps;
}) {
  const style = pick(BUTTON_STYLES, block.style, "primary");
  if (!block.label) {
    return (
      <span {...editable}>
        <EmptyState label="Add a button label" />
      </span>
    );
  }
  return (
    <SbLink link={block.link} className={`button button--${style}`} {...editable}>
      {block.label}
    </SbLink>
  );
}
