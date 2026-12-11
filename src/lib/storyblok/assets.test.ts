import { describe, expect, it } from "vitest";
import { assetDimensions, fileLabel, focalPosition, formatBytes, hasAsset, imageServiceUrl } from "./assets";

const IMG = "https://a.storyblok.com/f/297171709342234/2400x1200/abc123/hero.jpg";

describe("assets", () => {
  it("reads dimensions from the asset URL", () => {
    expect(assetDimensions(IMG)).toEqual({ width: 2400, height: 1200 });
    expect(assetDimensions("https://example.com/x.jpg")).toBeNull();
  });

  it("builds image service URLs, leaving SVGs and other hosts alone", () => {
    expect(imageServiceUrl(IMG, 800)).toBe(`${IMG}/m/800x0/filters:quality(75)`);
    expect(imageServiceUrl("https://a.storyblok.com/f/1/100x100/a/logo.svg", 800)).toMatch(/logo\.svg$/);
    expect(imageServiceUrl("https://example.com/x.jpg", 800)).toBe("https://example.com/x.jpg");
  });

  it("turns the focal point into object-position", () => {
    expect(focalPosition({ filename: IMG, focus: "600x300:601x301" })).toBe("25.0% 25.0%");
    expect(focalPosition({ filename: IMG })).toBe("50% 50%");
  });

  it("recognizes empty asset fields", () => {
    expect(hasAsset({ filename: "" })).toBe(false);
    expect(hasAsset(null)).toBe(false);
    expect(hasAsset({ filename: IMG })).toBe(true);
  });

  it("labels files", () => {
    expect(fileLabel({ filename: "https://a.storyblok.com/f/1/x/Form%20CRS.pdf" })).toEqual({
      name: "Form CRS.pdf",
      extension: "PDF",
    });
    expect(formatBytes(2_500_000)).toBe("2.4 MB");
    expect(formatBytes(900)).toBe("1 KB");
    expect(formatBytes(0)).toBeNull();
  });
});
