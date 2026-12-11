"use client";

import { imageServiceUrl } from "./assets";

/**
 * next/image loader (configured in next.config.ts): resizes Storyblok assets
 * with Storyblok's image service, so images never pass through Vercel's
 * optimizer and are served from Storyblok's CDN.
 */
export default function storyblokImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  return imageServiceUrl(src, width, quality ?? 75);
}
