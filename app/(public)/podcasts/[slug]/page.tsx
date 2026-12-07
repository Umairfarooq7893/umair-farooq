import type { Metadata } from "next";
import { cache, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PodcastEpisodeVideo } from "@/components/podcast-episode-video";
import { getPodcast } from "@/lib/content";
import { toPublishedPodcast } from "@/lib/podcasts";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";

type PodcastPageProps = { params: Promise<{ slug: string }> };

const getPublishedPodcast = cache(async (id: string) => {
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("podcasts")
    .select("id, title, description, youtube_url, category, created_at")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle();

  if (error) throw new Error("Unable to load podcast details.");
  return data ? toPublishedPodcast(data) : null;
});

async function findPodcast(slug: string) {
  return getPodcast(slug) ?? await getPublishedPodcast(slug);
}

export async function generateMetadata({ params }: PodcastPageProps): Promise<Metadata> {
  const { slug } = await params;
  const podcast = await findPodcast(slug);
  return podcast
    ? pageMetadata(podcast.title, podcast.summary, `/podcasts/${podcast.slug}`)
    : { title: "Podcast not found", robots: { index: false, follow: false } };
}

export default function PodcastDetailPage({ params }: PodcastPageProps) {
  return (
    <Suspense fallback={null}>
      <PodcastDetails params={params} />
    </Suspense>
  );
}

async function PodcastDetails({ params }: PodcastPageProps) {
  const { slug } = await params;
  const podcast = await findPodcast(slug);
  if (!podcast) notFound();

  return (
    <main className="page-main">
      <article className="page-shell">
        <Link href="/podcasts" className="back-link">← All episodes</Link>
        <header className="page-intro mt-10">
          <p className="eyebrow mb-5 text-[#80674F]">
            Podcast episode <span aria-hidden="true" className="px-2 text-[#B89B7A]">/</span> {podcast.category}
          </p>
          <h1 className="page-title font-serif">{podcast.title}</h1>
          {podcast.guest ? (
            <div className="mt-4">
              <p className="text-lg font-medium text-[#4F4B45]">With {podcast.guest}</p>
              {podcast.guestIntroduction ? <p className="mt-1 max-w-3xl text-sm leading-6 text-[#6D685F]">{podcast.guestIntroduction}</p> : null}
            </div>
          ) : null}
          <p className="page-description mt-5 max-w-3xl">{podcast.summary}</p>
        </header>

        <section aria-label={`Video for ${podcast.title}`} className="mt-10 max-w-5xl">
          {podcast.youtubeVideoId ? (
            <PodcastEpisodeVideo videoId={podcast.youtubeVideoId} title={podcast.title} />
          ) : null}
        </section>
      </article>
    </main>
  );
}
