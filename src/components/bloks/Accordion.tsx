import type { BlockContent } from "@storyblok/react";
import Section from "@/components/ui/Section";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { AccordionContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function Accordion({ block, editable }: BlokProps<AccordionContent>) {
  const items = (Array.isArray(block.items) ? block.items : []) as BlockContent[];
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {items.length === 0 ? (
        <EmptyState label="Add questions" />
      ) : (
        <div className="accordion">
          {items.map((item) => (
            <StoryblokBlock key={item._uid} block={item} />
          ))}
        </div>
      )}
    </Section>
  );
}
