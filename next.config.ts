import type { NextConfig } from "next";

// Halaman pratinjau memakai akhiran `.dev.tsx`. Tanpa salah satu kondisi ini,
// halamannya sama sekali tidak ikut dibangun ke produksi.
const withDevPages = process.env.NODE_ENV === "development" || process.env.STUDYMATE_PREVIEW === "1";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  pageExtensions: withDevPages ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
