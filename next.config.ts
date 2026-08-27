import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
      // Cloudflare R2 public bucket domain(s) go here once configured, e.g.:
      // { protocol: "https", hostname: "<account-id>.r2.dev" },
      // { protocol: "https", hostname: "cdn.your-domain.com" },
    ],
  },
};

export default nextConfig;
