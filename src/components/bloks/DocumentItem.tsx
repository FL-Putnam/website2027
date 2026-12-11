import { fileLabel, formatBytes, hasAsset } from "@/lib/storyblok/assets";
import type { DocumentItemContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/**
 * A PDF download: label, file type and size, opening in a new tab. Linked from
 * Storyblok's asset CDN for now; whether to proxy through stable site URLs is
 * an open question (DECISIONS 2.9).
 */
export default function DocumentItem({ block, editable }: BlokProps<DocumentItemContent>) {
  if (!hasAsset(block.file)) {
    return (
      <div className="document" {...editable}>
        <EmptyState label={block.label ? `Add the PDF for “${block.label}”` : "Add a label and a PDF"} />
      </div>
    );
  }
  const { extension } = fileLabel(block.file);
  const size = formatBytes(Number((block.file.meta_data as { size?: number } | null)?.size) || undefined);
  const details = [extension, size].filter(Boolean).join(", ");
  return (
    <div className="document" {...editable}>
      <a
        className="document__link"
        href={block.file.filename}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics="pdf-download"
      >
        <span className="document__label">{block.label || fileLabel(block.file).name}</span>
        {details && <span className="document__meta"> ({details})</span>}
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      {block.description && <p className="document__description">{block.description}</p>}
    </div>
  );
}
