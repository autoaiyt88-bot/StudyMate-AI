import type { MetadataRoute } from "next";
import { publicPaths, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const base = siteUrl;
  return publicPaths.map((path) => ({ url: new URL(path, base).href }));
}
