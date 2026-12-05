import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { HeroPortrait } from "@/components/uf-monogram";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";

export const metadata = pageMetadata("Home", "Thoughtful conversations, podcasts, and perspectives from Umair Farooq.");

const pathways = [
  {
    number: "01",
    eyebrow: "Listen",
    title: "Explore podcasts",
    description: "“Every meaningful conversation begins with a question worth asking.”",
    href: "/podcasts",
  },
  {
    number: "02",
    eyebrow: "Connect",
    title: "Book a podcast",
    description: "“A good conversation can change how we see a story.”",
    href: "/book-me",
  },
  {
    number: "03",
    eyebrow: "Read",
    title: "Writings & Thoughts",
    description: "“Some ideas stay with us long after the page is turned.”",
    href: "/writings",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F5F0] text-[#1E1D1B]">
      <section aria-labelledby="hero-title" className="hero-section mx-auto grid w-full max-w-[1440px] grid-cols-1 px-5 pb-14 sm:px-10 sm:pb-20 lg:min-h-[680px] lg:grid-cols-[minmax(0,1.06fr)_minmax(0,.94fr)] lg:items-center lg:px-16 lg:pb-20">
        <div className="hero-copy relative z-[1] min-w-0 pt-9 sm:pt-12 lg:py-20">
          <h1 id="hero-title" className="hero-heading max-w-[20ch] font-serif">
            <span className="block">We are all <em>stories</em> in the</span>
            <span className="block">end. Let’s take the time to</span>
            <span className="block">read them.</span>
          </h1>
          <div className="hero-intro mt-8 max-w-[470px] border-l border-[#D5C3AD] pl-5 sm:mt-10 sm:pl-7">
            <p>I’m a host, writer, and curious mind drawn to the stories behind the people and ideas shaping our world.</p>
            <p className="mt-2">Here, thoughtful conversations find room to breathe.</p>
          </div>
        </div>

        <HeroPortrait />
      </section>

      <section aria-labelledby="pathways-title" className="border-y border-[#E4DED5] bg-[#EEEAE2]">
        <div className="section-shell mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
            <div>
              <h2 id="pathways-title" className="section-title font-serif">Stay a while.</h2>
            </div>
          </div>
          <div className="pathway-grid grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {pathways.map((pathway) => (
              <Link key={pathway.number} href={pathway.href} className="pathway-card group flex min-h-[210px] flex-col justify-between px-6 pt-6 pb-8 sm:min-h-[235px] sm:px-8 sm:pt-8 sm:pb-10">
                <span className="pathway-number text-[9px] tracking-[.15em] text-[#928B82]">
                  <span>{pathway.number} / 03</span>
                </span>
                <span>
                  <span className="pathway-eyebrow eyebrow mb-3 block text-[#80674F]">{pathway.eyebrow}</span>
                  <span className="pathway-title block font-serif text-[1.8rem] leading-tight tracking-[-.045em] sm:text-[1.95rem]">
                    {pathway.title}
                  </span>
                  <span className="pathway-description mt-3 block max-w-[300px] text-sm leading-6 text-[#6D685F]">{pathway.description}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-work-title" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
          <div>
            <p className="eyebrow mb-3 text-[#80674F]">A place to begin</p>
            <h2 id="selected-work-title" className="section-title font-serif">Selected work.</h2>
          </div>
        </div>
        <Suspense fallback={<p className="text-sm leading-6 text-[#6D685F]">Loading recent work…</p>}>
          <SelectedWork />
        </Suspense>
      </section>
    </main>
  );
}

async function SelectedWork() {
  await connection();
  const supabase = await createClient();
  const [podcastsResult, writingsResult] = await Promise.all([
    supabase
      .from("podcasts")
      .select("id, title, description")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(2),
    supabase
      .from("writings")
      .select("id, title, content")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(2),
  ]);
  const selectedPodcasts = podcastsResult.data ?? [];
  const selectedWritings = writingsResult.data ?? [];

  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-8">
      <section aria-labelledby="featured-podcasts-title">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DED5] pb-3">
          <h3 id="featured-podcasts-title" className="font-serif text-2xl tracking-[-.04em]">Podcasts</h3>
        </div>
        {podcastsResult.error ? (
          <p className="text-sm leading-6 text-[#6D685F]" role="alert">
            Podcasts could not be loaded right now. Please try again later.
          </p>
        ) : selectedPodcasts.length ? (
          <div className="grid gap-3">
            {selectedPodcasts.map((podcast) => (
              <Link key={podcast.id} href={`/podcasts/${podcast.id}`} className="content-card group">
                <span className="eyebrow text-[#80674F]">Conversation</span>
                <span className="mt-2 flex items-center justify-between gap-4 font-serif text-xl tracking-[-.035em]">{podcast.title}<ArrowUpRight /></span>
                <span className="mt-2 block text-sm leading-6 text-[#6D685F]">{podcast.description}</span>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState title="The first conversation is on its way." description="There are no published podcast entries to preview yet. Browse the podcast library for updates." href="/podcasts" linkLabel="Visit podcast library" />
        )}
      </section>

      <section aria-labelledby="featured-writings-title">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DED5] pb-3">
          <h3 id="featured-writings-title" className="font-serif text-2xl tracking-[-.04em]">Writings &amp; Thoughts</h3>
        </div>
        {writingsResult.error ? (
          <p className="text-sm leading-6 text-[#6D685F]" role="alert">
            Writings could not be loaded right now. Please try again later.
          </p>
        ) : selectedWritings.length ? (
          <div className="grid gap-3">
            {selectedWritings.map((writing) => (
              <Link key={writing.id} href={`/writings/${writing.id}`} className="content-card group">
                <span className="eyebrow text-[#80674F]">Writing</span>
                <span className="mt-2 flex items-center justify-between gap-4 font-serif text-xl tracking-[-.035em]">{writing.title}<ArrowUpRight /></span>
                <span className="mt-2 block text-sm leading-6 text-[#6D685F]">
                  {writing.content.length > 180
                    ? `${writing.content.slice(0, 180)}…`
                    : writing.content}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState title="Writing previews will appear here." description="There are no published pieces to feature yet. Visit Writings & Thoughts to see when new work is added." href="/writings" linkLabel="Visit Writings & Thoughts" />
        )}
      </section>
    </div>
  );
}
