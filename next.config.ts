import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Storyblok's asset CDN; its image service handles resizing and formats.
    remotePatterns: [{ protocol: "https", hostname: "a.storyblok.com" }],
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
