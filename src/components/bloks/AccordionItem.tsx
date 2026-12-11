import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import type { AccordionItemContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import { inEditor, type BlokProps } from "./types";

/** Native <details>: keyboard-operable and works without JavaScript. Open in the editor. */
export default function AccordionItem({ block, editable }: BlokProps<AccordionItemContent>) {
  return (
    <details className="accordion__item" open={inEditor(editable)} {...editable}>
      <summary className="accordion__question">{block.question || <EmptyState label="Add a question" />}</summary>
      <div className="accordion__answer">
        {isRichTextEmpty(block.answer) ? <EmptyState label="Add an answer" /> : <RichText doc={block.answer} />}
      </div>
    </details>
  );
}
