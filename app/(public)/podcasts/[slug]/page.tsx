import type { Metadata } from "next";
import { cache, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";

type PodcastPageProps = { params: Promise<{ slug: string }> };
type PodcastRecord = {
  id: string;
  title: string;
  description: string;
  audio_url: string;
  created_at: string;
};
type RelatedPodcast = Pick<PodcastRecord, "id" | "title" | "description" | "created_at">;

const getPublishedPodcast = cache(async (id: string): Promise<PodcastRecord | null> => {
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("podcasts")
    .select("id, title, description, audio_url, created_at")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle();

  if (error) throw new Error("Unable to load podcast details.");
  return data;
});

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently published";
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

export async function generateMetadata({ params }: PodcastPageProps): Promise<Metadata> {
  const { slug } = await params;
  const podcast = await getPublishedPodcast(slug);
  return podcast
    ? pageMetadata(podcast.title, podcast.description, `/podcasts/${podcast.id}`)
    : { title: "Podcast not found", robots: { index: false, follow: false } };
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

  const supabase = await createClient();
  const { data: relatedEpisodes, error } = await supabase
    .from("podcasts")
    .select("id, title, description, created_at")
    .eq("published", true)
    .neq("id", podcast.id)
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) throw new Error("Unable to load related podcast episodes.");
  const episodes: RelatedPodcast[] = relatedEpisodes ?? [];

  return (
    <article className="page-shell">
      <Link href="/podcasts" className="back-link">← All podcasts</Link>
      <header className="page-intro mt-10">
        <p className="eyebrow mb-5 text-[#80674F]">Podcast conversation · {formatPublishedDate(podcast.created_at)}</p>
        <h1 className="page-title font-serif">{podcast.title}</h1>
        <p className="page-description mt-5 max-w-2xl">{podcast.description}</p>
      </header>

      <section aria-label="Podcast audio player" className="mt-10 border border-[#D8D0C4] bg-[#EEEAE2] p-5 sm:p-8">
        <p className="eyebrow mb-4 text-[#80674F]">Listen to the episode</p>
        <audio className="w-full" controls preload="none" src={podcast.audio_url}>
          Your browser does not support the audio player.
        </audio>
      </section>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(260px,.55fr)] lg:gap-16">
        <div className="space-y-12">
          <section aria-labelledby="guest-introduction-title">
            <p className="eyebrow mb-3 text-[#80674F]">The conversation</p>
            <h2 id="guest-introduction-title" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B]">Episode introduction</h2>
            <p className="article-body mt-5">{podcast.description}</p>
          </section>

          <section aria-labelledby="discussion-points-title">
            <p className="eyebrow mb-3 text-[#80674F]">Inside the episode</p>
            <h2 id="discussion-points-title" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B]">Key discussion points</h2>
            <p className="mt-4 text-sm leading-6 text-[#6D685F]">Episode notes and discussion points will be added when they are available.</p>
          </section>
        </div>

        <aside aria-labelledby="related-episodes-title">
          <p className="eyebrow mb-3 text-[#80674F]">Keep listening</p>
          <h2 id="related-episodes-title" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B]">Related episodes</h2>
          {episodes.length ? (
            <div className="mt-5 grid gap-3">
              {episodes.map((episode) => (
                <Link key={episode.id} href={`/podcasts/${episode.id}`} className="group border border-[#E4DED5] bg-[#FBFAF7] p-5 transition-colors hover:border-[#CDB99F] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E7457] motion-reduce:transition-none">
                  <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#80674F]">{formatPublishedDate(episode.created_at)}</span>
                  <span className="mt-2 flex items-start justify-between gap-4 font-serif text-xl leading-tight tracking-[-.04em] text-[#1E1D1B]">{episode.title}<ArrowUpRight /></span>
                  <span className="mt-2 line-clamp-3 block text-xs leading-5 text-[#6D685F]">{episode.description}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-[#6D685F]">Related episodes will appear here as the library grows.</p>
          )}
          <Link href="/podcasts" className="text-link mt-6 inline-flex items-center gap-3">Browse all podcasts <ArrowUpRight /></Link>
        </aside>
      </div>
    </article>
  );
}
