import Section from "@/components/ui/Section";
import { videoEmbedUrl } from "@/lib/storyblok/video";
import type { VideoEmbedContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

export function Video({ url, title, caption }: { url?: string | null; title?: string | null; caption?: string | null }) {
  const src = videoEmbedUrl(url);
  return (
    <figure className="video">
      {src ? (
        <div className="video__frame">
          <iframe
            src={src}
            title={title || "Video"}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : (
        <EmptyState label={url ? "This isn’t a YouTube or Vimeo address" : "Add a YouTube or Vimeo address"} />
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function VideoEmbed({ block, editable }: BlokProps<VideoEmbedContent>) {
  return (
    <Section block={block} editable={editable}>
      <Video url={block.url} title={block.title} caption={block.caption} />
    </Section>
  );
}
