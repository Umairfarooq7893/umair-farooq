import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { UfMonogram } from "@/components/uf-monogram";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";

export const metadata = pageMetadata("Home", "Thoughtful conversations, podcasts, and perspectives from Umair Farooq.", "/");

const pathways = [
  { number: "01", eyebrow: "Listen", title: "Explore Podcasts", description: "Unhurried conversations about people, ideas, and the things that matter.", href: "/podcasts" },
  { number: "02", eyebrow: "Connect", title: "Book a Podcast", description: "Have a thoughtful conversation or guest invitation in mind? Let’s talk.", href: "/book-me" },
  { number: "03", eyebrow: "Read", title: "Writings & Thoughts", description: "Essays, reflections and perspectives on the ideas that linger after a conversation.", href: "/writings" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F5F0] text-[#1E1D1B]">
      <section id="home" aria-labelledby="hero-title" className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pb-14 pt-9 sm:px-10 sm:pb-20 lg:min-h-[680px] lg:grid-cols-[1.06fr_.94fr] lg:px-16 lg:py-20">
        <div className="relative z-[1]">
          <p className="eyebrow mb-8 sm:mb-10"><span aria-hidden="true" className="mr-3 inline-block h-px w-8 bg-[#B89B7A] align-middle" />A space for good questions</p>
          <h1 id="hero-title" className="max-w-[12ch] font-serif text-[clamp(3.25rem,10vw,8rem)] leading-[.88] tracking-[-.07em]">Umair Farooq</h1>
          <div className="hero-intro mt-8 max-w-[470px] border-l border-[#D5C3AD] pl-5 sm:mt-10 sm:pl-7">
            <p>I’m a host, writer, and curious mind drawn to the stories behind the people and ideas shaping our world.</p>
            <p className="mt-2">Here, thoughtful conversations find room to breathe.</p>
          </div>
          <p className="mt-8 text-[10px] font-semibold uppercase tracking-[.2em] text-[#80674F]">Listen <span className="px-2 text-[#B89B7A]">/</span> Read <span className="px-2 text-[#B89B7A]">/</span> Reflect</p>
        </div>
        <div className="grid gap-4">
          <UfMonogram />
          <p className="eyebrow text-right text-[#80674F]">The conversation <span className="text-[#B89B7A]">starts here.</span></p>
        </div>
      </section>

      <section aria-labelledby="pathways-title" className="border-y border-[#E4DED5] bg-[#EEEAE2]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="mb-8 sm:mb-10"><p className="eyebrow mb-3">A few ways in</p><h2 id="pathways-title" className="section-title font-serif">Stay a while.</h2></div>
          <div className="pathway-grid grid grid-cols-1 gap-px bg-[#D5CFC5] sm:grid-cols-2 lg:grid-cols-3">
            {pathways.map((item) => <Link key={item.number} href={item.href} className="pathway-card group flex flex-col justify-between bg-[#F6F5F0] p-6 sm:p-8"><span className="flex justify-between text-[10px] tracking-[.15em] text-[#81796E]">{item.number} / 03<ArrowUpRight /></span><span><span className="eyebrow mb-3 block text-[#80674F]">{item.eyebrow}</span><span className="block font-serif text-[1.65rem] leading-tight tracking-[-.045em] sm:text-[1.8rem]">{item.title}</span><span className="mt-3 block max-w-[300px] text-sm leading-6 text-[#6D685F]">{item.description}</span></span></Link>)}
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="selected-work-title" className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-10 sm:py-20 md:grid-cols-2 lg:px-16 lg:py-24">
        <h2 id="selected-work-title" className="sr-only">Selected work</h2>
        <Suspense fallback={<p className="text-sm leading-6 text-[#6D685F]">Loading recent work...</p>}>
          <SelectedWork />
        </Suspense>
      </section>

      <section id="about" aria-labelledby="about-preview-title" className="border-y border-[#E4DED5] bg-[#1E1D1B] text-[#F6F5F0]"><div className="mx-auto grid max-w-[1440px] gap-7 px-5 py-14 sm:px-10 sm:py-16 md:grid-cols-[.55fr_1fr] lg:px-16 lg:py-20"><p className="eyebrow pt-2 text-[#D5C3AD]">A little about me</p><div><h2 id="about-preview-title" className="section-heading max-w-3xl font-serif">Curiosity is where it begins.</h2><p className="mt-5 max-w-xl text-base leading-7 text-[#C8C2B9]">This is a space for the conversations I host, the ideas I explore, and the writing that grows from both.</p><Link href="/about" className="dark-text-link mt-7 inline-flex items-center gap-3">More about Umair <ArrowUpRight /></Link></div></div></section>
      <section id="contact" aria-label="Booking invitation" className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16"><p className="font-serif text-2xl tracking-[-.04em] sm:text-3xl">Have a conversation in mind?</p><Link href="/book-me" className="nav-contact self-start sm:self-auto">Let’s talk <ArrowUpRight /></Link></section>
    </main>
  );
}

async function SelectedWork() {
  await connection();
  const supabase = await createClient();
  const [podcastsResult, writingsResult] = await Promise.all([
    supabase.from("podcasts").select("id, title, description").eq("published", true).order("created_at", { ascending: false }).limit(2),
    supabase.from("writings").select("id, title, content").eq("published", true).order("created_at", { ascending: false }).limit(2),
  ]);
  const selectedPodcasts = podcastsResult.data ?? [];
  const selectedWritings = writingsResult.data ?? [];

  return (
    <>
      <section aria-labelledby="featured-podcasts-title">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DED5] pb-3">
          <h2 id="featured-podcasts-title" className="font-serif text-3xl tracking-[-.04em]">Listen</h2>
          <Link href="/podcasts" className="text-link inline-flex items-center gap-2">Explore Podcasts <ArrowUpRight /></Link>
        </div>
        {podcastsResult.error ? (
          <p className="border-y border-[#D8D0C4] py-5 text-sm leading-6 text-[#6D685F]" role="alert">Podcasts could not be loaded right now. Please try again later.</p>
        ) : selectedPodcasts.length ? (
          selectedPodcasts.map((item) => <Link key={item.id} href={`/podcasts/${item.id}`} className="content-card group"><span className="eyebrow text-[#80674F]">Conversation</span><span className="mt-2 flex justify-between gap-4 font-serif text-xl">{item.title}<ArrowUpRight /></span><span className="mt-2 block text-sm leading-6 text-[#6D685F]">{item.description}</span></Link>)
        ) : (
          <EmptyState title="The first conversation is on its way." description="There are no published podcast entries to preview yet." href="/podcasts" linkLabel="Visit podcast library" />
        )}
      </section>

      <section aria-labelledby="featured-writings-title">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DED5] pb-3">
          <h2 id="featured-writings-title" className="font-serif text-3xl tracking-[-.04em]">Read</h2>
          <Link href="/writings" className="text-link inline-flex items-center gap-2">Writings &amp; Thoughts <ArrowUpRight /></Link>
        </div>
        {writingsResult.error ? (
          <p className="border-y border-[#D8D0C4] py-5 text-sm leading-6 text-[#6D685F]" role="alert">Writings could not be loaded right now. Please try again later.</p>
        ) : selectedWritings.length ? (
          selectedWritings.map((item) => <Link key={item.id} href={`/writings/${item.id}`} className="content-card group"><span className="eyebrow text-[#80674F]">Writing</span><span className="mt-2 flex justify-between gap-4 font-serif text-xl">{item.title}<ArrowUpRight /></span><span className="mt-2 block text-sm leading-6 text-[#6D685F]">{item.content.length > 180 ? `${item.content.slice(0, 180)}…` : item.content}</span></Link>)
        ) : (
          <EmptyState title="Writing previews will appear here." description="Visit Writings & Thoughts to see when new work is added." href="/writings" linkLabel="Visit Writings & Thoughts" />
        )}
      </section>
    </>
  );
}
