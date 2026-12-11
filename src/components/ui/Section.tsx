import type { StoryblokEditableProps } from "@storyblok/react";
import { BACKGROUNDS, pick, SPACING } from "@schema/options";

/**
 * Outer wrapper for every page section: applies the editor's background and
 * spacing choices (fixed token lists) and the Visual Editor attributes.
 */
export default function Section({
  block,
  editable,
  className,
  children,
  as: Tag = "section",
  labelledBy,
}: {
  block: { background?: string | null; spacing?: string | null };
  editable?: StoryblokEditableProps;
  className?: string;
  children: React.ReactNode;
  as?: "section" | "div" | "aside";
  labelledBy?: string;
}) {
  const background = pick(BACKGROUNDS, block.background, "surface-1");
  const spacing = pick(SPACING, block.spacing, "default");
  const classes = ["section", `bg-${background}`, `space-${spacing}`, className].filter(Boolean).join(" ");
  return (
    <Tag className={classes} aria-labelledby={labelledBy} {...editable}>
      <div className="container">{children}</div>
    </Tag>
  );
}
