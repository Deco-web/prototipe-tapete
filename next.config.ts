import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.17"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.tapetessaocarlos.com.br",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
