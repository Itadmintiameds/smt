import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "your-cdn.example.com", // exact host of your logo
        port: "",
        pathname: "/**",                  // covers any path
      },
    ],
  },
};
export default nextConfig;
