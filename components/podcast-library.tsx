"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { podcastCategories, type Podcast } from "@/lib/content";

type PodcastLibraryProps = { podcasts: Podcast[] };

const categoryOptions = ["All episodes", ...podcastCategories] as const;
type CategoryFilter = (typeof categoryOptions)[number];

function EpisodeThumbnail({ episode, className = "" }: { episode: Podcast; className?: string }) {
  return (
    <div className={`group relative aspect-square overflow-hidden bg-[#D5C3AD] ${className}`}>
      {episode.thumbnail ? (
        <Image
          src={episode.thumbnail}
          alt={episode.thumbnailAlt ?? `Thumbnail for ${episode.title}`}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 60vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,#E2D5C4_0%,#D5C3AD_55%,#C7B197_100%)]">
          <span className="absolute h-[82%] aspect-square rounded-full border border-[#8E7457]/40" />
          <span className="absolute h-[62%] aspect-square rounded-full border border-[#8E7457]/50" />
          <span className="absolute h-[42%] aspect-square rounded-full border border-[#8E7457]/60" />
          <span className="font-serif text-6xl tracking-[-.12em] text-[#493A2D]">UF</span>
        </div>
      )}
    </div>
  );
}

function EpisodeVideoThumbnail({ episode, sizes }: { episode: Podcast; sizes: string }) {
  if (!episode.youtubeVideoId) return <EpisodeThumbnail episode={episode} />;

  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(episode.youtubeVideoId)}`;

  return (
    <div>
      <Link
        href={`/podcasts/${episode.slug}`}
        aria-label={`View episode: ${episode.title}`}
        className="group relative block aspect-video overflow-hidden bg-[#1E1D1B]"
      >
        <Image
          src={`https://img.youtube.com/vi/${encodeURIComponent(episode.youtubeVideoId)}/hqdefault.jpg`}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-[filter] duration-300 group-hover:brightness-90 motion-reduce:transition-none"
        />
      </Link>
      <a
        className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-full bg-[#80674F] px-5 py-3 text-xs font-semibold uppercase tracking-[.12em] text-[#F6F5F0] transition-colors hover:bg-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E7457] motion-reduce:transition-none"
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch on YouTube <ArrowUpRight />
      </a>
    </div>
  );
}

function PodcastCard({ episode }: { episode: Podcast }) {
  return (
    <article className="group flex h-full flex-col">
      <EpisodeVideoThumbnail episode={episode} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" />
      <div className="flex flex-1 flex-col border-b border-[#D8D0C4] px-1 pb-6 pt-5 transition-colors group-hover:border-[#B89B7A] motion-reduce:transition-none">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {episode.category ? <span className="inline-flex w-fit rounded-full border border-[#C9B594] bg-[#EAE1D4] px-3 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#463626]">{episode.category}</span> : null}
          {episode.publishedAt ? <span className="text-[10px] uppercase tracking-[.12em] text-[#756E64]">{episode.publishedAt}</span> : null}
        </div>
        <h3 className="mt-4 font-serif text-[1.65rem] leading-[1.1] tracking-[-.045em] text-[#1E1D1B] transition-colors group-hover:text-[#594731] sm:text-3xl motion-reduce:transition-none">{episode.title}</h3>
        {episode.guest ? <p className="mt-2 text-sm font-medium text-[#4F4B45]">With {episode.guest}</p> : null}
        {episode.guestIntroduction ? <p className="mt-1 text-xs leading-5 text-[#6D685F]">{episode.guestIntroduction}</p> : null}
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#6D685F]">{episode.summary}</p>
        <Link href={`/podcasts/${episode.slug}`} className="text-link mt-5 inline-flex w-fit items-center gap-2">
          Episode details <ArrowUpRight />
        </Link>
      </div>
    </article>
  );
}

function FeaturedPodcast({ episode }: { episode: Podcast }) {
  return (
    <article className="grid overflow-hidden bg-[#1E1D1B] lg:grid-cols-12">
      <div className="p-4 sm:p-6 lg:col-span-7">
        <EpisodeVideoThumbnail episode={episode} sizes="(max-width: 767px) 100vw, 60vw" />
      </div>
      <div className="flex flex-col justify-center px-6 pb-8 text-[#F6F5F0] sm:px-9 sm:pb-10 lg:col-span-5 lg:px-10 lg:py-12">
        <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#D5C3AD]">Featured conversation{episode.category ? <> <span aria-hidden="true" className="px-1 text-[#B89B7A]">/</span> {episode.category}</> : null}</p>
        <h3 className="mt-5 font-serif text-3xl leading-[1.04] tracking-[-.055em] sm:text-4xl">
          <Link className="transition-colors hover:text-[#D5C3AD]" href={`/podcasts/${episode.slug}`}>{episode.title}</Link>
        </h3>
        {episode.guest ? <p className="mt-3 text-sm font-medium text-[#E1D9CE]">With {episode.guest}</p> : null}
        {episode.guestIntroduction ? <p className="mt-1 text-xs leading-5 text-[#C8C2B9]">{episode.guestIntroduction}</p> : null}
        <p className="mt-5 text-sm leading-6 text-[#C8C2B9]">{episode.summary}</p>
        <Link href={`/podcasts/${episode.slug}`} className="mt-8 inline-flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#D5C3AD] transition-colors hover:text-white">
          Episode details <ArrowUpRight />
        </Link>
      </div>
    </article>
  );
}

function FeaturedEmptyState() {
  return (
    <div className="grid overflow-hidden border border-[#D8D0C4] bg-[#1E1D1B] lg:min-h-[430px] lg:grid-cols-12">
      <div aria-hidden="true" className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-[linear-gradient(145deg,#E2D5C4_0%,#D5C3AD_55%,#C7B197_100%)] lg:col-span-7 lg:aspect-auto">
        <span className="absolute h-[88%] aspect-square rounded-full border border-[#8E7457]/35" />
        <span className="absolute h-[68%] aspect-square rounded-full border border-[#8E7457]/45" />
        <span className="absolute h-[48%] aspect-square rounded-full border border-[#8E7457]/55" />
        <span className="font-serif text-[clamp(8rem,20vw,15rem)] leading-none tracking-[-.14em] text-[#493A2D]">UF</span>
        <span className="absolute bottom-5 left-5 text-[9px] font-semibold uppercase tracking-[.18em] text-[#5E554B] sm:bottom-7 sm:left-7">Umair Farooq <span aria-hidden="true">/</span> Podcast library</span>
      </div>
      <div className="flex flex-col justify-center px-6 py-8 text-[#F6F5F0] sm:px-9 sm:py-10 lg:col-span-5 lg:px-10 lg:py-12">
        <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#D5C3AD]">Featured <span aria-hidden="true" className="px-1 text-[#B89B7A]">/</span> 01</p>
        <h3 className="mt-5 max-w-[13ch] font-serif text-3xl leading-[1.04] tracking-[-.055em] sm:text-4xl">A conversation to begin with.</h3>
        <p className="mt-5 max-w-md text-sm leading-6 text-[#C8C2B9]">A featured conversation is one selected episode highlighted at the top of the library. No episodes have been published yet; this space will fill when one is ready to share.</p>
        <Link href="/book-me" className="podcast-propose-button mt-8 inline-flex w-fit items-center justify-center gap-3">
          Propose a conversation <span aria-hidden="true" className="podcast-propose-icon"><ArrowUpRight /></span>
        </Link>
      </div>
    </div>
  );
}

function ArchiveEmptyState({ activeCategory }: { activeCategory: CategoryFilter }) {
  return (
    <div className="flex flex-col gap-5 border-y border-[#D8D0C4] py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-7">
      <div className="flex items-start gap-4 sm:gap-6">
        <span aria-hidden="true" className="mt-1 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B89B7A]/60 font-serif text-sm tracking-[-.1em] text-[#80674F] sm:flex">UF</span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#80674F]">{activeCategory === "All episodes" ? "The archive" : activeCategory}</p>
          <h3 className="mt-2 font-serif text-2xl leading-tight tracking-[-.04em] text-[#1E1D1B]">
            {activeCategory === "All episodes" ? "The library is taking shape." : "No episodes found in this category."}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6D685F]">
            {activeCategory === "All episodes" ? "There are no published conversations to browse just yet. New episodes will appear here when they are ready to share." : `There are no published episodes in ${activeCategory} yet. Browse all topics to see the complete library.`}
          </p>
        </div>
      </div>
      <Link href="/book-me" className="podcast-propose-button inline-flex w-fit shrink-0 items-center justify-center gap-3">
        Propose a conversation <span aria-hidden="true" className="podcast-propose-icon"><ArrowUpRight /></span>
      </Link>
    </div>
  );
}

export function PodcastLibrary({ podcasts }: PodcastLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All episodes");
  const featured = podcasts.find((episode) => episode.featured);
  const showFeatured = activeCategory === "All episodes" || featured?.category === activeCategory;
  const filteredEpisodes = podcasts.filter((episode) =>
    (activeCategory === "All episodes" || episode.category === activeCategory) &&
    (!showFeatured || episode.slug !== featured?.slug),
  );

  return (
    <div className="space-y-16 sm:space-y-20 lg:space-y-24">
      {showFeatured ? (
        <section aria-labelledby="featured-podcast-heading">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#D8D0C4] pb-4 sm:mb-7 sm:pb-5">
            <div>
              <p className="eyebrow mb-2 text-[#80674F]">01 <span aria-hidden="true" className="px-1 text-[#B89B7A]">/</span> In focus</p>
              <h2 id="featured-podcast-heading" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B] sm:text-4xl">Featured conversation</h2>
            </div>
            <span className="hidden pb-1 text-[10px] font-medium uppercase tracking-[.14em] text-[#756E64] sm:block">A closer listen</span>
          </div>
          {featured ? <FeaturedPodcast episode={featured} /> : <FeaturedEmptyState />}
        </section>
      ) : null}

      <section aria-labelledby="podcast-library-heading">
        <div className="mb-7 border-y border-[#D8D0C4] py-5 sm:mb-9 sm:py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow mb-2 text-[#80674F]">02 <span aria-hidden="true" className="px-1 text-[#B89B7A]">/</span> Browse by theme</p>
              <h2 id="podcast-library-heading" className="font-serif text-3xl tracking-[-.05em] text-[#1E1D1B] sm:text-4xl">Podcast library</h2>
            </div>
            <nav aria-label="Filter podcasts by category" className="flex flex-wrap gap-2">
              {categoryOptions.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full border px-4 py-2 text-[13px] font-medium tracking-[.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7457] motion-reduce:transition-none ${isActive ? "border-[#1E1D1B] bg-[#1E1D1B] text-[#F6F5F0]" : "border-transparent bg-transparent text-[#514D46] hover:border-[#D5C3AD] hover:bg-[#EEEAE2]"}`}
                  >
                    {category}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {filteredEpisodes.length ? (
            <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-9 xl:gap-y-14">
              {filteredEpisodes.map((episode) => <PodcastCard key={episode.slug} episode={episode} />)}
            </div>
          ) : showFeatured && featured ? null : (
            <ArchiveEmptyState activeCategory={activeCategory} />
          )}
        </div>
      </section>
    </div>
  );
}
