import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";

const publicPaths = ["", "/faq", "/biography", "/podcasts", "/quotes", "/writings", "/about", "/book-me", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const supabase = await createClient();
  const [podcastsResult, writingsResult] = await Promise.all([
    supabase
      .from("podcasts")
      .select("id, created_at")
      .eq("published", true)
      .not("youtube_url", "is", null)
      .not("category", "is", null),
    supabase.from("writings").select("id, created_at").eq("published", true),
  ]);

  if (podcastsResult.error || writingsResult.error) {
    throw new Error("Unable to load public content for the sitemap.");
  }

  const base = siteUrl ?? "http://localhost:3000";
  return [
    ...publicPaths.map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const })),
    ...(podcastsResult.data ?? []).map((podcast) => ({ url: `${base}/podcasts/${podcast.id}`, lastModified: podcast.created_at })),
    ...(writingsResult.data ?? []).map((writing) => ({ url: `${base}/writings/${writing.id}`, lastModified: writing.created_at })),
  ];
}
