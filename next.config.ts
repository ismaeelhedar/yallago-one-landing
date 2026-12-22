import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a verification build run alongside `pnpm dev` without overwriting its .next folder.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  images: {
    // AVIF first: the One card art is a large PNG and most visitors arrive on mobile data
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
