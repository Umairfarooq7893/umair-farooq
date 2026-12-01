const ArrowUpRight = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
    <path d="M3.5 12.5 12 4m0 0H5m7 0v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowDown = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
    <path d="M8 2.5v10m0 0 4-4m-4 4-4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const links = [
  { label: "Explore podcasts", href: "#podcasts", number: "01" },
  { label: "Book a podcast", href: "#book", number: "02" },
  { label: "Thoughts & writings", href: "#writings", number: "03" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f4] text-[#1d1c1a]">
      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-6 sm:px-10 lg:px-16 lg:py-8">
        <a href="#home" aria-label="Umair Farooq, home" className="font-serif text-[1.55rem] tracking-[-0.055em]">
          umair<span className="text-[#ad8d69]">.</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          <a className="nav-link" href="#podcasts">Podcasts</a>
          <a className="nav-link" href="#writings">Writings</a>
          <a className="nav-contact" href="#book">Let’s talk <ArrowUpRight /></a>
        </nav>
        <a className="nav-contact md:hidden" href="#book">Let’s talk <ArrowUpRight /></a>
      </header>

      <section id="home" className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 px-5 pb-12 sm:px-10 sm:pb-16 md:min-h-[800px] md:grid-cols-[1.12fr_.88fr] md:items-center md:pb-20 lg:px-16">
        <div className="relative z-[1] pt-8 sm:pt-12 md:py-20">
          <p className="eyebrow mb-8 sm:mb-10"><span className="mr-3 inline-block h-px w-8 bg-[#ad8d69] align-middle" />A space for good questions</p>
          <h1 className="max-w-[900px] font-serif text-[clamp(5rem,11vw,11rem)] leading-[.81] tracking-[-.075em]">
            Umair<br />Farooq<span className="text-[#ad8d69]">.</span>
          </h1>
          <div className="mt-10 max-w-[465px] border-l border-[#d4c4b2] pl-5 sm:mt-12 sm:pl-7">
            <p className="text-base leading-7 text-[#5c5852] sm:text-[1.08rem] sm:leading-8">
              I’m a host, writer, and curious mind drawn to the stories behind the people and ideas shaping our world.
            </p>
            <p className="mt-2 text-base leading-7 text-[#5c5852] sm:text-[1.08rem] sm:leading-8">
              Here, thoughtful conversations find room to breathe.
            </p>
          </div>
          <a href="#explore" className="mt-9 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[.17em] transition-colors hover:text-[#947554]">
            Find your way around <ArrowDown />
          </a>
        </div>

        <div className="editorial-art relative mt-10 aspect-[1.12] w-full max-w-[570px] justify-self-center sm:mt-12 md:mt-0 md:aspect-[.82] md:max-w-none md:justify-self-end">
          <div className="art-caption absolute left-6 top-6 z-[1] sm:left-9 sm:top-9">
            <span className="eyebrow text-[#5e554b]">The conversation</span>
            <span className="mt-2 block font-serif text-2xl tracking-[-.04em] text-[#29241e]">starts here.</span>
          </div>
          <div className="art-ring art-ring-one" />
          <div className="art-ring art-ring-two" />
          <div className="art-disc"><span>UF</span></div>
          <div className="art-note absolute bottom-6 right-6 z-[1] text-right sm:bottom-9 sm:right-9">
            <span className="eyebrow text-[#5e554b]">Listen · Read · Reflect</span>
            <span className="mt-2 block text-[10px] uppercase tracking-[.18em] text-[#756c62]">Ideas worth staying with</span>
          </div>
          <span className="art-index absolute bottom-6 left-6 text-[10px] tracking-[.15em] text-[#756c62] sm:bottom-9 sm:left-9">01 — 03</span>
        </div>
        <div className="pointer-events-none absolute bottom-9 right-16 hidden font-serif text-[12rem] leading-none tracking-[-.08em] text-[#ece8e0] lg:block">U</div>
      </section>

      <section id="explore" className="border-t border-[#e5e1db] bg-[#f1eee8]">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="mb-10 flex items-end justify-between sm:mb-12">
            <div>
              <p className="eyebrow mb-3">A few ways in</p>
              <h2 className="font-serif text-4xl tracking-[-.055em] sm:text-5xl">Stay a while.</h2>
            </div>
            <span className="hidden pb-2 text-xs text-[#817a70] sm:block">Choose what speaks to you</span>
          </div>
          <div className="grid grid-cols-1 gap-px bg-[#ded8ce] md:grid-cols-3">
            {links.map((link) => (
              <a key={link.number} href={link.href} className="group flex min-h-[210px] flex-col justify-between bg-[#f1eee8] p-6 transition-colors hover:bg-[#eae5dc] sm:min-h-[235px] sm:p-8">
                <span className="flex items-center justify-between text-[10px] tracking-[.15em] text-[#8a8176]"><span>{link.number} / 03</span><span className="opacity-0 transition-opacity group-hover:opacity-100"><ArrowUpRight /></span></span>
                <span className="flex items-end justify-between gap-3 font-serif text-[1.75rem] tracking-[-.045em] sm:text-[2rem]">{link.label}<span className="translate-y-1 text-[#ad8d69] opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight /></span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="podcasts" className="scroll-mt-8 border-t border-[#e5e1db] bg-[#f8f7f4]">
        <div className="mx-auto grid max-w-[1440px] gap-7 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2">01 — Listen</p>
          <div><h2 className="max-w-2xl font-serif text-4xl leading-[1.05] tracking-[-.055em] sm:text-6xl">Good questions make for better conversations.</h2><p className="mt-5 max-w-xl text-base leading-7 text-[#69645d]">A growing collection of conversations with people who see the world a little differently.</p></div>
        </div>
      </section>

      <section id="book" className="scroll-mt-8 border-t border-[#e5e1db] bg-[#1f1d1a] text-[#f8f7f4]">
        <div className="mx-auto grid max-w-[1440px] gap-7 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2 text-[#b7a185]">02 — Get in touch</p>
          <div><h2 className="max-w-2xl font-serif text-4xl leading-[1.05] tracking-[-.055em] sm:text-6xl">Have a conversation in mind?</h2><p className="mt-5 max-w-xl text-base leading-7 text-[#c3bdb5]">I’m always glad to hear about thoughtful conversations, guest invitations, and ideas worth exploring together.</p><a href="#contact" className="mt-7 inline-flex items-center gap-3 border-b border-[#a98d6c] pb-2 text-sm text-[#e8dac7] transition-colors hover:text-white">Book a podcast <ArrowUpRight /></a></div>
        </div>
      </section>

      <section id="writings" className="scroll-mt-8 border-t border-[#e5e1db] bg-[#f8f7f4]">
        <div className="mx-auto grid max-w-[1440px] gap-7 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-[.55fr_1fr] md:items-start lg:px-16 lg:py-24">
          <p className="eyebrow pt-2">03 — Read</p>
          <div><h2 className="max-w-2xl font-serif text-4xl leading-[1.05] tracking-[-.055em] sm:text-6xl">A place for thoughts to take shape.</h2><p className="mt-5 max-w-xl text-base leading-7 text-[#69645d]">Notes and reflections on the questions, encounters, and ideas that linger long after the conversation ends.</p></div>
        </div>
      </section>

      <footer id="contact" className="border-t border-[#e5e1db] bg-[#f8f7f4]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-7 text-xs text-[#817a70] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <a href="#home" className="font-serif text-base tracking-[-.04em] text-[#1d1c1a]">Umair Farooq<span className="text-[#ad8d69]">.</span></a>
          <span>Good conversations begin with curiosity.</span>
          <a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-[#1d1c1a]">Back to top <ArrowUpRight /></a>
        </div>
      </footer>
    </main>
  );
}
