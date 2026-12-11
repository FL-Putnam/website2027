import { pick, SPACER_SIZES } from "@schema/options";
import type { SpacerContent } from "@/lib/storyblok/types";
import type { BlokProps } from "./types";

export default function Spacer({ block, editable }: BlokProps<SpacerContent>) {
  const size = pick(SPACER_SIZES, block.size, "medium");
  return (
    <div className={`spacer spacer--${size}`} {...editable}>
      {block.divider && (
        <div className="container">
          <hr className="divider" />
        </div>
      )}
    </div>
  );
}
