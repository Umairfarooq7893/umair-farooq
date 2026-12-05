import Image from "next/image";
import Link from "next/link";
import { InstagramHighlights } from "@/components/instagram-highlights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About", "About Umair Farooq and the conversations, ideas, and writing collected here.");

export default function AboutPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <section aria-labelledby="about-title" className="grid items-center gap-10 lg:grid-cols-[1.06fr_.94fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-5 text-[#80674F]">About Umair Farooq</p>
            <h1 id="about-title" className="page-title max-w-[12ch] font-serif">Curiosity is where it begins.</h1>
            <p className="page-description mt-6 max-w-2xl">I’m a host, writer, and curious mind drawn to the stories behind the people and ideas shaping our world.</p>
            <div aria-label="About Umair Farooq" className="about-content mt-10 grid gap-5">
              <p className="about-lead font-serif">Here, thoughtful conversations find room to breathe.</p>
              <p className="page-description max-w-2xl">This is a space for the conversations I host, the ideas I explore, and the writing that grows from both.</p>
            </div>
          </div>

          <figure className="relative mx-auto mt-2 aspect-[3/4] w-full max-w-[560px] overflow-hidden rounded-2xl border border-[#B89B7A]/50 bg-[#D5C3AD] p-2 shadow-[0_24px_60px_rgba(54,43,32,0.12)] lg:mt-0 lg:justify-self-end">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#D5C3AD]">
              <Image
                src="/mypotrait2.jpg.jpeg"
                alt="Umair Farooq seated at his desk"
                fill
                sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(100vw - 5rem), (max-width: 1439px) 45vw, 560px"
                preload
                className="object-contain object-top"
              />
            </div>
          </figure>
        </section>

        <div className="mt-20 sm:mt-28 lg:mt-36">
          <div className="mb-8 flex items-end justify-between border-b border-[#D5C3AD] pb-4 sm:mb-12">
            <p className="eyebrow text-[#80674F]">A little more about me</p>
            <span className="hidden text-[0.65rem] uppercase tracking-[.18em] text-[#8A8176] sm:block">The person behind the platform</span>
          </div>

          <div className="divide-y divide-[#D5C3AD]/75">
            <section aria-labelledby="journey-title" className="grid gap-5 py-9 sm:py-12 md:grid-cols-[.42fr_1fr] md:gap-12 lg:gap-20 lg:py-16">
              <div>
                <p className="eyebrow text-[#80674F]">01 <span className="px-2">/</span> The beginning</p>
                <h2 id="journey-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">The journey so far</h2>
              </div>
              <div className="max-w-2xl space-y-5">
                <p className="text-base leading-7 text-[#514D46] sm:text-lg sm:leading-8">I’m a host and writer, drawn to the stories behind the people and ideas shaping our world.</p>
                <p className="border-l border-[#B89B7A] bg-[#EEEAE1]/70 px-5 py-4 text-sm leading-6 text-[#6D685F] sm:px-6">
                  <span className="mb-1 block text-[0.62rem] font-medium uppercase tracking-[.16em] text-[#80674F]">Editable placeholder</span>
                  Add a brief account of your personal journey and the experiences that brought you to this work.
                </p>
              </div>
            </section>

            <section aria-labelledby="podcasting-title" className="grid gap-5 py-9 sm:py-12 md:grid-cols-[.42fr_1fr] md:gap-12 lg:gap-20 lg:py-16">
              <div>
                <p className="eyebrow text-[#80674F]">02 <span className="px-2">/</span> The conversations</p>
                <h2 id="podcasting-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Making room to listen</h2>
              </div>
              <div className="max-w-2xl space-y-5">
                <p className="font-serif text-2xl leading-snug tracking-[-.025em] text-[#302D29] sm:text-3xl">Thoughtful conversations find room to breathe.</p>
                <p className="text-sm leading-7 text-[#6D685F] sm:text-base sm:leading-8">I host conversations about the people and ideas shaping our world, making space for the stories behind them.</p>
                <p className="border-l border-[#B89B7A] bg-[#EEEAE1]/70 px-5 py-4 text-sm leading-6 text-[#6D685F] sm:px-6">
                  <span className="mb-1 block text-[0.62rem] font-medium uppercase tracking-[.16em] text-[#80674F]">Editable placeholder</span>
                  Add what first drew you to podcasting or a meaningful detail about how you approach a conversation.
                </p>
              </div>
            </section>

            <section aria-labelledby="curiosity-title" className="grid gap-5 py-9 sm:py-12 md:grid-cols-[.42fr_1fr] md:gap-12 lg:gap-20 lg:py-16">
              <div>
                <p className="eyebrow text-[#80674F]">03 <span className="px-2">/</span> Open questions</p>
                <h2 id="curiosity-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">What I’m curious about</h2>
              </div>
              <div className="max-w-2xl space-y-5">
                <p className="text-base leading-7 text-[#514D46] sm:text-lg sm:leading-8">I’m interested in the stories behind people and ideas, and in the questions that help us see them more clearly.</p>
                <p className="border-l border-[#B89B7A] bg-[#EEEAE1]/70 px-5 py-4 text-sm leading-6 text-[#6D685F] sm:px-6">
                  <span className="mb-1 block text-[0.62rem] font-medium uppercase tracking-[.16em] text-[#80674F]">Editable placeholder</span>
                  Add the subjects, questions, and fields you find yourself returning to.
                </p>
              </div>
            </section>

            <section aria-labelledby="initiatives-title" className="grid gap-5 py-9 sm:py-12 md:grid-cols-[.42fr_1fr] md:gap-12 lg:gap-20 lg:py-16">
              <div>
                <p className="eyebrow text-[#80674F]">04 <span className="px-2">/</span> Work in progress</p>
                <h2 id="initiatives-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Initiatives &amp; collaborations</h2>
              </div>
              <div className="max-w-2xl">
                <p className="border-l border-[#B89B7A] bg-[#EEEAE1]/70 px-5 py-4 text-sm leading-6 text-[#6D685F] sm:px-6">
                  <span className="mb-1 block text-[0.62rem] font-medium uppercase tracking-[.16em] text-[#80674F]">Editable placeholder</span>
                  Add verified initiatives, projects, or collaborations here when you’re ready to share them.
                </p>
              </div>
            </section>

            <section aria-labelledby="motivation-title" className="-mx-5 grid gap-6 border border-[#D5C3AD]/20 bg-[#1E1D1B] px-6 py-9 sm:-mx-0 sm:px-9 sm:py-12 md:grid-cols-[.42fr_1fr] md:gap-12 lg:gap-20 lg:px-12 lg:py-16">
              <div>
                <p className="eyebrow text-[#D5C3AD]">05 <span className="px-2">/</span> The reason</p>
                <h2 id="motivation-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#F6F5F0] sm:text-4xl">What keeps me asking</h2>
              </div>
              <div className="max-w-2xl space-y-5">
                <p className="font-serif text-2xl leading-snug tracking-[-.025em] text-[#F6F5F0] sm:text-3xl">Curiosity is where it begins.</p>
                <p className="text-sm leading-7 text-[#D4CEC5] sm:text-base sm:leading-8">This is a space for the conversations I host, the ideas I explore, and the writing that grows from both.</p>
                <p className="border-l border-[#B89B7A] bg-white/[.06] px-5 py-4 text-sm leading-6 text-[#D4CEC5] sm:px-6">
                  <span className="mb-1 block text-[0.62rem] font-medium uppercase tracking-[.16em] text-[#D5C3AD]">Editable placeholder</span>
                  Add what motivates you and what you hope to contribute through this work.
                </p>
              </div>
            </section>
          </div>

          <InstagramHighlights />

          <section aria-labelledby="connect-title" className="mt-12 flex flex-col gap-6 border-t border-[#D5C3AD] py-10 sm:mt-16 sm:flex-row sm:items-end sm:justify-between sm:py-14">
            <div className="max-w-2xl">
              <p className="eyebrow text-[#80674F]">Continue the conversation</p>
              <h2 id="connect-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Have a conversation in mind?</h2>
              <p className="mt-4 text-sm leading-7 text-[#6D685F] sm:text-base">I’d be glad to hear from you.</p>
            </div>
            <Link href="/book-me" className="nav-contact inline-flex min-h-12 items-center justify-center self-start sm:self-auto">Get in touch <span aria-hidden="true" className="ml-3">↗</span></Link>
          </section>
        </div>
      </div>
    </main>
  );
}
