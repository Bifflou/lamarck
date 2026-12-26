import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

const nextConfig: NextConfig = {
  // Export statique pour GitHub Pages (scripts/pages.mjs) ; sans effet en local.
  ...(basePath ? { output: "export" as const, basePath, trailingSlash: true } : {}),
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [800, 1200, 1600],
    imageSizes: [480],
  },
  // Incompatibles avec l'export statique.
  cacheComponents: !basePath,
  partialPrefetching: !basePath,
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
