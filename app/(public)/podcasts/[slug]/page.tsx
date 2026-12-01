import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { getPodcast } from "@/lib/content";

type PodcastPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PodcastPageProps): Promise<Metadata> {
  const { slug } = await params;
  const podcast = getPodcast(slug);

  return podcast
    ? { title: podcast.title, description: podcast.summary }
    : { title: "Podcast not found" };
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

  return (
      <article className="page-shell">
        <Link href="/podcasts" className="back-link">← All podcasts</Link>
        <header className="page-intro mt-10">
          <p className="eyebrow mb-5 text-[#80674F]">Podcast{podcast.publishedAt ? ` · ${podcast.publishedAt}` : ""}</p>
          <h1 className="page-title font-serif">{podcast.title}</h1>
          {podcast.guest ? <p className="mt-4 text-sm text-[#6D685F]">With {podcast.guest}</p> : null}
          <p className="page-description mt-6 max-w-2xl">{podcast.summary}</p>
        </header>
        <div className="page-content">
          {podcast.audioUrl ? (
            <audio className="w-full" controls preload="none" aria-label={`Play ${podcast.title}`}>
              <source src={podcast.audioUrl} />
              Your browser does not support audio playback.
            </audio>
          ) : (
            <EmptyState title="Audio will be available here." description="This episode page is ready for its audio when a verified recording is added." />
          )}
          {podcast.body?.length ? (
            <div className="article-body mt-10">
              {podcast.body.map((paragraph, index) => <p key={`${podcast.slug}-${index}`}>{paragraph}</p>)}
            </div>
          ) : null}
          <Link href="/book-me" className="text-link mt-10 inline-flex items-center gap-3">Book a conversation <ArrowUpRight /></Link>
        </div>
      </article>
  );
}
