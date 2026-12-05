import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { InstagramHighlights } from "@/components/instagram-highlights";
import { UfMonogram } from "@/components/uf-monogram";
import { podcasts, type Podcast } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Home", "Thoughtful conversations, podcasts, and perspectives from Umair Farooq.", "/");

const featuredPodcast = podcasts.find((episode) => episode.featured) ?? podcasts[0];
const latestPodcasts = podcasts.slice(0, 2);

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

      {featuredPodcast ? <FeaturedConversation episode={featuredPodcast} /> : null}

      <section id="work" aria-labelledby="selected-work-title" className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-10 sm:py-20 md:grid-cols-2 lg:px-16 lg:py-24">
        <h2 id="selected-work-title" className="sr-only">Selected work</h2>
        <SelectedWork podcasts={latestPodcasts} />
      </section>

      <section id="about" aria-labelledby="about-preview-title" className="border-y border-[#E4DED5] bg-[#1E1D1B] text-[#F6F5F0]"><div className="mx-auto grid max-w-[1440px] gap-7 px-5 py-14 sm:px-10 sm:py-16 md:grid-cols-[.55fr_1fr] lg:px-16 lg:py-20"><p className="eyebrow pt-2 text-[#D5C3AD]">A little about me</p><div><h2 id="about-preview-title" className="section-heading max-w-3xl font-serif">Curiosity is where it begins.</h2><p className="mt-5 max-w-xl text-base leading-7 text-[#C8C2B9]">This is a space for the conversations I host, the ideas I explore, and the writing that grows from both.</p><Link href="/about" className="dark-text-link mt-7 inline-flex items-center gap-3">More about Umair <ArrowUpRight /></Link></div></div></section>
      <div className="border-y border-[#E4DED5] bg-[#EEEAE2]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <InstagramHighlights />
        </div>
      </div>
      <section id="contact" aria-label="Booking invitation" className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16"><p className="font-serif text-2xl tracking-[-.04em] sm:text-3xl">Have a conversation in mind?</p><Link href="/book-me" className="nav-contact self-start sm:self-auto">Let’s talk <ArrowUpRight /></Link></section>
    </main>
  );
}

function PodcastThumbnail({ episode, sizes }: { episode: Podcast; sizes: string }) {
  return episode.youtubeVideoId ? (
    <Image
      src={`https://img.youtube.com/vi/${episode.youtubeVideoId}/hqdefault.jpg`}
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
    />
  ) : (
    <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-serif text-5xl tracking-[-.12em] text-[#D5C3AD]">
      UF
    </span>
  );
}

function FeaturedConversation({ episode }: { episode: Podcast }) {
  const episodeHref = `/podcasts/${episode.slug}`;

  return (
    <section aria-labelledby="featured-conversation-title" className="bg-[#1E1D1B] text-[#F6F5F0]">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-5 py-14 sm:px-10 sm:py-16 md:grid-cols-2 lg:gap-14 lg:px-16 lg:py-20">
        <Link href={episodeHref} aria-label={`View featured episode: ${episode.title}`} className="group relative block aspect-video overflow-hidden bg-[#302D29]">
          <PodcastThumbnail episode={episode} sizes="(max-width: 767px) 100vw, 50vw" />
          <span aria-hidden="true" className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/15 motion-reduce:transition-none" />
        </Link>
        <div>
          <p className="eyebrow mb-4 text-[#D5C3AD]">Featured conversation <span aria-hidden="true" className="px-2 text-[#B89B7A]">/</span> Latest episode</p>
          <h2 id="featured-conversation-title" className="max-w-3xl font-serif text-3xl leading-[1.06] tracking-[-.05em] sm:text-4xl lg:text-5xl">
            <Link href={episodeHref} className="transition-colors hover:text-[#D5C3AD] motion-reduce:transition-none">{episode.title}</Link>
          </h2>
          {episode.guest ? <p className="mt-4 text-sm font-medium text-[#E1D9CE]">With {episode.guest}</p> : null}
          <p className="mt-5 line-clamp-4 max-w-2xl text-sm leading-6 text-[#C8C2B9]">{episode.summary}</p>
          <Link href={episodeHref} className="dark-text-link mt-7 inline-flex items-center gap-3">
            View episode <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SelectedWork({ podcasts: selectedPodcasts }: { podcasts: Podcast[] }) {

  return (
    <>
      <section aria-labelledby="featured-podcasts-title">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DED5] pb-3">
          <h2 id="featured-podcasts-title" className="font-serif text-3xl tracking-[-.04em]">Listen</h2>
          <Link href="/podcasts" className="text-link inline-flex items-center gap-2">Explore Podcasts <ArrowUpRight /></Link>
        </div>
        <div className="content-list">
          {selectedPodcasts.map((episode) => (
            <Link key={episode.slug} href={`/podcasts/${episode.slug}`} className="content-card group">
              <span className="relative mb-4 block aspect-video overflow-hidden bg-[#1E1D1B]">
                <PodcastThumbnail episode={episode} sizes="(max-width: 767px) 100vw, 45vw" />
              </span>
              <span className="eyebrow text-[#80674F]">Conversation</span>
              <span className="mt-2 flex items-start justify-between gap-4 font-serif text-xl leading-tight">
                {episode.title}<ArrowUpRight />
              </span>
              {episode.guest ? <span className="mt-2 block text-sm leading-6 text-[#6D685F]">With {episode.guest}</span> : null}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-writings-title">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DED5] pb-3">
          <h2 id="featured-writings-title" className="font-serif text-3xl tracking-[-.04em]">Read</h2>
          <Link href="/writings" className="text-link inline-flex items-center gap-2">Writings &amp; Thoughts <ArrowUpRight /></Link>
        </div>
        <EmptyState title="My first essay is on its way." description="I’m shaping the first piece for Writings & Thoughts. Check back soon." />
      </section>
    </>
  );
}
