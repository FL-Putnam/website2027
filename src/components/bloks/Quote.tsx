import Section from "@/components/ui/Section";
import type { QuoteContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import { inEditor, type BlokProps } from "./types";

/** Quote or testimonial. A testimonial without its disclosure isn't shown on the live site. */
export default function Quote({ block, editable }: BlokProps<QuoteContent>) {
  const missingDisclosure = Boolean(block.is_testimonial && !block.disclosure?.trim());
  if (missingDisclosure && !inEditor(editable)) return null;
  return (
    <Section block={block} editable={editable}>
      <figure className="quote">
        <blockquote className="quote__text title-4">
          {block.quote ? <p>{block.quote}</p> : <EmptyState label="Add the quote" />}
        </blockquote>
        {(block.attribution || block.role) && (
          <figcaption className="quote__by">
            {block.attribution}
            {block.attribution && block.role && ", "}
            {block.role}
          </figcaption>
        )}
        {block.disclosure && <p className="disclosure">{block.disclosure}</p>}
        {missingDisclosure && (
          <EmptyState label="Testimonials need a disclosure. This quote is hidden on the live site until one is added." />
        )}
      </figure>
    </Section>
  );
}
