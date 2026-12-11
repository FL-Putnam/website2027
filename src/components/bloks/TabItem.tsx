import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import type { TabItemContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/** One tab's content; its label is shown by the parent Tabs blok. */
export default function TabItem({ block, editable }: BlokProps<TabItemContent>) {
  return (
    <div {...editable}>
      {isRichTextEmpty(block.content) ? <EmptyState label="Add tab content" /> : <RichText doc={block.content} />}
    </div>
  );
}
