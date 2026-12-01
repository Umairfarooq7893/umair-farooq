import type { Metadata } from "next";
import { WritingLibrary } from "@/components/writing-library";
import { writings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writings & Thoughts",
  description: "Essays, reflections, opinions and short thoughts by Umair Farooq.",
};

export default function WritingsPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="grid gap-8 border-b border-[#D5C3AD]/70 pb-12 pt-4 md:grid-cols-[1.2fr_.8fr] md:items-end md:gap-16 md:pb-16">
          <div>
            <p className="eyebrow mb-5 text-[#80674F]">Writings & Thoughts</p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[.98] tracking-[-.055em] text-[#1E1D1B] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              Ideas worth sitting with.
            </h1>
          </div>
          <div className="max-w-md md:justify-self-end md:pb-2">
            <p className="text-base leading-7 text-[#6D685F] sm:text-lg sm:leading-8">
              Essays, reflections, opinions and shorter thoughts on society, relationships, human behaviour, consciousness, existence, philosophy and free will.
            </p>
            <p className="mt-8 border-t border-[#D5C3AD] pt-4 text-[0.68rem] uppercase tracking-[.2em] text-[#80674F]">
              Independent perspectives <span className="px-2">/</span> Essays and short-form writing
            </p>
          </div>
        </header>
        <section aria-label="Writing library" className="pt-10 sm:pt-14">
          <WritingLibrary writings={writings} />
        </section>
      </div>
    </main>
  );
}
