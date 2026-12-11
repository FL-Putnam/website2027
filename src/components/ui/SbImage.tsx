import Image from "next/image";
import { assetDimensions, focalPosition, hasAsset, type AssetValue } from "@/lib/storyblok/assets";

/**
 * A Storyblok image through next/image (resized by Storyblok's image service,
 * see image-loader.ts). Alt text comes from the asset library. With `fill`, the
 * image covers its box and keeps the asset's focal point in view.
 */
export default function SbImage({
  asset,
  sizes = "100vw",
  fill = false,
  priority = false,
  className,
  decorative = false,
}: {
  asset: AssetValue | null | undefined;
  sizes?: string;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  /** Purely visual (e.g. behind text): empty alt so screen readers skip it. */
  decorative?: boolean;
}) {
  if (!hasAsset(asset)) return null;
  const alt = decorative ? "" : (asset.alt ?? "");
  const objectPosition = focalPosition(asset);

  if (fill) {
    return (
      <Image
        src={asset.filename}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        style={{ objectFit: "cover", objectPosition }}
      />
    );
  }

  const dims = assetDimensions(asset.filename) ?? { width: 1200, height: 800 };
  return (
    <Image
      src={asset.filename}
      alt={alt}
      width={dims.width}
      height={dims.height}
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ width: "100%", height: "auto" }}
    />
  );
}
