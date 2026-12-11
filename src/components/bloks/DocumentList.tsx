import type { BlockContent } from "@storyblok/react";
import Section from "@/components/ui/Section";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { DocumentListContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function DocumentList({ block, editable }: BlokProps<DocumentListContent>) {
  const documents = (Array.isArray(block.documents) ? block.documents : []) as BlockContent[];
  return (
    <Section block={block} editable={editable}>
      {block.heading && <h2 className="title-3">{block.heading}</h2>}
      {documents.length === 0 ? (
        <EmptyState label="Add documents" />
      ) : (
        <ul className="documents" role="list">
          {documents.map((doc) => (
            <li key={doc._uid}>
              <StoryblokBlock block={doc} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
