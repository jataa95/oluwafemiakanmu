import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Serve the original files and skip the Image Optimization API (and Vercel's
    // optimiser): images are pre-sized and compressed in src/assets instead.
    unoptimized: true,
    // Still required by Next.js 16 for the `quality` prop to type-check.
    qualities: [75, 85],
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
