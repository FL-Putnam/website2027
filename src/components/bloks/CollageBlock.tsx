import { COLLAGE_COLORS, COLLAGE_OPACITIES, COLLAGE_POSITIONS, COLLAGE_SIZES, pick } from "@schema/options";
import type { CollageBlockContent } from "@/lib/storyblok/types";
import type { BlokProps } from "./types";

/** A translucent color block in the hero's sketch collage (decorative). */
export default function CollageBlock({ block, editable }: BlokProps<CollageBlockContent>) {
  const classes = [
    "collage-block",
    `collage-block--${pick(COLLAGE_COLORS, block.color, "amber")}`,
    `collage-block--${pick(COLLAGE_SIZES, block.size, "medium")}`,
    `collage-block--at-${pick(COLLAGE_POSITIONS, block.position, "center")}`,
    `collage-block--opacity-${pick(COLLAGE_OPACITIES, block.opacity, "75")}`,
  ].join(" ");
  return <div className={classes} aria-hidden="true" {...editable} />;
}
