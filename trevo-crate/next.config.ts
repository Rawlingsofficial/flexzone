import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  // Without this, Next.js dev mode blocks the HMR websocket for any origin
  // other than localhost — visiting the "Network" URL it prints (e.g. from
  // a phone or another machine on the LAN) leaves the page half-broken:
  // native input values update, but React state stops propagating to
  // computed/derived UI because the dev client's HMR connection is rejected.
  allowedDevOrigins: ["192.168.1.126"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
      ...(supabaseHost
        ? [{ protocol: "https" as const, hostname: supabaseHost }]
        : []),
    ],
  },
};

export default nextConfig;
