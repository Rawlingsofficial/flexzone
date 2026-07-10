import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack configuration for Next.js 15
  experimental: {
    turbo: {
      // Helps resolve root inference issues in some environments
      root: ".",
    },
  },
};

export default nextConfig;
