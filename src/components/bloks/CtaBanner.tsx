import type { BlockContent } from "@storyblok/react";
import Section from "@/components/ui/Section";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { CtaBannerContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function CtaBanner({ block, editable }: BlokProps<CtaBannerContent>) {
  const buttons = (Array.isArray(block.buttons) ? block.buttons : []) as BlockContent[];
  return (
    <Section block={{ background: "navy", ...block }} editable={editable} className="cta-banner">
      <h2 className="title-3">{block.heading || <EmptyState label="Add a heading" />}</h2>
      {block.text && <p className="intro">{block.text}</p>}
      {buttons.length > 0 && (
        <div className="button-row">
          {buttons.map((b) => (
            <StoryblokBlock key={b._uid} block={b} />
          ))}
        </div>
      )}
    </Section>
  );
}
