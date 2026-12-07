import { metric } from "@vercel/functions";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowUpRight } from "@/components/icons";
import { FiEdit3, FiMic, FiSettings } from "react-icons/fi";
import { InstagramHighlights } from "@/components/instagram-highlights";
import { HeroPortrait } from "@/components/uf-monogram";
import { podcasts, type Podcast } from "@/lib/content";
import { toPublishedPodcast } from "@/lib/podcasts";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";

export const metadata = pageMetadata("Home", "Thoughtful conversations, podcasts, and perspectives from Umair Farooq.");

const featuredConversation = {
  slug: "from-ibm-to-quantum-with-dr-l-venkata-subramaniam",
  videoId: "pm0gvJWfBE4",
  title: "From IBM to Quantum: Building India’s Deep-Tech Future",
  guest: "Dr. L. Venkata Subramaniam",
  summary: "A conversation about building India’s deep-tech ecosystem, turning research into real-world innovation, and the engineering that can shape what comes next.",
};

const proofStats = [
  { value: "4", label: "Episodes" },
  { value: "4", label: "Guests" },
  { value: "3", label: "Institutions" },
];

const institutions = ["IBM", "CBIT", "MGIT"];

const thesisAreas = [
  {
    word: "Podcasting",
    icon: FiMic,
    title: "Ask better questions.",
    description: "Conversations surface the people, experiences, and ideas behind meaningful work.",
    href: "/podcasts",
  },
  {
    word: "Writing",
    icon: FiEdit3,
    title: "Give ideas room to breathe.",
    description: "Writing makes space to reflect, connect the dots, and share what a conversation reveals.",
    href: "/writings",
  },
  {
    word: "Building",
    icon: FiSettings,
    title: "Turn curiosity into action.",
    description: "Entrepreneurship brings ideas into the world through experiments, teams, and useful work.",
    href: "/about",
  },
];

function YouTubeThumbnail({
  videoId,
  title,
  sizes,
  className = "",
}: {
  videoId: string;
  title: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`group relative aspect-video overflow-hidden bg-[#17130F] ${className}`}>
      <Image
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt={`YouTube thumbnail for ${title}`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15 motion-reduce:transition-none" />
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <span className="grid size-14 place-items-center rounded-full border border-[#D1AE78]/80 bg-[#0D0A08]/85 pl-1 text-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
          ▶
        </span>
      </span>
    </div>
  );
}

async function loadPublishedPodcasts() {
  await connection();
  const supabase = await createClient();
  const startedAt = performance.now();
  let outcome = "error";

  try {
    const result = await supabase
      .from("podcasts")
      .select("id, title, description, youtube_url, category, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });

    outcome = result.error ? "error" : "success";
    return result;
  } finally {
    metric("home.podcasts.fetch", 1, { outcome });
    metric("home.podcasts.fetch.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
}

async function LatestEpisodes() {
  const { data, error } = await loadPublishedPodcasts();
  const publishedEpisodes = (data ?? [])
    .map((episode) => toPublishedPodcast(episode))
    .filter((episode): episode is Podcast => episode !== null);
  const publishedVideoIds = new Set(
    publishedEpisodes.flatMap((episode) =>
      episode.youtubeVideoId ? [episode.youtubeVideoId] : [],
    ),
  );
  const episodes = [
    ...publishedEpisodes.filter(
      (episode) => episode.youtubeVideoId !== featuredConversation.videoId,
    ),
    ...podcasts.filter(
      (episode) =>
        episode.slug !== featuredConversation.slug &&
        (!episode.youtubeVideoId ||
          !publishedVideoIds.has(episode.youtubeVideoId)),
    ),
  ].slice(0, 3);

  return (
    <div>
      {error ? (
        <p className="mb-5 rounded-xl border border-[#40352B] bg-[#17130F] px-5 py-4 text-sm leading-6 text-[#CBB99F]" role="alert">
          New episodes could not be loaded right now. Showing available conversations instead.
        </p>
      ) : null}
      <ul
        aria-label="Latest podcast episodes"
        className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 md:gap-6"
      >
        {episodes.map((episode) => (
          <li
            key={episode.slug}
            className="w-[min(86vw,360px)] shrink-0 snap-start md:w-[calc((100%_-_3rem)/3)]"
          >
            <Link
              href={`/podcasts/${episode.slug}`}
              className="group block h-full overflow-hidden rounded-2xl border border-[#40352B] bg-[#17130F] shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1.5 hover:border-[#C6A16D] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D]"
            >
              {episode.youtubeVideoId ? (
                <YouTubeThumbnail
                  videoId={episode.youtubeVideoId}
                  title={episode.title}
                  sizes="(max-width: 767px) 86vw, (max-width: 1199px) 42vw, 30vw"
                  className="aspect-video"
                />
              ) : (
                <div aria-hidden="true" className="grid aspect-video place-items-center bg-[#17130F] font-serif text-lg italic text-[#D8BE9D]">
                  A conversation to remember
                </div>
              )}
              <div className="flex min-h-[280px] flex-col p-5 sm:p-6">
                <p className="eyebrow text-[#D8BE9D]">
                  {episode.guest ?? episode.category ?? "Podcast episode"}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-.04em] text-[#F3EEE6] transition-colors group-hover:text-[#E3C58F] sm:text-[1.7rem]">
                  {episode.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#CBB99F]">
                  {episode.summary}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[10px] font-semibold uppercase tracking-[.14em] text-[#D8BE9D]">
                  Explore episode <ArrowUpRight />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

async function loadPublishedWritings() {
  await connection();
  const supabase = await createClient();
  const startedAt = performance.now();
  let outcome = "error";

  try {
    const result = await supabase
      .from("writings")
      .select("id, title, content, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });

    outcome = result.error ? "error" : "success";
    return result;
  } finally {
    metric("home.writings.fetch", 1, { outcome });
    metric("home.writings.fetch.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
}

async function LatestWriting() {
  const { data, error } = await loadPublishedWritings();

  if (error) {
    return (
      <p className="rounded-xl border border-[#40352B] bg-[#17130F] px-5 py-4 text-sm leading-6 text-[#CBB99F]" role="alert">
        The latest writing could not be loaded right now.
      </p>
    );
  }

  const writing = (data ?? []).find((item) => item.content.trim().length > 0);
  if (!writing) return null;

  const firstParagraph = writing.content.trim().split(/\n\s*\n/, 1)[0] ?? "";
  const summary =
    firstParagraph.length > 220
      ? `${firstParagraph.slice(0, 217)}...`
      : firstParagraph;

  return (
    <section aria-labelledby="latest-writing-title" className="overflow-hidden rounded-3xl border border-[#40352B] bg-[#17130F] shadow-[0_18px_50px_rgba(0,0,0,0.32)]">
      <div className="grid md:grid-cols-[.65fr_1.35fr]">
        <div className="flex flex-col justify-between bg-[#211A14] p-6 text-[#F6F1E8] sm:p-9">
          <p className="eyebrow text-[#D8BE9D]">From the journal</p>
          <h2 id="latest-writing-title" className="mt-8 font-serif text-3xl tracking-[-.045em] sm:text-4xl">
            Latest writing
          </h2>
        </div>
        <div className="p-6 sm:p-9">
          <Link
            href={`/writings/${writing.id}`}
            className="group font-serif text-2xl leading-tight tracking-[-.035em] text-[#F3EEE6] transition-colors hover:text-[#E3C58F] sm:text-3xl"
          >
            {writing.title}
            <ArrowUpRight className="ml-2 inline h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#CBB99F] sm:text-base">
            {summary}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0D0A08] text-[#F3EEE6]">
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-[#40352B] bg-[#0D0A08] text-[#F3EEE6]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_40%,rgba(209,174,120,0.14),transparent_44%)]"
        />
        <div className="relative mx-auto grid min-h-[680px] max-w-[1600px] grid-cols-1 items-center gap-8 px-5 py-14 sm:px-10 sm:py-16 lg:min-h-[760px] lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:px-16 lg:py-12">
          <div className="relative z-[1] min-w-0">
            <p className="eyebrow text-[#D8BE9D]">The art of a good question</p>
            <h1
              id="hero-title"
              aria-label="We are all stories in the end. Let’s take the time to read them."
              className="mt-7 font-serif text-[clamp(3.25rem,9.5vw,8.5rem)] leading-[.84] tracking-[-.075em]"
            >
              <span className="block whitespace-nowrap">We are all</span>
              <span className="block whitespace-nowrap text-[#D8BE9D]"><em>stories</em></span>
              <span className="block whitespace-nowrap">in the end.</span>
            </h1>
            <div className="mt-8 max-w-xl rounded-2xl border border-[#40352B] bg-[#17130F] p-5 shadow-[inset_0_1px_0_rgba(209,174,120,0.08),0_24px_60px_rgba(0,0,0,0.42)] sm:mt-10 sm:p-6">
              <p className="eyebrow text-[#D8BE9D]">Let’s take the time to read them</p>
              <p className="mt-2 font-serif text-xl tracking-[-.025em] text-white sm:text-2xl">
                Host <span className="text-[#D8BE9D]">·</span> Writer <span className="text-[#D8BE9D]">·</span> Entrepreneur
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/podcasts"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D1AE78] px-5 py-3 text-xs font-bold uppercase tracking-[.1em] text-[#1A130D] shadow-[0_8px_24px_rgba(0,0,0,0.32)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#E3C58F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EEE6]"
                >
                  Watch the Podcast <ArrowUpRight />
                </Link>
                <Link
                  href="/book-me"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D1AE78]/55 bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-[.1em] text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#D1AE78] hover:bg-[#D1AE78]/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EEE6]"
                >
                  Request a Booking <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
          <HeroPortrait />
        </div>
      </section>

      <section aria-label="Proof at a glance" className="relative z-10 mx-auto -mt-5 max-w-[1440px] px-5 sm:px-10 lg:-mt-8 lg:px-16">
        <div className="grid grid-cols-3 divide-x divide-[#40352B] rounded-2xl border border-[#40352B] bg-[#17130F] py-5 shadow-[0_20px_60px_rgba(0,0,0,0.38)] sm:py-7">
          {proofStats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center gap-1 px-2 text-center sm:flex-row sm:gap-3">
              <span className="font-serif text-4xl leading-none tracking-[-.06em] text-[#D8BE9D] sm:text-5xl">
                {stat.value}
              </span>
              <span className="eyebrow text-[8px] text-[#CBB99F] sm:text-[10px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="thesis-title" className="relative isolate mt-16 overflow-hidden border-y border-[#40352B] bg-[#0D0A08] text-[#F3EEE6] sm:mt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(209,174,120,0.09),transparent_58%)]" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="mb-9 max-w-3xl sm:mb-12">
            <p className="eyebrow text-[#D8BE9D]">A point of view</p>
            <h2 id="thesis-title" className="mt-3 font-serif text-4xl tracking-[-.055em] sm:text-6xl">
              Three disciplines. One thesis.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {thesisAreas.map((area) => (
              <Link
                key={area.word}
                href={area.href}
                className="group flex min-h-[310px] flex-col rounded-2xl border border-[#40352B] bg-[#17130F] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#D1AE78]/75 hover:bg-[#21180F] hover:shadow-[0_20px_45px_rgba(0,0,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D1AE78] sm:p-8"
              >
                <span className="grid size-14 place-items-center rounded-full border border-[#D8BE9D]/35 bg-[#D8BE9D]/[0.08] text-[#D8BE9D] transition-colors group-hover:bg-[#D8BE9D]/[0.16]">
                  <area.icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.4} />
                </span>
                <div className="mt-auto pt-12">
                  <p className="eyebrow text-[#D8BE9D]">{area.word}</p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-.035em] sm:text-3xl">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#D4C3A8]">
                    {area.description}
                  </p>
                  <ArrowUpRight className="mt-6 h-5 w-5 text-[#D8BE9D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="institutions-title" className="border-y border-[#40352B] bg-[#100B08]">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-10 sm:py-14 lg:px-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="institutions-title" className="eyebrow text-[#D8BE9D]">
              Institutions &amp; organizations
            </h2>
            <ul aria-label="Institutions" className="grid grid-cols-3 items-center gap-4 sm:min-w-[65%] sm:gap-8">
              {institutions.map((institution) => (
                <li
                  key={institution}
                  className="text-center font-serif text-2xl font-semibold tracking-[-.04em] text-[#F3EEE6] transition-colors hover:text-[#E3C58F] sm:text-3xl"
                >
                  {institution}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-conversation-title" className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="eyebrow mb-3 text-[#D8BE9D]">The latest feature</p>
            <h2 id="featured-conversation-title" className="section-title font-serif">A conversation to begin with.</h2>
          </div>
          <Link href="/podcasts" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#D8BE9D] transition-colors hover:text-[#F3EEE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D]">
            Explore all podcasts <ArrowUpRight />
          </Link>
        </div>
        <div className="grid overflow-hidden rounded-3xl border border-[#40352B] bg-[#17130F] text-[#F3EEE6] shadow-[0_28px_70px_rgba(0,0,0,0.48)] md:grid-cols-12">
          <Link
            href={`/podcasts/${featuredConversation.slug}`}
            aria-label={`Open episode: ${featuredConversation.title}`}
            className="group block focus-visible:outline-2 focus-visible:outline-[#D5C3AD] md:col-span-7"
          >
            <YouTubeThumbnail
              videoId={featuredConversation.videoId}
              title={featuredConversation.title}
              sizes="(max-width: 767px) 100vw, (max-width: 1439px) 58vw, 812px"
              className="md:aspect-auto md:h-full md:min-h-[440px]"
            />
          </Link>
          <div className="flex flex-col justify-center px-6 py-8 text-[#F6F5F0] sm:px-9 sm:py-10 md:col-span-5 lg:px-11">
            <p className="eyebrow text-[#D8BE9D]">Featured conversation <span aria-hidden="true" className="px-1 text-[#B89B7A]">/</span> Deep tech</p>
            <h3 className="mt-5 font-serif text-3xl leading-[1.06] tracking-[-.05em] sm:text-4xl">{featuredConversation.title}</h3>
            <p className="mt-4 text-sm font-medium text-[#E1D9CE]">{featuredConversation.guest}</p>
            <p className="mt-4 text-sm leading-7 text-[#D4C3A8]">{featuredConversation.summary}</p>
            <Link href={`/podcasts/${featuredConversation.slug}`} className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#D8BE9D] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              View episode details <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="latest-episodes-title" className="bg-[#100B08]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
            <div>
              <p className="eyebrow mb-3 text-[#D8BE9D]">Keep listening</p>
              <h2 id="latest-episodes-title" className="section-title font-serif">Latest episodes</h2>
            </div>
            <Link href="/podcasts" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#D8BE9D] transition-colors hover:text-[#F3EEE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D]">
              All episodes <ArrowUpRight />
            </Link>
          </div>
          <Suspense fallback={null}>
            <LatestEpisodes />
          </Suspense>
        </div>
      </section>

      <section aria-labelledby="pull-quote-title" className="relative isolate overflow-hidden bg-[#120D08] px-5 py-20 text-[#F3EEE6] sm:px-10 sm:py-28 lg:px-16 lg:py-32">
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-.34em] -translate-x-1/2 select-none font-serif text-[24rem] leading-none text-[#D8BE9D]/10 sm:text-[32rem]">
          “
        </span>
        <div className="relative mx-auto max-w-6xl text-center">
          <p id="pull-quote-title" className="eyebrow text-[#D8BE9D]">A belief worth returning to</p>
          <blockquote className="mx-auto mt-7 max-w-5xl font-serif text-[clamp(2.4rem,6.1vw,6rem)] italic leading-[1.03] tracking-[-.06em]">
            “We are all stories in the end; let’s take the time to read them.”
          </blockquote>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[.16em] text-[#D8BE9D]">
            Umair Farooq
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <Suspense fallback={null}>
          <LatestWriting />
        </Suspense>
      </div>

      <section aria-labelledby="guest-pitch-title" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="relative isolate grid gap-8 overflow-hidden rounded-3xl border border-[#40352B] bg-[#17130F] p-7 text-[#F3EEE6] shadow-[0_24px_60px_rgba(0,0,0,0.48)] sm:p-10 md:grid-cols-[1fr_auto] md:items-center lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(ellipse_at_100%_50%,rgba(209,174,120,0.1),transparent_70%)]" />
          <div className="relative max-w-3xl">
            <p className="eyebrow text-[#D8BE9D]">For future guests</p>
            <h2 id="guest-pitch-title" className="mt-3 font-serif text-3xl tracking-[-.045em] sm:text-4xl">
              Have a perspective worth sharing?
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#D2C9BE] sm:text-base">
              I’m interested in thoughtful stories, lived experience, and ideas that can take a conversation somewhere meaningful. Each proposal is considered individually.
            </p>
          </div>
          <Link
            href="/book-me"
            className="relative inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#D1AE78] px-5 py-3 text-xs font-bold uppercase tracking-[.1em] text-[#1A130D] transition duration-200 hover:-translate-y-0.5 hover:bg-[#E3C58F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3EEE6]"
          >
            Pitch a conversation <ArrowUpRight />
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 pb-10 sm:px-10 lg:px-16">
        <Suspense fallback={null}>
          <InstagramHighlights className="mt-8 border-t border-[#40352B] pt-8 opacity-80" />
        </Suspense>
      </div>

      <section aria-labelledby="newsletter-title" className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-20 lg:px-16">
        <div className="flex flex-col gap-4 rounded-2xl border border-[#40352B] bg-[#17130F] px-6 py-7 shadow-[0_14px_38px_rgba(0,0,0,0.28)] sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-9">
          <div>
            <p className="eyebrow text-[#D8BE9D]">Stay in the loop</p>
            <h2 id="newsletter-title" className="mt-2 font-serif text-2xl tracking-[-.04em] text-[#F3EEE6] sm:text-3xl">
              Newsletter
            </h2>
          </div>
          <p className="text-sm leading-6 text-[#CBB99F]">Newsletter coming soon.</p>
        </div>
      </section>
    </main>
  );
}
