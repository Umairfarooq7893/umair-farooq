import { metric } from "@vercel/functions";
import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  FaGraduationCap,
  FaGlobe,
  FaInstagram,
  FaLinkedin,
  FaMicrochip,
  FaRocket,
  FaUserTie,
  FaYoutube,
} from "react-icons/fa6";
import { ArrowUpRight } from "@/components/icons";
import { InstagramHighlights } from "@/components/instagram-highlights";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import type { TimelineEntry } from "@/lib/timeline";

export const metadata = pageMetadata("About", "Discover why Umair Farooq built a platform for meaningful stories, ideas, and conversations.", "/about");

const instagramProfileUrl = "https://www.instagram.com/mir_umair_farooq/";

const focusAreas = [
  { name: "Leadership", icon: FaUserTie, className: "border-[#76562D] bg-[#261B0F] text-[#F0CC8C]", labelClass: "font-semibold tracking-tight" },
  { name: "Technology", icon: FaMicrochip, className: "border-[#6D4D27] bg-[#21180F] text-[#E6BE76]", labelClass: "font-bold" },
  { name: "Society", icon: FaGlobe, className: "border-[#5C4424] bg-[#21190F] text-[#DBC39A]", labelClass: "font-medium italic" },
  { name: "Education", icon: FaGraduationCap, className: "border-[#7A5A31] bg-[#2B1E10] text-[#F3D28F]", labelClass: "font-serif font-semibold" },
  { name: "Entrepreneurship", icon: FaRocket, className: "border-[#8A6330] bg-[#30200E] text-[#F5D99A]", labelClass: "font-extrabold tracking-tight" },
];

const socialLinks = [
  {
    name: "Instagram",
    detail: "@mir_umair_farooq",
    href: instagramProfileUrl,
    icon: FaInstagram,
    iconColor: "#FFFFFF",
    iconBackground: "linear-gradient(45deg, #FEDA75 0%, #FA7E1E 25%, #D62976 50%, #962FBF 75%, #4F5BD5 100%)",
  },
  {
    name: "LinkedIn",
    detail: "Umair Farooq",
    href: "https://www.linkedin.com/in/umair-farooq-5b9580380/",
    icon: FaLinkedin,
    iconColor: "#0A66C2",
    iconBackground: "#EAF2FA",
  },
  {
    name: "YouTube",
    detail: "@umairf313",
    href: "https://www.youtube.com/@umairf313",
    icon: FaYoutube,
    iconColor: "#FF0000",
    iconBackground: "#FCECEC",
  },
];

async function loadTimelineEntries() {
  await connection();
  const supabase = await createClient();
  const startedAt = performance.now();
  let outcome = "error";

  try {
    const result = await supabase
      .from("timeline")
      .select("id, year, title, description, display_order, created_at")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    outcome = result.error ? "error" : "success";
    return result;
  } finally {
    metric("timeline.fetch", 1, { outcome });
    metric("timeline.fetch.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
}

async function TimelineContent() {
  const { data, error } = await loadTimelineEntries();

  if (error) {
    return (
      <p
        className="border-y border-[#40352B] py-6 text-sm leading-7 text-[#CBB99F]"
        role="alert"
      >
        Timeline milestones could not be loaded right now. Please try again later.
      </p>
    );
  }

  const entries = (data ?? []) as TimelineEntry[];

  if (entries.length === 0) {
    return (
      <p className="border-l-2 border-[#D1AE78] pl-5 text-base leading-8 text-[#B8AEA0]">
        Milestones are being added. Check back soon.
      </p>
    );
  }

  return (
    <ol className="relative space-y-12 pl-8 sm:space-y-14 sm:pl-12">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-[7px] top-3 w-px bg-gradient-to-b from-[#D1AE78]/80 via-[#40352B] to-transparent"
      />
      {entries.map((entry) => (
        <li key={entry.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-8 top-2 flex size-4 items-center justify-center rounded-full border border-[#D1AE78] bg-[#0D0A08] ring-4 ring-[#0D0A08] sm:-left-12 sm:top-2.5"
          >
            <span className="size-1.5 rounded-full bg-[#D1AE78]" />
          </span>
          <div className="grid gap-2 md:grid-cols-[150px_1fr] md:items-baseline md:gap-10">
            <p className="font-serif text-3xl font-medium leading-none tracking-[-.04em] text-[#D1AE78] tabular-nums sm:text-4xl">
              {entry.year}
            </p>
            <div>
              <h3 className="font-serif text-2xl leading-snug tracking-[-.03em] text-white sm:text-3xl">
                {entry.title}
              </h3>
              <p className="mt-3 max-w-2xl whitespace-pre-line text-sm leading-7 text-[#B8AEA0] sm:text-base sm:leading-8">
                {entry.description}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function AboutPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <section aria-labelledby="about-title" className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div className="flex flex-col justify-center py-4 lg:py-10">
            <p className="eyebrow mb-6 text-[#D8BE9D]">About Umair <span className="px-2">/</span> Stories &amp; ideas</p>
            <h1 id="about-title" className="max-w-[10ch] font-serif text-[clamp(3.5rem,6.8vw,7rem)] leading-[.92] tracking-[-.07em] text-[#F3EEE6]">
              Curiosity is where it begins.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#D8C8B2] sm:text-lg sm:leading-8">
              I’m Umair Farooq — a host, writer, and curious mind driven by a deep interest in people, ideas, and the stories that shape our world.
            </p>
            <p className="mt-8 font-serif text-lg italic text-[#D8BE9D]">Host <span className="px-2 text-[#D8BE9D]">/</span> Writer <span className="px-2 text-[#D8BE9D]">/</span> Curious mind</p>
          </div>

          <figure className="relative mx-auto aspect-[3/4] w-full max-w-[620px] overflow-hidden rounded-2xl border border-[#C6A16D]/50 bg-[#17130F] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.36)] lg:mx-0 lg:justify-self-end">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#17130F]">
              <Image
                src="/mypotrait2.jpg.jpeg"
                alt="Umair Farooq seated at his desk"
                fill
                sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(100vw - 5rem), (max-width: 1439px) 48vw, 620px"
                preload
                className="object-cover object-top"
              />
            </div>
          </figure>
        </section>

        <section aria-labelledby="focus-title" className="mt-24 rounded-3xl border border-[#40352B] bg-[#17130F] p-6 sm:mt-32 sm:p-10 lg:mt-40 lg:p-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-[#D8BE9D]">At a glance</p>
              <h2 id="focus-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#F3EEE6] sm:text-4xl">Focus areas</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#CBB99F] sm:text-right">Ideas and perspectives that keep the conversation moving.</p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {focusAreas.map((area) => {
              const Icon = area.icon;

              return (
                <li key={area.name} className={`flex min-h-16 min-w-0 items-center gap-2 rounded-full border px-3 py-3 sm:gap-3 sm:px-4 ${area.className}`}>
                  <Icon aria-hidden="true" className="size-5 shrink-0" />
                  <span className={`min-w-0 break-words text-xs sm:text-sm ${area.labelClass}`}>{area.name}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="journey-title" className="mt-24 grid gap-8 sm:mt-32 lg:grid-cols-[.55fr_1.45fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[#D8BE9D]">01 <span className="px-2">/</span> The journey</p>
            <h2 id="journey-title" className="mt-4 font-serif text-4xl tracking-[-.05em] text-[#F3EEE6] sm:text-5xl">Why I started</h2>
          </div>
          <blockquote className="relative max-w-4xl border-l-2 border-[#C6A16D] pl-6 sm:pl-10">
            <span aria-hidden="true" className="-ml-2 block h-12 font-serif text-7xl leading-[.8] text-[#C6A16D]">“</span>
            <div className="space-y-6 text-base leading-7 text-[#E0D2BD] sm:text-lg sm:leading-8">
              <p>I started this platform with a simple thought: there are countless stories worth telling, ideas worth exploring, and perspectives worth sharing, yet many of them never find the right space or audience.</p>
              <p>I wanted to create a space that goes beyond ordinary conversations — a place where people from different walks of life can share their journeys, experiences, challenges, and ideas. From entrepreneurs and business leaders to educators, professionals, and individuals creating change, I believe everyone has something valuable to contribute.</p>
            </div>
          </blockquote>
        </section>

        <section aria-labelledby="mission-title" className="mt-24 grid gap-8 rounded-3xl bg-[#211A14] px-6 py-10 sm:mt-32 sm:px-10 sm:py-14 lg:mt-40 lg:grid-cols-[.55fr_1.45fr] lg:gap-16 lg:px-16 lg:py-20">
          <div>
            <p className="eyebrow text-[#D8BE9D]">02 <span className="px-2">/</span> The mission</p>
            <h2 id="mission-title" className="mt-4 font-serif text-4xl tracking-[-.05em] text-[#F6F5F0] sm:text-5xl">Meaningful voices, closer to people.</h2>
          </div>
          <div className="max-w-4xl">
            <blockquote className="mb-8 border-l-2 border-[#B89B7A] pl-5 font-serif text-2xl leading-snug tracking-[-.025em] text-[#F6F5F0] sm:pl-7 sm:text-3xl">
              I believe every person has a story worth hearing and every meaningful conversation has the potential to change a perspective.
            </blockquote>
            <div className="space-y-5 text-sm leading-7 text-[#D4CEC5] sm:text-base sm:leading-8">
              <p>My mission is to bring meaningful voices and ideas closer to people. Through conversations, storytelling, writing, and creative initiatives, I hope to make knowledge more accessible, encourage curiosity, challenge conventional thinking, and inspire people to look at the world differently.</p>
              <p>This platform is not just about the people behind the microphone. It&apos;s about the ideas they share, the experiences they bring, and the impact those conversations can create.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="vision-title" className="mt-24 grid gap-8 border-y border-[#40352B] py-16 sm:mt-32 sm:py-24 lg:grid-cols-[.55fr_1.45fr] lg:gap-16 lg:py-28">
          <div>
            <p className="eyebrow text-[#D8BE9D]">03 <span className="px-2">/</span> The vision</p>
            <h2 id="vision-title" className="mt-4 max-w-[10ch] font-serif text-4xl tracking-[-.05em] text-[#F3EEE6] sm:text-5xl">What I hope to build</h2>
          </div>
          <div className="max-w-4xl">
            <p className="font-serif text-2xl leading-snug tracking-[-.025em] text-[#F3EEE6] sm:text-3xl">
              I envision this platform growing into a space for conversations, knowledge, research, creativity, and collaboration — where curiosity leads to learning, ideas lead to action, and stories connect people.
            </p>
            <p className="mt-6 text-base leading-7 text-[#D8C8B2] sm:text-lg sm:leading-8">
              I&apos;m still learning, building, and figuring things out along the way. But the purpose remains simple: to give meaningful stories a voice and meaningful ideas a place to grow.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="timeline-title"
          className="mt-24 border-b border-[#40352B] pb-16 sm:mt-32 sm:pb-24 lg:pb-28"
        >
          <div className="mb-12 grid gap-4 lg:grid-cols-[.55fr_1.45fr] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow text-[#D1AE78]">
                04 <span className="px-2">/</span> The timeline
              </p>
              <h2
                id="timeline-title"
                className="mt-4 font-serif text-4xl tracking-[-.05em] text-white sm:text-5xl"
              >
                Milestones along the way
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-[#B8AEA0] sm:text-base">
              Key moments, chapters, and turning points that shaped this work.
            </p>
          </div>
          <Suspense
            fallback={
              <p className="animate-pulse text-sm text-[#B8AEA0]" role="status">
                Loading timeline…
              </p>
            }
          >
            <TimelineContent />
          </Suspense>
        </section>

        <Suspense
          fallback={null}
        >
          <InstagramHighlights className="mt-24 sm:mt-32 lg:mt-40" />
        </Suspense>

        <section aria-labelledby="social-title" className="mt-24 sm:mt-32 lg:mt-40">
          <div className="mb-8 flex flex-col gap-3 border-b border-[#40352B] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-[#D8BE9D]">Beyond the page</p>
              <h2 id="social-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#F3EEE6] sm:text-4xl">Continue the conversation</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#CBB99F] sm:text-right">Follow along for new stories, ideas, and conversations.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[#40352B] bg-[#17130F] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#C6A16D] hover:bg-[#211A14] hover:shadow-[0_16px_40px_rgba(0,0,0,0.36)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D] motion-reduce:transition-none sm:p-6"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="flex size-12 items-center justify-center rounded-full"
                      style={{ background: social.iconBackground }}
                    >
                      <Icon aria-hidden="true" className="size-5" focusable="false" style={{ color: social.iconColor }} />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#CBB99F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-serif text-2xl tracking-[-.035em] text-[#F3EEE6]">{social.name}</h3>
                    <p className="mt-1 text-sm text-[#CBB99F]">{social.detail}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
