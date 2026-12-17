import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      "*.mdx": {
        condition: { query: "?raw" },
        type: "raw",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
