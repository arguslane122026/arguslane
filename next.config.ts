import type { NextConfig } from "next";

// GitHub Pages (the current host of arguslane.com) can only serve static files.
// Builds running in GitHub Actions therefore export a static site and leave out
// the API routes (route.ts files), so the contact form can't save entries there.
// Every other build (local dev, or a server host such as Vercel) keeps the API
// routes, the database and the redirects.
const staticExport = process.env.GITHUB_ACTIONS === "true" || process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  env: {
    // Footer copyright year, fixed when the site is built.
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  // Static export supports neither, so they are on only for server builds.
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(staticExport
    ? {
        output: "export",
        images: { unoptimized: true },
        // Pages are .tsx and API routes are .ts, so this drops only the API routes.
        pageExtensions: ["tsx"],
      }
    : {
        redirects() {
          return [
            // The Approach page is now the "How we work" section of What we do.
            { source: "/approach", destination: "/what-we-do#how-we-work", permanent: true },
          ];
        },
      }),
};

export default nextConfig;
