import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Files in public/ are served with max-age=0 by default, so returning
        // visitors asked for every video again. Some names have no version, so a
        // replaced file can take up to a week to reach someone who has the old one.
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
        ],
      },
    ];
  },
};

export default nextConfig;
