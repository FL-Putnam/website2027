/**
 * Storyblok assets (images, PDFs) and the Storyblok image service.
 * Pure functions: unit-tested in assets.test.ts.
 */

export interface AssetValue {
  id?: number | null;
  filename?: string | null;
  alt?: string | null;
  title?: string | null;
  focus?: string | null;
  name?: string | null;
  meta_data?: Record<string, unknown> | null;
}

const ASSET_HOST = /^https:\/\/a(-[a-z]+)?\.storyblok\.com\//;

/** Whether an asset field holds a file. */
export function hasAsset(asset: AssetValue | null | undefined): asset is AssetValue & { filename: string } {
  return Boolean(asset && typeof asset.filename === "string" && asset.filename.trim() !== "");
}

/** Pixel size from a Storyblok asset URL (…/f/<space>/<width>x<height>/<hash>/<name>). */
export function assetDimensions(filename: string): { width: number; height: number } | null {
  const match = filename.match(/\/f\/\d+\/(\d+)x(\d+)\//);
  if (!match) return null;
  const width = Number(match[1]);
  const height = Number(match[2]);
  return width > 0 && height > 0 ? { width, height } : null;
}

export function isSvg(filename: string): boolean {
  return /\.svg(\?|$)/i.test(filename);
}

/**
 * URL of a resized image from the Storyblok image service (WebP/AVIF chosen by
 * the service). SVGs and non-Storyblok URLs are returned unchanged.
 */
export function imageServiceUrl(src: string, width: number, quality = 75): string {
  if (!ASSET_HOST.test(src) || isSvg(src) || src.includes("/m/")) return src;
  return `${src}/m/${Math.round(width)}x0/filters:quality(${quality})`;
}

/**
 * CSS object-position for an asset's focal point ("x1xy1:x2xy2" in pixels), so
 * cropped images keep the chosen point in view. Centered when unset.
 */
export function focalPosition(asset: AssetValue): string {
  const dims = asset.filename ? assetDimensions(asset.filename) : null;
  const match = asset.focus?.match(/^(\d+)x(\d+):(\d+)x(\d+)$/);
  if (!dims || !match) return "50% 50%";
  const [x1, y1, x2, y2] = match.slice(1).map(Number);
  const x = (((x1 + x2) / 2 / dims.width) * 100).toFixed(1);
  const y = (((y1 + y2) / 2 / dims.height) * 100).toFixed(1);
  return `${x}% ${y}%`;
}

/** File name and human-readable size for a PDF link. */
export function fileLabel(asset: AssetValue): { name: string; extension: string } {
  const url = asset.filename ?? "";
  const name = decodeURIComponent(url.split("/").pop() ?? "");
  const extension = (name.split(".").pop() ?? "").toUpperCase();
  return { name, extension };
}

export function formatBytes(bytes: number | null | undefined): string | null {
  if (!bytes || bytes <= 0) return null;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
