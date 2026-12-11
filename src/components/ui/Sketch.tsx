import {
  pick,
  SKETCH_OPACITIES,
  SKETCH_POSITIONS,
  SKETCH_SCALES,
  SKETCHES,
} from "@schema/options";

/**
 * A brand background sketch: decorative only (aria-hidden). The artwork is a
 * CSS mask over a color token, so line color follows the surface. The
 * images are in public/sketches (see components.css); a sketch without artwork
 * (Circle, not supplied yet) is laid out but draws nothing.
 */
export default function Sketch({
  name,
  position,
  scale,
  opacity,
  flip,
  className,
}: {
  name?: string | null;
  position?: string | null;
  scale?: string | null;
  opacity?: string | null;
  flip?: boolean | null;
  className?: string;
}) {
  if (!name || !SKETCHES.some((s) => s.value === name)) return null;
  const classes = [
    "sketch",
    `sketch--${name}`,
    `sketch--pos-${pick(SKETCH_POSITIONS, position, "right")}`,
    `sketch--scale-${pick(SKETCH_SCALES, scale, "medium")}`,
    `sketch--opacity-${pick(SKETCH_OPACITIES, opacity, "16")}`,
    flip ? "sketch--flip" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return <div className={classes} aria-hidden="true" />;
}
