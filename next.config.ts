import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.ibb.co.com', // 💡 The double asterisk allows i1, i2, i3... and everything else automatically!
      },
      {
        protocol: 'https',
        hostname: '**.ibb.co',
      },
    ],
  },
};

export default nextConfig;
