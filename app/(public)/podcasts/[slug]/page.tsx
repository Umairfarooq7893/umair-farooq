import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PodcastEpisodeVideo } from "@/components/podcast-episode-video";
import { pageMetadata } from "@/lib/seo";
import type { Podcast } from "@/lib/content";

type PodcastPageProps = { params: Promise<{ slug: string }> };

const sampleEpisodes: Podcast[] = [
  {
    slug: "sample-episode-1",
    title: "Sample Episode 1",
    summary: "A placeholder episode entry showing how guest conversations and their key ideas will appear in the library.",
    category: "Education & Career",
    guest: "John Doe",
    youtubeVideoId: "dQw4w9WgXcQ",
    featured: true,
  },
  {
    slug: "sample-episode-2",
    title: "Sample Episode 2",
    summary: "A sample description for an upcoming conversation, ready to be replaced with episode details.",
    category: "Technology & Innovation",
    guest: "Jane Smith",
    youtubeVideoId: "9bZkp7q19f0",
  },
];

export async function generateMetadata({ params }: PodcastPageProps): Promise<Metadata> {
  const { slug } = await params;
  const podcast = sampleEpisodes.find((episode) => episode.slug === slug);
  return podcast
    ? pageMetadata(podcast.title, podcast.summary, `/podcasts/${podcast.slug}`)
    : { title: "Podcast not found", robots: { index: false, follow: false } };
}

export default async function PodcastDetailPage({ params }: PodcastPageProps) {
  const { slug } = await params;
  const podcast = sampleEpisodes.find((episode) => episode.slug === slug);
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
          {podcast.guest ? <p className="mt-4 text-lg font-medium text-[#4F4B45]">With {podcast.guest}</p> : null}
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
