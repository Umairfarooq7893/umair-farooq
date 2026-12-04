import Image from "next/image";

export function HeroPortrait() {
  return (
    <div
      className="editorial-art relative mx-auto mt-10 aspect-[1.12] w-full min-w-0 max-w-[620px] sm:mt-12 lg:mt-0 lg:aspect-square lg:max-w-none lg:justify-self-stretch"
    >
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
