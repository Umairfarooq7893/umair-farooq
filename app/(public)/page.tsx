import { metric } from "@vercel/functions";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowUpRight } from "@/components/icons";
import { InstagramHighlights } from "@/components/instagram-highlights";
import { podcasts, type Podcast } from "@/lib/content";
import { toPublishedPodcast } from "@/lib/podcasts";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { isWritingCategory } from "@/lib/writing-categories";

export const metadata = pageMetadata(
  "Home",
  "Umair Farooq — entrepreneur, writer, and host of Curiosity. Explore his biography, podcasts, writings, and ventures.",
);

const quickFacts = [
  { label: "Full name", value: "Umair Farooq" },
  { label: "Date of birth", value: "04-08-2007" },
  { label: "Age", value: "19" },
  { label: "Birthplace", value: "Srinagar, Kashmir" },
  { label: "Hometown", value: "Parigam" },
  { label: "Current base", value: "Kokapet, Hyderabad" },
  { label: "Education", value: "IT Engineering Student, CBIT Hyderabad" },
  { label: "Profession", value: "Entrepreneur, writer, podcaster" },
  { label: "Father", value: "Farooq Ahmad Mir" },
  { label: "Mother's name", value: "Kulsuma" },
  { label: "Family business", value: "R/F Traders" },
  { label: "Podcast", value: "Curiosity with Umair Farooq" },
  { label: "Book", value: "Upcoming" },
  { label: "Religion", value: "Islam" },
  { label: "Languages", value: "English, Hindi, Urdu" },
] as const;

const featuredConversation = {
  slug: "from-ibm-to-quantum-with-dr-l-venkata-subramaniam",
  videoId: "pm0gvJWfBE4",
  title: "From IBM to Quantum: Building India’s Deep-Tech Future",
  guest: "Dr. L. Venkata Subramaniam",
  summary:
    "A conversation about building India’s deep-tech ecosystem, turning research into real-world innovation, and the engineering that can shape what comes next.",
};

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
    <div className={`group relative aspect-video overflow-hidden bg-[#14100C] ${className}`}>
      <Image
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt={`YouTube thumbnail for ${title}`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15 motion-reduce:transition-none"
      />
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
        <p
          className="mb-5 rounded border border-[#2A221A] bg-[#14100C] px-5 py-4 text-sm leading-6 text-[#CBB99F]"
          role="alert"
        >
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
              className="group block h-full overflow-hidden rounded-md border border-[#241D16] bg-[#110D0A] transition duration-300 hover:-translate-y-1 hover:border-[#D1AE78]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D1AE78]"
            >
              {episode.youtubeVideoId ? (
                <YouTubeThumbnail
                  videoId={episode.youtubeVideoId}
                  title={episode.title}
                  sizes="(max-width: 767px) 86vw, (max-width: 1199px) 42vw, 30vw"
                  className="aspect-video"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="grid aspect-video place-items-center bg-[#14100C] font-serif text-lg italic text-[#D1AE78]"
                >
                  A conversation to remember
                </div>
              )}
              <div className="flex min-h-[260px] flex-col p-5 sm:p-6">
                <p className="eyebrow text-[#D1AE78]">
                  {episode.guest ?? episode.category ?? "Podcast episode"}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-.03em] text-[#F3EEE6] transition-colors group-hover:text-[#D1AE78]">
                  {episode.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#A89E91]">
                  {episode.summary}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-medium text-[#D1AE78]">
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
      .select("id, title, content, category, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(3);

    outcome = result.error ? "error" : "success";
    return result;
  } finally {
    metric("home.writings.fetch", 1, { outcome });
    metric("home.writings.fetch.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
}

function formatWritingDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Writings & Thoughts";
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

async function LatestWritings() {
  const { data, error } = await loadPublishedWritings();

  if (error) {
    return (
      <p
        className="rounded border border-[#2A221A] bg-[#14100C] px-5 py-4 text-sm leading-6 text-[#CBB99F]"
        role="alert"
      >
        The latest writings could not be loaded right now.
      </p>
    );
  }

  const latestWritings = (data ?? [])
    .filter((item) => item.content.trim().length > 0)
    .slice(0, 3);
  if (latestWritings.length === 0) return null;

  return (
    <div className="grid gap-5 md:grid-cols-3 md:gap-6">
      {latestWritings.map((writing) => {
        const firstParagraph = writing.content.trim().split(/\n\s*\n/, 1)[0] ?? "";
        const summary =
          firstParagraph.length > 200
            ? `${firstParagraph.slice(0, 197)}...`
            : firstParagraph;

        return (
          <Link
            key={writing.id}
            href={`/writings/${writing.id}`}
            className="group flex h-full flex-col rounded-md border border-[#241D16] bg-[#110D0A] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D1AE78]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D1AE78]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="eyebrow text-[#D1AE78]">
                {formatWritingDate(writing.created_at)}
              </p>
              {isWritingCategory(writing.category) ? (
                <span className="border border-[#695538] bg-[#2A2119] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[.1em] text-[#E8D2AF]">
                  {writing.category}
                </span>
              ) : null}
            </div>
            <h3 className="mt-4 font-serif text-2xl leading-tight tracking-[-.03em] text-[#F3EEE6] transition-colors group-hover:text-[#D1AE78]">
              {writing.title}
            </h3>
            <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#A89E91]">
              {summary}
            </p>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-medium text-[#D1AE78]">
              Read piece <ArrowUpRight />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0D0A08] text-[#F3EEE6]">
      <section aria-labelledby="hero-title" className="border-b border-[#221B15] bg-[#0D0A08]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-12 sm:px-10 sm:pb-24 sm:pt-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:px-12 lg:py-24">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[.2em] text-[#9A8E80]">
              <span aria-hidden="true" className="h-px w-6 bg-[#D1AE78]/65" />
              ENTREPRENEUR · INVESTOR · PODCASTER
            </p>
            <h1
              id="hero-title"
              className="mt-6 font-serif text-[clamp(2.7rem,5.2vw,4.65rem)] font-medium leading-[1.03] tracking-[-.035em] text-white"
            >
              Umair Farooq —{" "}
              <span className="text-[#D1AE78]">entrepreneur, writer</span>{" "}
              and host of Curiosity.
            </h1>
            <p className="mt-7 max-w-[34rem] text-[15px] leading-[1.75] text-[#A89E91] sm:text-base">
              <strong className="font-semibold text-white">Umair Farooq</strong>{" "}
              is an entrepreneur, writer, and host of{" "}
              <em className="italic text-[#D8C8B2]">Curiosity</em> — a platform
              for thoughtful conversations with founders, educators, and builders.
              Explore his biography, writings, ventures, and podcast episodes.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/podcasts"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-[4px] bg-[#D1AE78] px-6 py-3 text-sm font-semibold text-[#0D0A08] transition-colors hover:bg-[#E3C58F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D1AE78]"
              >
                Watch the Podcast <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/book-me"
                className="inline-flex min-h-12 items-center justify-center rounded-[4px] border border-[#D1AE78]/45 bg-transparent px-6 py-3 text-sm font-medium text-[#F3EEE6] transition-colors hover:border-[#D1AE78] hover:bg-[#D1AE78]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D1AE78]"
              >
                Book a Podcast
              </Link>
            </div>
          </div>

          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden border border-[#221B15] bg-[#0D0A08] lg:mx-0 lg:justify-self-end">
            <Image
              src="/mypotrait2.jpg.jpeg"
              alt="Cinematic portrait of Umair Farooq"
              fill
              preload
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 70vw, 100vw"
              className="object-cover object-top brightness-[0.68] contrast-[1.24] saturate-[0.72]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_34%,rgba(209,174,120,0.22),rgba(13,10,8,0.68)_62%,#0D0A08_96%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0A08] via-transparent to-[#0D0A08]/65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0A08]/90 via-transparent to-[#0D0A08]/75"
            />
          </figure>
        </div>
      </section>

      <section
        id="quick-facts"
        aria-labelledby="quick-facts-title"
        className="mx-auto max-w-[1280px] px-5 py-16 sm:px-10 sm:py-24 lg:px-12"
      >
        <h2
          id="quick-facts-title"
          className="max-w-3xl font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-.03em] text-white"
        >
          Umair Farooq: Age, Biography, Wiki, Podcast &amp; Book
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#9E9487] sm:text-[15px]">
          Quick answers to the most searched questions about Umair Farooq: his
          age, background, biography, the{" "}
          <Link
            href="/podcasts"
            className="text-[#D8C8B2] underline decoration-[#D1AE78]/60 underline-offset-4 transition-colors hover:text-[#D1AE78]"
          >
            Curiosity podcast
          </Link>
          , his{" "}
          <Link
            href="/writings"
            className="text-[#D8C8B2] underline decoration-[#D1AE78]/60 underline-offset-4 transition-colors hover:text-[#D1AE78]"
          >
            writings
          </Link>
          , and upcoming ventures.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-6 text-xs font-medium text-[#D1AE78]">
          <Link
            href="/biography"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#E3C58F]"
          >
            Full biography <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#E3C58F]"
          >
            Umair Farooq FAQ <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 overflow-hidden rounded-md border border-[#241D16] bg-[#110D0A]">
          <table className="w-full border-collapse text-left">
            <tbody className="divide-y divide-[#201913]">
              {quickFacts.map((fact) => (
                <tr key={fact.label} className="transition-colors hover:bg-[#17120E]">
                  <th
                    scope="row"
                    className="w-[38%] px-5 py-3.5 text-xs font-normal text-[#8E8375] sm:w-[260px] sm:px-6 sm:text-[13px]"
                  >
                    {fact.label}
                  </th>
                  <td className="px-5 py-3.5 text-xs font-medium text-[#EFEAE2] sm:px-6 sm:text-[13px]">
                    {fact.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        aria-labelledby="featured-conversation-title"
        className="mx-auto w-full max-w-[1280px] border-t border-[#221B15] px-5 py-16 sm:px-10 sm:py-20 lg:px-12"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="eyebrow mb-3 text-[#D1AE78]">The latest feature</p>
            <h2
              id="featured-conversation-title"
              className="font-serif text-3xl tracking-[-.03em] text-white sm:text-4xl"
            >
              A conversation to begin with.
            </h2>
          </div>
          <Link
            href="/podcasts"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#D1AE78] transition-colors hover:text-[#E3C58F]"
          >
            Explore all podcasts <ArrowUpRight />
          </Link>
        </div>
        <div className="grid overflow-hidden rounded-md border border-[#241D16] bg-[#110D0A] md:grid-cols-12">
          <Link
            href={`/podcasts/${featuredConversation.slug}`}
            aria-label={`Open episode: ${featuredConversation.title}`}
            className="group block focus-visible:outline-2 focus-visible:outline-[#D1AE78] md:col-span-7"
          >
            <YouTubeThumbnail
              videoId={featuredConversation.videoId}
              title={featuredConversation.title}
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 58vw, 740px"
              className="md:aspect-auto md:h-full md:min-h-[400px]"
            />
          </Link>
          <div className="flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 md:col-span-5 lg:px-10">
            <p className="eyebrow text-[#D1AE78]">
              Featured conversation <span aria-hidden="true" className="px-1 text-[#8E8375]">/</span> Deep tech
            </p>
            <h3 className="mt-4 font-serif text-2xl leading-snug tracking-[-.025em] text-white sm:text-3xl">
              {featuredConversation.title}
            </h3>
            <p className="mt-3 text-sm font-medium text-[#D8C8B2]">
              {featuredConversation.guest}
            </p>
            <p className="mt-4 text-sm leading-7 text-[#A89E91]">
              {featuredConversation.summary}
            </p>
            <Link
              href={`/podcasts/${featuredConversation.slug}`}
              className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-medium text-[#D1AE78] transition-colors hover:text-[#E3C58F]"
            >
              View episode details <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="latest-episodes-title"
        className="mx-auto max-w-[1280px] border-t border-[#221B15] px-5 py-16 sm:px-10 sm:py-20 lg:px-12"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="eyebrow mb-3 text-[#D1AE78]">Keep listening</p>
            <h2
              id="latest-episodes-title"
              className="font-serif text-3xl tracking-[-.03em] text-white sm:text-4xl"
            >
              Latest episodes
            </h2>
          </div>
          <Link
            href="/podcasts"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#D1AE78] transition-colors hover:text-[#E3C58F]"
          >
            All episodes <ArrowUpRight />
          </Link>
        </div>
        <Suspense fallback={null}>
          <LatestEpisodes />
        </Suspense>
      </section>

      <section
        aria-labelledby="latest-writings-title"
        className="mx-auto max-w-[1280px] border-t border-[#221B15] px-5 py-16 sm:px-10 sm:py-20 lg:px-12"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="eyebrow mb-3 text-[#D1AE78]">From the journal</p>
            <h2
              id="latest-writings-title"
              className="font-serif text-3xl tracking-[-.03em] text-white sm:text-4xl"
            >
              Latest writings
            </h2>
          </div>
          <Link
            href="/writings"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#D1AE78] transition-colors hover:text-[#E3C58F]"
          >
            All writings <ArrowUpRight />
          </Link>
        </div>
        <Suspense fallback={null}>
          <LatestWritings />
        </Suspense>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-10 lg:px-12">
        <Suspense fallback={null}>
          <InstagramHighlights className="border-t border-[#221B15] pt-12" />
        </Suspense>
      </div>

      <section aria-labelledby="guest-pitch-title" className="border-y border-[#221B15] bg-[#0D0A08]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-10 sm:py-24 lg:flex-row lg:items-center lg:px-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-[#D1AE78]">
              BE A GUEST
            </p>
            <h2
              id="guest-pitch-title"
              className="mt-4 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-.03em] text-white"
            >
              Have a story worth telling on Curiosity?
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#9E9487] sm:text-[15px]">
              We’re selective. Pitches are reviewed by the editorial team — the
              best ones move quickly. If you’ve built, broken, or rebuilt
              something real, we want to hear from you.
            </p>
          </div>
          <Link
            href="/book-me"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-[4px] bg-[#D1AE78] px-6 py-3 text-sm font-semibold text-[#0D0A08] transition-colors hover:bg-[#E3C58F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D1AE78]"
          >
            Submit a Pitch <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
