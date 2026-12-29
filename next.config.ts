import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The on-disk dev cache kept serving old styles, even after a restart.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
