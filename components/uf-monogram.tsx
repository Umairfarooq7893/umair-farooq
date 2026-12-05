import Image from "next/image";

export function UfMonogram() {
  return (
    <div
      className="editorial-art relative mx-auto mt-10 aspect-[1.12] w-full max-w-[620px] sm:mt-12 lg:mt-0 lg:aspect-[.88] lg:max-w-none lg:justify-self-end"
      role="img"
      aria-label="Warm beige monogram artwork with concentric rings and the initials UF"
    >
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
  );
}

export function HeroPortrait() {
  return (
    <div className="editorial-art relative mx-auto mt-10 aspect-[1.12] w-full min-w-0 max-w-[620px] sm:mt-12 lg:mt-0 lg:aspect-square lg:max-w-none lg:justify-self-stretch">
      <Image
        src="/my-portrait.jpg.jpeg"
        alt="Portrait of Umair Farooq"
        fill
        preload
        sizes="(min-width: 1024px) 45vw, (min-width: 640px) 80vw, 100vw"
        className="hero-portrait object-cover"
      />
      <div aria-hidden="true" className="portrait-shade" />
      <div className="art-note absolute z-[1] text-right">
        <span className="eyebrow text-[#5E554B]">Listen · Read · Reflect</span>
        <span className="mt-2 block text-[10px] uppercase tracking-[.18em] text-[#756C62]">Ideas worth staying with</span>
      </div>
      <span aria-hidden="true" className="art-index absolute bottom-6 left-6 text-[10px] tracking-[.15em] text-[#756C62] sm:bottom-9 sm:left-9">01 — 03</span>
    </div>
  );
}
