import type { BlockContent } from "@storyblok/react";
import Section from "@/components/ui/Section";
import TabsClient from "@/components/ui/TabsClient";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { TabsContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function Tabs({ block, editable }: BlokProps<TabsContent>) {
  const items = (Array.isArray(block.tabs) ? block.tabs : []) as (BlockContent & { label?: string })[];
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {items.length === 0 ? (
        <EmptyState label="Add tabs" />
      ) : (
        <TabsClient labels={items.map((t, i) => t.label || `Tab ${i + 1}`)}>
          {items.map((item) => (
            <StoryblokBlock key={item._uid} block={item} />
          ))}
        </TabsClient>
      )}
    </Section>
  );
}
