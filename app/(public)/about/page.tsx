import Image from "next/image";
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
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About", "Discover why Umair Farooq built a platform for meaningful stories, ideas, and conversations.", "/about");

const instagramProfileUrl = "https://www.instagram.com/mir_umair_farooq/";

const focusAreas = [
  { name: "Leadership", icon: FaUserTie, className: "border-[#EBC7D1] bg-[#F9E4EA] text-[#803248]", labelClass: "font-semibold tracking-tight" },
  { name: "Technology", icon: FaMicrochip, className: "border-[#BDD7F4] bg-[#E3F0FF] text-[#1E4F91]", labelClass: "font-bold uppercase tracking-[.08em]" },
  { name: "Society", icon: FaGlobe, className: "border-[#B8DEC8] bg-[#E2F3E8] text-[#286344]", labelClass: "font-medium italic" },
  { name: "Education", icon: FaGraduationCap, className: "border-[#D5C4EF] bg-[#F0E8FC] text-[#5E3B91]", labelClass: "font-serif font-semibold" },
  { name: "Entrepreneurship", icon: FaRocket, className: "border-[#F0CF9F] bg-[#FFF0D8] text-[#8D4F13]", labelClass: "font-extrabold tracking-tight" },
];

const instagramHighlights = [
  { number: "01", title: "A moment from the mic", gradient: "from-[#172A46] via-[#37576D] to-[#B89B7A]" },
  { number: "02", title: "Ideas in motion", gradient: "from-[#5B3246] via-[#A45A70] to-[#E3A978]" },
  { number: "03", title: "Stories worth sharing", gradient: "from-[#164A3A] via-[#478069] to-[#C7B197]" },
  { number: "04", title: "Behind the conversation", gradient: "from-[#38304A] via-[#645783] to-[#CE9D70]" },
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

export default function AboutPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <section aria-labelledby="about-title" className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div className="flex flex-col justify-center py-4 lg:py-10">
            <p className="eyebrow mb-6 text-[#80674F]">About Umair <span className="px-2">/</span> Stories &amp; ideas</p>
            <h1 id="about-title" className="max-w-[10ch] font-serif text-[clamp(3.5rem,6.8vw,7rem)] leading-[.92] tracking-[-.07em] text-[#1E1D1B]">
              Curiosity is where it begins.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#5D5851] sm:text-lg sm:leading-8">
              I’m Umair Farooq — a host, writer, and curious mind driven by a deep interest in people, ideas, and the stories that shape our world.
            </p>
            <p className="mt-8 font-serif text-lg italic text-[#80674F]">Host <span className="px-2 text-[#B89B7A]">/</span> Writer <span className="px-2 text-[#B89B7A]">/</span> Curious mind</p>
          </div>

          <figure className="relative mx-auto aspect-[3/4] w-full max-w-[620px] overflow-hidden rounded-2xl border border-[#B89B7A]/50 bg-[#D5C3AD] p-2 shadow-[0_24px_60px_rgba(54,43,32,0.12)] lg:mx-0 lg:justify-self-end">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#D5C3AD]">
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

        <section aria-labelledby="focus-title" className="mt-24 rounded-3xl border border-[#D5C3AD]/80 bg-[#EEEAE1] p-6 sm:mt-32 sm:p-10 lg:mt-40 lg:p-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-[#80674F]">At a glance</p>
              <h2 id="focus-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Focus areas</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#6D685F] sm:text-right">Ideas and perspectives that keep the conversation moving.</p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {focusAreas.map((area) => {
              const Icon = area.icon;

              return (
                <li key={area.name} className={`flex min-h-16 items-center gap-3 rounded-full border px-4 py-3 ${area.className}`}>
                  <Icon aria-hidden="true" className="size-5 shrink-0" />
                  <span className={`text-sm ${area.labelClass}`}>{area.name}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="journey-title" className="mt-24 grid gap-8 sm:mt-32 lg:grid-cols-[.55fr_1.45fr] lg:gap-16">
          <div>
            <p className="eyebrow text-[#80674F]">01 <span className="px-2">/</span> The journey</p>
            <h2 id="journey-title" className="mt-4 font-serif text-4xl tracking-[-.05em] text-[#1E1D1B] sm:text-5xl">Why I started</h2>
          </div>
          <blockquote className="relative max-w-4xl border-l-2 border-[#B89B7A] pl-6 sm:pl-10">
            <span aria-hidden="true" className="-ml-2 block h-12 font-serif text-7xl leading-[.8] text-[#B89B7A]">“</span>
            <div className="space-y-6 text-base leading-7 text-[#514D46] sm:text-lg sm:leading-8">
              <p>I started this platform with a simple thought: there are countless stories worth telling, ideas worth exploring, and perspectives worth sharing, yet many of them never find the right space or audience.</p>
              <p>I wanted to create a space that goes beyond ordinary conversations — a place where people from different walks of life can share their journeys, experiences, challenges, and ideas. From entrepreneurs and business leaders to educators, professionals, and individuals creating change, I believe everyone has something valuable to contribute.</p>
            </div>
          </blockquote>
        </section>

        <section aria-labelledby="mission-title" className="mt-24 grid gap-8 rounded-3xl bg-[#172A46] px-6 py-10 sm:mt-32 sm:px-10 sm:py-14 lg:mt-40 lg:grid-cols-[.55fr_1.45fr] lg:gap-16 lg:px-16 lg:py-20">
          <div>
            <p className="eyebrow text-[#D5C3AD]">02 <span className="px-2">/</span> The mission</p>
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

        <section aria-labelledby="vision-title" className="mt-24 grid gap-8 border-y border-[#D5C3AD] py-16 sm:mt-32 sm:py-24 lg:grid-cols-[.55fr_1.45fr] lg:gap-16 lg:py-28">
          <div>
            <p className="eyebrow text-[#80674F]">03 <span className="px-2">/</span> The vision</p>
            <h2 id="vision-title" className="mt-4 max-w-[10ch] font-serif text-4xl tracking-[-.05em] text-[#1E1D1B] sm:text-5xl">What I hope to build</h2>
          </div>
          <div className="max-w-4xl">
            <p className="font-serif text-2xl leading-snug tracking-[-.025em] text-[#302D29] sm:text-3xl">
              I envision this platform growing into a space for conversations, knowledge, research, creativity, and collaboration — where curiosity leads to learning, ideas lead to action, and stories connect people.
            </p>
            <p className="mt-6 text-base leading-7 text-[#5D5851] sm:text-lg sm:leading-8">
              I&apos;m still learning, building, and figuring things out along the way. But the purpose remains simple: to give meaningful stories a voice and meaningful ideas a place to grow.
            </p>
          </div>
        </section>

        <section aria-labelledby="instagram-highlights-title" className="mt-24 sm:mt-32 lg:mt-40">
          <div className="mb-8 flex flex-col gap-3 border-b border-[#D5C3AD] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-[#80674F]">A little more in motion</p>
              <h2 id="instagram-highlights-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Instagram highlights</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6D685F] sm:text-right">Reel preview placeholders for now. Each card opens Instagram until you add its Reel link.</p>
          </div>
          <ul aria-label="Instagram Reel highlights" className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5">
            {instagramHighlights.map((highlight) => (
              <li key={highlight.number} className="w-[min(76vw,260px)] shrink-0 snap-start">
                <a
                  aria-label={`Open Instagram for ${highlight.title}`}
                  className={`group relative block aspect-[9/16] overflow-hidden rounded-2xl bg-gradient-to-br ${highlight.gradient} p-6 text-[#F6F5F0] shadow-[0_18px_45px_rgba(54,43,32,0.14)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_24px_55px_rgba(54,43,32,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F] motion-reduce:transition-none`}
                  href={instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-125 motion-reduce:transition-none" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/5" />
                  <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white/15 text-white opacity-100 backdrop-blur-sm transition-opacity md:opacity-0 md:group-hover:opacity-100">
                    <FaInstagram aria-hidden="true" className="size-5" />
                  </span>
                  <span className="relative flex h-full flex-col justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/80">Reel / {highlight.number}</span>
                    <span>
                      <span className="mb-3 block h-px w-10 bg-white/70" />
                      <span className="block max-w-[12ch] font-serif text-3xl leading-tight tracking-[-.04em] text-[#F6F5F0]">{highlight.title}</span>
                      <span className="mt-4 block text-[10px] font-semibold uppercase tracking-[.16em] text-white/75">View on Instagram</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="social-title" className="mt-24 sm:mt-32 lg:mt-40">
          <div className="mb-8 flex flex-col gap-3 border-b border-[#D5C3AD] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-[#80674F]">Beyond the page</p>
              <h2 id="social-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Continue the conversation</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6D685F] sm:text-right">Follow along for new stories, ideas, and conversations.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[#D5C3AD]/80 bg-[#F8F6F1] p-5 transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_40px_rgba(54,43,32,0.10)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F] motion-reduce:transition-none sm:p-6"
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
                    <ArrowUpRight className="h-4 w-4 text-[#8A8176] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-serif text-2xl tracking-[-.035em] text-[#1E1D1B]">{social.name}</h3>
                    <p className="mt-1 text-sm text-[#6D685F]">{social.detail}</p>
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
