import type { Metadata } from "next";
import { cache, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";

type PodcastPageProps = {
  params: Promise<{ slug: string }>;
};
type PodcastRecord = {
  id: string;
  title: string;
  description: string;
  audio_url: string;
  created_at: string;
};

const getPublishedPodcast = cache(async (id: string) => {
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("podcasts")
    .select("id, title, description, audio_url, created_at")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load podcast details.");
  }

  if (!data) return null;

  return {
    id: data.id,
    title: data.title,
    description: data.description,
    audio_url: data.audio_url,
    created_at: data.created_at,
  } satisfies PodcastRecord;
});

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently published";
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

export async function generateMetadata({
  params,
}: PodcastPageProps): Promise<Metadata> {
  const { slug } = await params;
  const podcast = await getPublishedPodcast(slug);
  return podcast
    ? pageMetadata(podcast.title, podcast.description)
    : pageMetadata("Podcast not found", "This podcast episode could not be found.");
}

export default function PodcastDetailPage({ params }: PodcastPageProps) {
  return (
    <main className="page-main">
      <Suspense fallback={<p className="page-shell text-[#6D685F]">Loading conversation…</p>}>
        <PodcastDetail params={params} />
      </Suspense>
    </main>
  );
}

async function PodcastDetail({ params }: PodcastPageProps) {
  const { slug } = await params;
  const podcast = await getPublishedPodcast(slug);
  if (!podcast) notFound();

  return (
    <article className="page-shell">
      <Link href="/podcasts" className="back-link">← All podcasts</Link>
      <header className="page-intro mt-10">
        <p className="eyebrow mb-5 text-[#80674F]">
          Podcast conversation · {formatPublishedDate(podcast.created_at)}
        </p>
        <h1 className="page-title font-serif">{podcast.title}</h1>
        <p className="page-description mt-5 max-w-2xl">{podcast.description}</p>
      </header>

      <section aria-label="Podcast audio player" className="mt-10 border border-[#D8D0C4] bg-[#EEEAE2] p-5 sm:p-8">
        <p className="eyebrow mb-4 text-[#80674F]">Listen to the episode</p>
        <audio className="w-full" controls preload="none" src={podcast.audio_url}>
          Your browser does not support the audio player.
        </audio>
      </section>
    </article>
  );
}
