import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  images: {
    unoptimized: true, // 💡 Required for static exports because there is no server to resize images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.ibb.co.com', 
      },
      {
        protocol: 'https',
        hostname: '**.ibb.co',
      },
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
