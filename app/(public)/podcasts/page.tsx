import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import { podcasts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Podcasts",
  description: "Explore podcasts and conversations from Umair Farooq.",
};

export default function PodcastsPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <PageIntro
          eyebrow="Listen · Explore"
          title="Good questions make for better conversations."
          description="A home for unhurried conversations with people and ideas that invite a closer listen."
        />
        <section aria-label="Podcast library" className="page-content">
          {podcasts.length ? (
            <div className="content-list">
              {podcasts.map((podcast) => (
                <Link key={podcast.slug} href={`/podcasts/${podcast.slug}`} className="content-card group">
                  <span className="eyebrow text-[#80674F]">Podcast{podcast.publishedAt ? ` · ${podcast.publishedAt}` : ""}</span>
                  <span className="mt-3 flex items-center justify-between gap-4 font-serif text-2xl tracking-[-.04em] sm:text-3xl">{podcast.title}<ArrowUpRight /></span>
                  {podcast.guest ? <span className="mt-2 block text-sm text-[#6D685F]">With {podcast.guest}</span> : null}
                  <span className="mt-3 block max-w-2xl text-sm leading-6 text-[#6D685F]">{podcast.summary}</span>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title="The podcast library is taking shape."
              description="No episodes have been added yet. Check back when new conversations are ready to share."
              href="/book-me"
              linkLabel="Suggest a conversation"
            />
          )}
        </section>
      </div>
    </main>
  );
}
