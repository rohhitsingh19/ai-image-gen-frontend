import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow external image URLs from the backend
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
