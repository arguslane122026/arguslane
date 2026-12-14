import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  redirects() {
    return [
      // The Approach page is now the "How we work" section of What we do.
      { source: "/approach", destination: "/what-we-do#how-we-work", permanent: true },
    ];
  },
};

export default nextConfig;
