function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0">
      <path d="M3.5 12.5 12 4m0 0H5m7 0v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0">
      <path d="M8 2.5v10m0 0 4-4m-4 4-4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const navigation = [
  { label: "Podcasts", href: "#podcasts" },
  { label: "Writings", href: "#writings" },
  { label: "Thoughts", href: "#thoughts" },
  { label: "About", href: "#about" },
];

const pathways = [
  {
    number: "01",
    eyebrow: "Listen",
    title: "Explore podcasts",
    description: "Unhurried conversations about people, ideas, and the things that matter.",
    href: "#podcasts",
  },
  {
    number: "02",
    eyebrow: "Connect",
    title: "Book a podcast",
    description: "Have a thoughtful conversation or guest invitation in mind? Let’s talk.",
    href: "#contact",
  },
  {
    number: "03",
    eyebrow: "Read",
    title: "Thoughts & writings",
    description: "Notes and reflections on the ideas that linger after the conversation ends.",
    href: "#writings",
  },
];

export default function Home() {
  return (
    <main id="home" className="min-h-screen overflow-hidden bg-[#F6F5F0] text-[#1E1D1B]">
      <header className="site-header mx-auto w-full max-w-[1440px] px-5 py-5 sm:px-10 sm:py-6 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 md:flex-nowrap">
          <a href="#home" aria-label="Umair Farooq, home" className="brand-mark font-serif">
            umair<span aria-hidden="true">.</span>
          </a>
          <nav aria-label="Main navigation" className="site-nav order-3 flex w-full items-center justify-between gap-3 border-t border-[#E5E0D8] pt-3 md:order-2 md:w-auto md:justify-start md:gap-7 md:border-0 md:pt-0 lg:gap-9">
            {navigation.map((item) => (
              <a key={item.href} className="nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="nav-contact order-2 md:order-3" href="#contact">
            Let’s talk <ArrowUpRight />
          </a>
        </div>
      </header>

      <section aria-labelledby="hero-title" className="hero-section mx-auto grid w-full max-w-[1440px] grid-cols-1 px-5 pb-14 sm:px-10 sm:pb-20 lg:min-h-[740px] lg:grid-cols-[1.06fr_.94fr] lg:items-center lg:px-16 lg:pb-20">
        <div className="hero-copy relative z-[1] pt-9 sm:pt-12 lg:py-20">
          <p className="eyebrow mb-8 sm:mb-10">
            <span aria-hidden="true" className="mr-3 inline-block h-px w-8 bg-[#B89B7A] align-middle" />
            A space for good questions
          </p>
          <h1 id="hero-title" className="hero-title max-w-[900px] font-serif">
            Umair<br />Farooq<span aria-hidden="true" className="text-[#B89B7A]">.</span>
          </h1>
          <div className="hero-intro mt-9 max-w-[470px] border-l border-[#D5C3AD] pl-5 sm:mt-11 sm:pl-7">
            <p>I’m a host, writer, and curious mind drawn to the stories behind the people and ideas shaping our world.</p>
            <p className="mt-2">Here, thoughtful conversations find room to breathe.</p>
          </div>
          <a href="#explore" className="text-link mt-8 inline-flex items-center gap-3">
            Find your way around <ArrowDown />
          </a>
        </div>

        <div className="editorial-art relative mx-auto mt-10 aspect-[1.12] w-full max-w-[620px] sm:mt-12 lg:mt-0 lg:aspect-[.88] lg:max-w-none lg:justify-self-end" role="img" aria-label="Warm beige monogram artwork with concentric rings and the initials UF">
          <div className="art-caption absolute left-6 top-6 z-[1] sm:left-9 sm:top-9">
            <span className="eyebrow text-[#5E554B]">The conversation</span>
            <span className="mt-2 block font-serif text-2xl tracking-[-.04em] text-[#29241E]">starts here.</span>
          </div>
          <div aria-hidden="true" className="art-ring art-ring-one" />
          <div aria-hidden="true" className="art-ring art-ring-two" />
          <div aria-hidden="true" className="art-ring art-ring-three" />
          <div aria-hidden="true" className="art-disc"><span>UF</span></div>
          <div className="art-note absolute bottom-6 right-6 z-[1] text-right sm:bottom-9 sm:right-9">
            <span className="eyebrow text-[#5E554B]">Listen · Read · Reflect</span>
            <span className="mt-2 block text-[10px] uppercase tracking-[.18em] text-[#756C62]">Ideas worth staying with</span>
          </div>
          <span aria-hidden="true" className="art-index absolute bottom-6 left-6 text-[10px] tracking-[.15em] text-[#756C62] sm:bottom-9 sm:left-9">01 — 03</span>
        </div>
      </section>

      <section id="explore" aria-labelledby="pathways-title" className="scroll-mt-8 border-y border-[#E4DED5] bg-[#EEEAE2]">
        <div className="section-shell mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="mb-9 flex items-end justify-between gap-6 sm:mb-12">
            <div>
              <p className="eyebrow mb-3">A few ways in</p>
              <h2 id="pathways-title" className="section-title font-serif">Stay a while.</h2>
            </div>
            <span className="hidden pb-2 text-xs text-[#756E64] sm:block">Choose what speaks to you</span>
          </div>
          <div className="pathway-grid grid grid-cols-1 gap-px bg-[#D5CFC5] sm:grid-cols-2 lg:grid-cols-3">
            {pathways.map((pathway) => (
              <a key={pathway.number} href={pathway.href} className="pathway-card group flex min-h-[210px] flex-col justify-between bg-[#F6F5F0] p-6 sm:min-h-[235px] sm:p-8">
                <span className="flex items-center justify-between text-[10px] tracking-[.15em] text-[#81796E]">
                  <span>{pathway.number} / 03</span>
                  <span className="pathway-arrow opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><ArrowUpRight /></span>
                </span>
                <span>
                  <span className="eyebrow mb-3 block text-[#9A8062]">{pathway.eyebrow}</span>
                  <span className="flex items-end justify-between gap-3 font-serif text-[1.65rem] leading-tight tracking-[-.045em] sm:text-[1.8rem]">
                    {pathway.title}<span aria-hidden="true" className="pathway-arrow translate-y-1 text-[#B89B7A] opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"><ArrowUpRight /></span>
                  </span>
                  <span className="mt-3 block max-w-[300px] text-sm leading-6 text-[#6D685F]">{pathway.description}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="podcasts" aria-labelledby="podcasts-title" className="scroll-mt-8 border-b border-[#E4DED5] bg-[#F6F5F0]">
        <div className="content-section mx-auto grid max-w-[1440px] gap-7 px-5 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2"><span className="section-number">01</span> — Listen</p>
          <div>
            <h2 id="podcasts-title" className="section-heading max-w-3xl font-serif">Good questions make for better conversations.</h2>
            <p className="section-copy mt-5 max-w-xl">A home for unhurried conversations with people and ideas that invite a closer listen.</p>
            <a href="#contact" className="text-link mt-7 inline-flex items-center gap-3">Start a conversation <ArrowUpRight /></a>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-8 bg-[#1E1D1B] text-[#F6F5F0]">
        <div className="content-section mx-auto grid max-w-[1440px] gap-7 px-5 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2 text-[#D5C3AD]"><span className="section-number">02</span> — Get in touch</p>
          <div>
            <h2 id="contact-title" className="section-heading max-w-3xl font-serif">Have a conversation in mind?</h2>
            <p className="section-copy mt-5 max-w-xl text-[#C8C2B9]">I’m always glad to hear about thoughtful conversations, guest invitations, and ideas worth exploring together.</p>
            <a href="#about" className="dark-text-link mt-7 inline-flex items-center gap-3">Let’s talk <ArrowUpRight /></a>
          </div>
        </div>
      </section>

      <section id="thoughts" aria-labelledby="thoughts-title" className="scroll-mt-8 border-y border-[#E4DED5] bg-[#EEEAE2]">
        <div className="thoughts-section mx-auto grid max-w-[1440px] gap-7 px-5 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2"><span className="section-number">03</span> — Thoughts</p>
          <div>
            <p className="thoughts-mark font-serif text-[#B89B7A]" aria-hidden="true">“</p>
            <h2 id="thoughts-title" className="section-heading max-w-3xl font-serif">Some ideas stay with us long after the conversation ends.</h2>
            <a href="#writings" className="text-link mt-7 inline-flex items-center gap-3">Explore the writing <ArrowDown /></a>
          </div>
        </div>
      </section>

      <section id="writings" aria-labelledby="writings-title" className="scroll-mt-8 border-b border-[#E4DED5] bg-[#F6F5F0]">
        <div className="content-section mx-auto grid max-w-[1440px] gap-7 px-5 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2"><span className="section-number">04</span> — Read</p>
          <div>
            <h2 id="writings-title" className="section-heading max-w-3xl font-serif">A place for thoughts to take shape.</h2>
            <p className="section-copy mt-5 max-w-xl">Notes and reflections on the questions, encounters, and ideas that continue to unfold.</p>
            <a href="#about" className="text-link mt-7 inline-flex items-center gap-3">A little more about me <ArrowUpRight /></a>
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="scroll-mt-8 bg-[#F6F5F0]">
        <div className="content-section mx-auto grid max-w-[1440px] gap-7 px-5 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2"><span className="section-number">05</span> — About</p>
          <div>
            <h2 id="about-title" className="section-heading max-w-3xl font-serif">Curiosity is where it begins.</h2>
            <p className="section-copy mt-5 max-w-xl">I’m Umair. This is a space for the conversations I host, the ideas I explore, and the writing that grows from both.</p>
          </div>
        </div>
      </section>

      <footer id="footer" className="border-t border-[#E4DED5] bg-[#F6F5F0]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-7 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
          <a href="#home" className="footer-brand font-serif">Umair Farooq<span aria-hidden="true">.</span></a>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#6D685F] sm:gap-x-7">
            {navigation.map((item) => <a key={item.href} className="footer-link" href={item.href}>{item.label}</a>)}
            <a className="footer-link" href="#contact">Let’s talk</a>
          </nav>
          <a href="#home" className="footer-link inline-flex items-center gap-2 text-xs">Back to top <ArrowUpRight /></a>
        </div>
      </footer>
    </main>
  );
}
