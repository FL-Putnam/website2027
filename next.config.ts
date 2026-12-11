import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Every image is a Storyblok asset, resized by Storyblok's image service
    // (see the loader); Vercel's image optimizer isn't used.
    loader: "custom",
    loaderFile: "./src/lib/storyblok/image-loader.ts",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Only this site and the Storyblok Visual Editor may frame pages.
          // Phase 6 replaces this with the full CSP and security headers.
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://app.storyblok.com",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
