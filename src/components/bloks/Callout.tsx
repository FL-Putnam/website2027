import { CALLOUT_TONES, pick } from "@schema/options";
import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import type { CalloutContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function Callout({ block, editable }: BlokProps<CalloutContent>) {
  const tone = pick(CALLOUT_TONES, block.tone, "note");
  return (
    <aside className={`callout callout--${tone}`} {...editable}>
      {block.heading && <p className="callout__heading title-6">{block.heading}</p>}
      {isRichTextEmpty(block.text) ? <EmptyState label="Add text" /> : <RichText doc={block.text} />}
    </aside>
  );
}
