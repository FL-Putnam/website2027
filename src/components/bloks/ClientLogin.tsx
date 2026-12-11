import type { BlockContent } from "@storyblok/react";
import RichText from "@/components/ui/RichText";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import type { ClientLoginContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export default function ClientLogin({ block, editable }: BlokProps<ClientLoginContent>) {
  const platforms = (Array.isArray(block.platforms) ? block.platforms : []) as BlockContent[];
  return (
    <div className="page" {...editable}>
      <section className="section">
        <div className="container">
          <h1 className="title-2">{block.title || <EmptyState label="Add a page title" />}</h1>
          <RichText doc={block.intro} className="prose" />
          {block.notice ? (
            <p className="notice" role="note">
              {block.notice}
            </p>
          ) : (
            <EmptyState label="Add the leaving-the-site notice" />
          )}
          {platforms.length === 0 ? (
            <EmptyState label="Add platforms" />
          ) : (
            <ul className="card-grid card-grid--cols-3" role="list">
              {platforms.map((p) => (
                <li key={p._uid}>
                  <StoryblokBlock block={p} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
