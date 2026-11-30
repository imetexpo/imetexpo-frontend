
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
    ],
    unoptimized: process.env.NODE_ENV === "development",
  },

  ...(process.env.NODE_ENV === "development" && {
    serverExternalPackages: [],
  }),

  async rewrites() {
    return [
      {
        source: "/terms-of-use",
        destination: "/termstouse",
      },
      {
        source: "/cookie-policy",
        destination: "/cookies-policy",
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/exhibiting-enquiry",
        destination: "/register?t=exhibitor",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
