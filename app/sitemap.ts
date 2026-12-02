import type { MetadataRoute } from "next";
import { podcasts, writings } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

const publicPaths = ["", "/podcasts", "/writings", "/about", "/book-me", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl ?? "http://localhost:3000";
  return [
    ...publicPaths.map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const })),
    ...podcasts.map((podcast) => ({ url: `${base}/podcasts/${podcast.slug}` })),
    ...writings.map((writing) => ({ url: `${base}/writings/${writing.slug}` })),
  ];
}
