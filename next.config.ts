import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  trailingSlash: true,   // IMPORTANT for static hosting
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
