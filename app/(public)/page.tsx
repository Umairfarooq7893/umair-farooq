import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "@/components/icons";
import { InstagramHighlights, InstagramHighlightsFallback } from "@/components/instagram-highlights";
import { HeroPortrait } from "@/components/uf-monogram";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Home", "Thoughtful conversations, podcasts, and perspectives from Umair Farooq.");

const featuredConversation = {
  videoId: "pm0gvJWfBE4",
  title: "From IBM to Quantum: Building India’s Deep-Tech Future",
  guest: "Dr. L. Venkata Subramaniam",
  summary: "A conversation about building India’s deep-tech ecosystem, turning research into real-world innovation, and the engineering that can shape what comes next.",
};

const latestPodcasts = [
  {
    videoId: "wlHrOZOMsMQ",
    title: "Cracking CBIT Placements & Core vs. Tech Careers",
    guest: "Dr. N. L. N. Reddy",
  },
  {
    videoId: "GkqFZ2jytWY",
    title: "Experiential Learning, AI & The Future of Engineering",
    guest: "Prof. G. Chandramohan Reddy",
  },
];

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
    <div className={`group relative aspect-video overflow-hidden bg-[#292724] ${className}`}>
      <Image
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt={`YouTube thumbnail for ${title}`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transition-none"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15 motion-reduce:transition-none" />
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <span className="grid size-14 place-items-center rounded-full border border-white/80 bg-[#1E1D1B]/75 pl-1 text-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
          ▶
        </span>
      </span>
    </div>
  );
}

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

      <section aria-labelledby="featured-conversation-title" className="mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-20 lg:px-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow mb-3 text-[#80674F]">In the spotlight</p>
            <h2 id="featured-conversation-title" className="section-title font-serif">Featured conversation.</h2>
          </div>
          <Link href="/podcasts" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#80674F] transition-colors hover:text-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]">
            Explore all podcasts <ArrowUpRight />
          </Link>
        </div>
        <div className="grid overflow-hidden rounded-2xl bg-[#1E1D1B] shadow-[0_20px_55px_rgba(30,29,27,0.12)] md:grid-cols-12">
          <Link
            href="/podcasts"
            aria-label={`Open ${featuredConversation.title} on Podcasts`}
            className="group block focus-visible:outline-2 focus-visible:outline-[#D5C3AD] md:col-span-7"
          >
            <YouTubeThumbnail
              videoId={featuredConversation.videoId}
              title={featuredConversation.title}
              sizes="(max-width: 767px) 100vw, (max-width: 1439px) 58vw, 812px"
              className="md:aspect-auto md:h-full md:min-h-[380px]"
            />
          </Link>
          <div className="flex flex-col justify-center px-6 py-8 text-[#F6F5F0] sm:px-9 sm:py-10 md:col-span-5 lg:px-11">
            <p className="eyebrow text-[#D5C3AD]">Latest conversation <span aria-hidden="true" className="px-1 text-[#B89B7A]">/</span> Deep tech</p>
            <h3 className="mt-5 font-serif text-3xl leading-[1.06] tracking-[-.05em] sm:text-4xl">{featuredConversation.title}</h3>
            <p className="mt-4 text-sm font-medium text-[#E1D9CE]">{featuredConversation.guest}</p>
            <p className="mt-4 text-sm leading-7 text-[#C8C2B9]">{featuredConversation.summary}</p>
            <Link href="/podcasts" className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#D5C3AD] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Watch the conversation <ArrowUpRight />
            </Link>
          </div>
        </div>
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

      <section aria-label="Latest podcasts and writings" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
          <div>
            <p className="eyebrow mb-3 text-[#80674F]">Listen <span aria-hidden="true" className="px-1 text-[#B89B7A]">/</span> Read</p>
            <h2 className="section-title font-serif">Latest from the studio.</h2>
          </div>
        </div>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <section aria-labelledby="latest-podcasts-title" className="lg:col-span-8">
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-[#E4DED5] pb-3">
              <div>
                <p className="eyebrow mb-2 text-[#80674F]">Listen</p>
                <h3 id="latest-podcasts-title" className="font-serif text-2xl tracking-[-.04em]">Latest podcasts</h3>
              </div>
              <Link href="/podcasts" className="inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[.12em] text-[#80674F] transition-colors hover:text-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]">
                All episodes <ArrowUpRight />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {latestPodcasts.map((episode) => (
                <Link
                  key={episode.videoId}
                  href="/podcasts"
                  aria-label={`Open ${episode.title} on Podcasts`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
                >
                  <YouTubeThumbnail
                    videoId={episode.videoId}
                    title={episode.title}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />
                  <h4 className="mt-4 font-serif text-xl leading-tight tracking-[-.035em] text-[#1E1D1B] transition-colors group-hover:text-[#80674F] sm:text-2xl">
                    {episode.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#6D685F]">{episode.guest}</p>
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="latest-writings-title" className="flex flex-col lg:col-span-4">
            <div className="mb-5 border-b border-[#E4DED5] pb-3">
              <p className="eyebrow mb-2 text-[#80674F]">Read</p>
              <h3 id="latest-writings-title" className="font-serif text-2xl tracking-[-.04em]">Latest writings</h3>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-8 rounded-2xl border border-[#D5C3AD]/70 bg-[#EEEAE2] p-6 sm:p-8">
              <div>
                <p className="eyebrow text-[#80674F]">Coming soon</p>
                <h4 className="mt-4 max-w-[15ch] font-serif text-3xl leading-tight tracking-[-.045em] text-[#1E1D1B]">
                  My first essay is on its way.
                </h4>
                <p className="mt-4 text-sm leading-7 text-[#6D685F]">
                  New writing will appear here as soon as it is ready to share.
                </p>
              </div>
              <Link href="/writings" className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#80674F] transition-colors hover:text-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]">
                Visit Writings &amp; Thoughts <ArrowUpRight />
              </Link>
            </div>
          </section>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
        <Suspense fallback={<InstagramHighlightsFallback />}>
          <InstagramHighlights />
        </Suspense>
      </div>
    </main>
  );
}
