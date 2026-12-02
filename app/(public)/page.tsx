import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { UfMonogram } from "@/components/uf-monogram";
import { podcasts, writings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Home", "Thoughtful conversations, podcasts, and perspectives from Umair Farooq.", "/");

const pathways = [
  {
    number: "01",
    eyebrow: "Listen",
    title: "Explore podcasts",
    description: "Unhurried conversations about people, ideas, and the things that matter.",
    href: "/podcasts",
  },
  {
    number: "02",
    eyebrow: "Connect",
    title: "Book a podcast",
    description: "Have a thoughtful conversation or guest invitation in mind? Let’s talk.",
    href: "/book-me",
  },
  {
    number: "03",
    eyebrow: "Read",
    title: "Writings & Thoughts",
    description: "Essays, reflections and perspectives on the ideas that linger after a conversation.",
    href: "/writings",
  },
];

export default function HomePage() {
  const selectedPodcasts = podcasts.filter((podcast) => podcast.featured).slice(0, 2);
  const selectedWritings = writings.filter((writing) => writing.featured).slice(0, 2);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F5F0] text-[#1E1D1B]">
      <section aria-labelledby="hero-title" className="hero-section mx-auto grid w-full max-w-[1440px] grid-cols-1 px-5 pb-14 sm:px-10 sm:pb-20 lg:min-h-[680px] lg:grid-cols-[1.06fr_.94fr] lg:items-center lg:px-16 lg:pb-20">
        <div className="hero-copy relative z-[1] pt-9 sm:pt-12 lg:py-20">
          <p className="eyebrow mb-8 sm:mb-10">
            <span aria-hidden="true" className="mr-3 inline-block h-px w-8 bg-[#B89B7A] align-middle" />
            A space for good questions
          </p>
          <h1 id="hero-title" className="max-w-[12ch] font-serif text-[clamp(2.75rem,10.5vw,7.5rem)] leading-[.9] tracking-[-.07em]">
            Good questions make for better conversations.
          </h1>
          <div className="hero-intro mt-9 max-w-[470px] border-l border-[#D5C3AD] pl-5 sm:mt-11 sm:pl-7">
            <p>I’m a host, writer, and curious mind drawn to the stories behind the people and ideas shaping our world.</p>
            <p className="mt-2">Here, thoughtful conversations find room to breathe.</p>
          </div>
          <Link href="/podcasts" className="text-link mt-8 inline-flex items-center gap-3">
            Explore the podcasts <ArrowUpRight />
          </Link>
        </div>

        <UfMonogram />
      </section>

      <section aria-labelledby="pathways-title" className="reveal-on-scroll border-y border-[#E4DED5] bg-[#EEEAE2]">
        <div className="section-shell mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
            <div>
              <p className="eyebrow mb-3">A few ways in</p>
              <h2 id="pathways-title" className="section-title font-serif">Stay a while.</h2>
            </div>
          </div>
          <div className="pathway-grid grid grid-cols-1 gap-px bg-[#D5CFC5] sm:grid-cols-2 lg:grid-cols-3">
            {pathways.map((pathway) => (
              <Link key={pathway.number} href={pathway.href} className="pathway-card group flex min-h-[210px] flex-col justify-between bg-[#F6F5F0] p-6 sm:min-h-[235px] sm:p-8">
                <span className="flex items-center justify-between text-[10px] tracking-[.15em] text-[#81796E]">
                  <span>{pathway.number} / 03</span>
                  <span className="pathway-arrow opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><ArrowUpRight /></span>
                </span>
                <span>
                  <span className="eyebrow mb-3 block text-[#80674F]">{pathway.eyebrow}</span>
                  <span className="flex items-end justify-between gap-3 font-serif text-[1.65rem] leading-tight tracking-[-.045em] sm:text-[1.8rem]">
                    {pathway.title}<span aria-hidden="true" className="pathway-arrow translate-y-1 text-[#B89B7A] opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"><ArrowUpRight /></span>
                  </span>
                  <span className="mt-3 block max-w-[300px] text-sm leading-6 text-[#6D685F]">{pathway.description}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-work-title" className="reveal-on-scroll concentric-section mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
          <div>
            <p className="eyebrow mb-3 text-[#80674F]">A place to begin</p>
            <h2 id="selected-work-title" className="section-title font-serif">Selected work.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#6D685F]">A small selection of conversations and writing. Visit each library to explore more.</p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          <section aria-labelledby="featured-podcasts-title">
            <div className="mb-5 flex items-center justify-between border-b border-[#E4DED5] pb-3">
              <h3 id="featured-podcasts-title" className="font-serif text-2xl tracking-[-.04em]">Podcasts</h3>
              <Link href="/podcasts" className="text-link inline-flex items-center gap-2">All podcasts <ArrowUpRight /></Link>
            </div>
            {selectedPodcasts.length ? (
              <div className="grid gap-3">
                {selectedPodcasts.map((podcast) => (
                  <Link key={podcast.slug} href={`/podcasts/${podcast.slug}`} className="content-card group">
                    <span className="eyebrow text-[#80674F]">Conversation</span>
                    <span className="mt-2 flex items-center justify-between gap-4 font-serif text-xl tracking-[-.035em]">{podcast.title}<ArrowUpRight /></span>
                    <span className="mt-2 block text-sm leading-6 text-[#6D685F]">{podcast.summary}</span>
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
              <Link href="/writings" className="text-link inline-flex items-center gap-2">Explore the journal <ArrowUpRight /></Link>
            </div>
            {selectedWritings.length ? (
              <div className="grid gap-3">
                {selectedWritings.map((writing) => (
                  <Link key={writing.slug} href={`/writings/${writing.slug}`} className="content-card group">
                    <span className="eyebrow text-[#80674F]">Writing</span>
                    <span className="mt-2 flex items-center justify-between gap-4 font-serif text-xl tracking-[-.035em]">{writing.title}<ArrowUpRight /></span>
                    <span className="mt-2 block text-sm leading-6 text-[#6D685F]">{writing.summary}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState title="Writing previews will appear here." description="There are no published pieces to feature yet. Visit Writings & Thoughts to see when new work is added." href="/writings" linkLabel="Visit Writings & Thoughts" />
            )}
          </section>
        </div>
      </section>

      <section aria-labelledby="about-preview-title" className="border-t border-[#E4DED5] bg-[#1E1D1B] text-[#F6F5F0]">
        <div className="mx-auto grid max-w-[1440px] gap-7 px-5 py-14 sm:px-10 sm:py-16 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-20">
          <p className="eyebrow pt-2 text-[#D5C3AD]">A little about me</p>
          <div>
            <h2 id="about-preview-title" className="section-heading max-w-3xl font-serif">Curiosity is where it begins.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#C8C2B9]">This is a space for the conversations I host, the ideas I explore, and the writing that grows from both.</p>
            <Link href="/about" className="dark-text-link mt-7 inline-flex items-center gap-3">More about Umair <ArrowUpRight /></Link>
          </div>
        </div>
      </section>

      <section aria-label="Booking invitation" className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
        <p className="font-serif text-2xl tracking-[-.04em] sm:text-3xl">Have a conversation in mind?</p>
        <Link href="/book-me" className="nav-contact self-start sm:self-auto">Book a conversation <ArrowUpRight /></Link>
      </section>
    </main>
  );
}
