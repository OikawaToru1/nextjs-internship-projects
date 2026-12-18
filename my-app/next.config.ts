import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  
  images: {
    remotePatterns: [ { protocol: "https", hostname: "m.media-amazon.com" }],
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;


