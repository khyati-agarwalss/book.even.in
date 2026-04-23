import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8080/:path*",
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "storage.googleapis.com" },
      { protocol: "https", hostname: "cdn.even.in" },
      { protocol: "https", hostname: "appdata.even.in" },
      { protocol: "https", hostname: "book.even.in" },
    ],
  },
};

export default nextConfig;