import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique : `npm run build` génère le dossier `out/`.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
