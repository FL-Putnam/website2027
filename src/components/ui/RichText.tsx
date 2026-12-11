import { StoryblokRichText, type StoryblokReactRichTextProps } from "@storyblok/react";
import Link from "next/link";
import { resolveLink } from "@/lib/storyblok/links";
import { StoryblokBlock } from "@/lib/storyblok/registry";

/** Rich text links: story links become site paths; external ones are marked. */
function RichTextLink({ attrs, children }: StoryblokReactRichTextProps<"link">) {
  const link = resolveLink({
    linktype: attrs.linktype,
    url: attrs.href,
    cached_url: attrs.href,
    anchor: attrs.anchor,
    target: attrs.target,
    email: attrs.linktype === "email" ? attrs.href : undefined,
  });
  if (!link) return <>{children}</>;
  if (!link.external && !link.newTab) return <Link href={link.href}>{children}</Link>;
  return (
    <a href={link.href} {...(link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

/** Blocks embedded in rich text (article body) render through the component map. */
function RichTextBlok({ attrs }: StoryblokReactRichTextProps<"blok">) {
  if (!Array.isArray(attrs.body)) return null;
  return attrs.body.map((block, index) => <StoryblokBlock key={block._uid ?? index} block={block} />);
}

/** True when a rich text field has no visible content. */
export function isRichTextEmpty(doc: unknown): boolean {
  if (!doc || typeof doc !== "object") return true;
  const content = (doc as { content?: unknown[] }).content;
  if (!Array.isArray(content) || content.length === 0) return true;
  return content.every(
    (node) =>
      typeof node === "object" &&
      node !== null &&
      (node as { type?: string }).type === "paragraph" &&
      !(node as { content?: unknown[] }).content?.length,
  );
}

export default function RichText({ doc, className }: { doc: unknown; className?: string }) {
  if (isRichTextEmpty(doc)) return null;
  return (
    <div className={["rich-text", className].filter(Boolean).join(" ")}>
      <StoryblokRichText
        document={doc as Parameters<typeof StoryblokRichText>[0]["document"]}
        components={{ link: RichTextLink, blok: RichTextBlok }}
      />
    </div>
  );
}
