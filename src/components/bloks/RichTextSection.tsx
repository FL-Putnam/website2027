import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import Section from "@/components/ui/Section";
import type { RichTextContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function RichTextSection({ block, editable }: BlokProps<RichTextContent>) {
  return (
    <Section block={block} editable={editable}>
      {isRichTextEmpty(block.text) ? (
        <EmptyState label="Add some text" />
      ) : (
        <RichText doc={block.text} className="prose" />
      )}
    </Section>
  );
}
