import type { NextConfig } from "next";

// Halaman pratinjau memakai akhiran `.dev.tsx`. Tanpa salah satu kondisi ini,
// halamannya sama sekali tidak ikut dibangun ke produksi.
const withDevPages = process.env.NODE_ENV === "development" || process.env.STUDYMATE_PREVIEW === "1";

// CSP untuk skrip menyusul di Fase 4, bersama login.
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  pageExtensions: withDevPages ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
