import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Fewer widths means fewer variants for the small server to generate and cache.
    deviceSizes: [640, 1080, 1600, 2048, 2560],
    imageSizes: [96, 256, 384],
    // Let browsers and a CDN keep optimized copies for a week. Give a changed image a new file name.
    minimumCacheTTL: 604800,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
