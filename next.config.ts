import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    domains: ["cdn2.thedogapi.com"], // Allow external images from The Dog API
  }
};

export default nextConfig;
