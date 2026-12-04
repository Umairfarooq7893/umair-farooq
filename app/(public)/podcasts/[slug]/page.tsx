import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { getPodcast, getRelatedPodcasts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type PodcastPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PodcastPageProps): Promise<Metadata> {
  const { slug } = await params;
  const podcast = getPodcast(slug);

  return podcast ? pageMetadata(podcast.title, podcast.summary) : pageMetadata("Podcast not found", "This podcast episode could not be found.");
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
  const podcast = getPodcast(slug);

  if (!podcast) notFound();

  const relatedEpisodes = getRelatedPodcasts(podcast).filter((episode) => episode.slug !== podcast.slug);

  return (
    <article className="page-shell">
      <Link href="/podcasts" className="back-link">← All podcasts</Link>

      <header className="page-intro mt-10">
        <p className="eyebrow mb-5 text-[#80674F]">
          {podcast.category}{podcast.publishedAt ? ` · ${podcast.publishedAt}` : ""}
        </p>
        <h1 className="page-title font-serif">{podcast.title}</h1>
        {podcast.guest ? <p className="mt-5 text-base font-medium text-[#4F4B45]">A conversation with {podcast.guest}</p> : null}
        <p className="page-description mt-5 max-w-2xl">{podcast.summary}</p>
      </header>

      <section aria-label="Podcast video" className="mt-10">
        {podcast.youtubeVideoId ? (
          <div className="relative aspect-video overflow-hidden bg-[#1E1D1B]">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(podcast.youtubeVideoId)}`}
              title={`YouTube video: ${podcast.title}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          <EmptyState
            title="The episode video will appear here."
            description="A verified YouTube video has not been added to this episode yet."
          />
        )}
      </section>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(260px,.55fr)] lg:gap-16">
        <div className="space-y-12">
          <section aria-labelledby="guest-introduction-title">
            <p className="eyebrow mb-3 text-[#80674F]">The guest</p>
            <h2 id="guest-introduction-title" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B]">Guest introduction</h2>
            {podcast.guestIntroduction ? (
              <div className="article-body mt-5">
                {podcast.guest ? <h3 className="mb-3 font-sans text-base font-semibold text-[#302D29]">{podcast.guest}</h3> : null}
                <p>{podcast.guestIntroduction}</p>
              </div>
            ) : (
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#6D685F]">
                {podcast.guest ? `${podcast.guest}’s introduction will be added here with the episode notes.` : "A guest introduction will be added here with the episode notes."}
              </p>
            )}
          </section>

          <section aria-labelledby="discussion-points-title">
            <p className="eyebrow mb-3 text-[#80674F]">Inside the episode</p>
            <h2 id="discussion-points-title" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B]">Key discussion points</h2>
            {podcast.keyDiscussionPoints?.length ? (
              <ul className="mt-5 grid gap-3">
                {podcast.keyDiscussionPoints.map((point, index) => (
                  <li key={`${podcast.slug}-point-${index}`} className="flex gap-4 border-b border-[#E4DED5] pb-3 text-sm leading-6 text-[#4F4B45]">
                    <span aria-hidden="true" className="font-serif text-[#9A8062]">{String(index + 1).padStart(2, "0")}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-6 text-[#6D685F]">Discussion points will be added when the episode notes are available.</p>
            )}
          </section>

          {podcast.body?.length ? (
            <section aria-labelledby="episode-notes-title">
              <h2 id="episode-notes-title" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B]">Episode notes</h2>
              <div className="article-body mt-5">
                {podcast.body.map((paragraph, index) => <p key={`${podcast.slug}-note-${index}`}>{paragraph}</p>)}
              </div>
            </section>
          ) : null}
        </div>

        <aside aria-labelledby="related-episodes-title">
          <p className="eyebrow mb-3 text-[#80674F]">Keep listening</p>
          <h2 id="related-episodes-title" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B]">Related episodes</h2>
          {relatedEpisodes.length ? (
            <div className="mt-5 grid gap-3">
              {relatedEpisodes.map((episode) => (
                <Link key={episode.slug} href={`/podcasts/${episode.slug}`} className="group border border-[#E4DED5] bg-[#FBFAF7] p-5 transition-colors hover:border-[#CDB99F] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E7457] motion-reduce:transition-none">
                  <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#80674F]">{episode.category}</span>
                  <span className="mt-2 flex items-start justify-between gap-4 font-serif text-xl leading-tight tracking-[-.04em] text-[#1E1D1B]">
                    {episode.title}<ArrowUpRight />
                  </span>
                  {episode.guest ? <span className="mt-2 block text-xs text-[#6D685F]">With {episode.guest}</span> : null}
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
