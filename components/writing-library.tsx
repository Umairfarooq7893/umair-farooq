"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import type { Writing, WritingLanguage } from "@/lib/writings";
import { writingCategories, type WritingCategory } from "@/lib/writing-categories";

type WritingLibraryProps = { writings: Writing[] };
const categoryOptions = ["All writings", ...writingCategories] as const;
type WritingFilter = (typeof categoryOptions)[number];

function languageProps(language?: WritingLanguage) {
  if (language === "ur") return { lang: "ur", dir: "rtl" as const };
  if (language === "ur-Latn") return { lang: "ur-Latn", dir: "ltr" as const };
  return { lang: "en", dir: "ltr" as const };
}

function WritingTags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;

  return (
    <ul aria-label="Topics" className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="border border-[#514437] px-3 py-1.5 text-[0.65rem] uppercase tracking-[.12em] text-[#D8BE9D]">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function WritingCategoryTag({ category }: { category?: WritingCategory }) {
  if (!category) return null;

  return (
    <span className="inline-flex w-fit border border-[#695538] bg-[#2A2119] px-3 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#E8D2AF]">
      {category}
    </span>
  );
}

export function WritingLibrary({ writings }: WritingLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<WritingFilter>("All writings");
  const filteredWritings = writings.filter(
    (writing) =>
      activeCategory === "All writings" || writing.category === activeCategory,
  );
  const featured = filteredWritings.find((writing) => writing.featured);
  const archive = filteredWritings.filter((writing) => writing.slug !== featured?.slug);

  return (
    <>
      <nav
        aria-label="Filter writings by category"
        className="mb-10 flex flex-wrap gap-2 sm:mb-12"
      >
        {categoryOptions.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium tracking-[.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E7457] motion-reduce:transition-none ${
                isActive
                  ? "border-[#C6A16D] bg-[#C6A16D] text-[#1A130D]"
                  : "border-transparent bg-transparent text-[#D8C8B2] hover:border-[#61503B] hover:bg-[#211A14]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </nav>

      {filteredWritings.length === 0 ? (
        <div className="relative overflow-hidden border-y border-[#40352B] py-12 sm:py-16">
          {activeCategory === "All writings" ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-10 select-none font-serif text-[12rem] leading-none text-[#C6A16D]/15 sm:right-8 sm:text-[16rem]"
            >
              ¶
            </span>
          ) : null}
          <div className="relative max-w-xl">
            <p className="eyebrow text-[#D8BE9D]">
              {activeCategory === "All writings"
                ? "An independent journal"
                : activeCategory}
            </p>
            <h2 className="mt-5 font-serif text-3xl tracking-[-.04em] text-[#F3EEE6] sm:text-4xl">
              {activeCategory === "All writings"
                ? "A space for considered perspectives."
                : "No writing in this category yet."}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#CBB99F] sm:text-base">
              {activeCategory === "All writings"
                ? "No writing has been published here yet. Essays, reflections, opinions and shorter thoughts will appear when they are ready to share."
                : `There are no published pieces in ${activeCategory} yet. Browse all writings to see the complete journal.`}
            </p>
          </div>
        </div>
      ) : (
        <>
          {featured ? (
            <section
              aria-label="Featured writing"
              className="mb-12 grid overflow-hidden border border-[#40352B] bg-[#17130F] md:mb-16 md:grid-cols-[.72fr_1.28fr]"
            >
              <div className="flex min-h-56 flex-col justify-between bg-[#211A14] p-7 sm:p-10 md:min-h-80 md:p-12">
                <span className="eyebrow text-[#D8BE9D]">Selected perspective</span>
                <span
                  aria-hidden="true"
                  className="font-serif text-7xl leading-none text-[#C6A16D]/60 md:text-9xl"
                >
                  “
                </span>
              </div>
              <Link
                href={`/writings/${featured.slug}`}
                className="group flex flex-col justify-center p-7 transition-colors hover:bg-[#D1AE78]/[0.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D1AE78] sm:p-10 md:p-14"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <p className="eyebrow text-[#D8BE9D]">
                    {featured.publishedAt ?? "Writings & Thoughts"}
                  </p>
                  <WritingCategoryTag category={featured.category} />
                </div>
                <h2
                  {...languageProps(featured.language)}
                  className="mt-5 font-serif text-3xl leading-tight tracking-[-.04em] text-[#F3EEE6] sm:text-4xl md:text-5xl"
                >
                  {featured.title}
                </h2>
                <p
                  {...languageProps(featured.language)}
                  className="mt-5 max-w-xl text-sm leading-7 text-[#CBB99F] sm:text-base"
                >
                  {featured.summary}
                </p>
                <WritingTags tags={featured.tags} />
                <span className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[.16em] text-[#D8BE9D]">
                  Read this piece{" "}
                  <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </section>
          ) : null}

          {archive.length > 0 ? (
            <section aria-label="Writing archive">
              <div className="mb-5 flex items-center justify-between border-b border-[#40352B] pb-3">
                <h2 className="eyebrow text-[#D8BE9D]">From the journal</h2>
                <span className="text-xs tabular-nums text-[#D8BE9D]">
                  {String(filteredWritings.length).padStart(2, "0")} pieces
                </span>
              </div>
              <ul className="divide-y divide-[#40352B]">
                {archive.map((writing, index) => (
                  <li key={writing.slug}>
                    <Link
                      href={`/writings/${writing.slug}`}
                      className="group grid gap-3 py-7 transition-colors hover:bg-[#D1AE78]/[0.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D1AE78] sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-6 sm:px-3 sm:py-8"
                    >
                      <span
                        aria-hidden="true"
                        className="font-serif text-xl text-[#D8BE9D]"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <p className="eyebrow text-[#D8BE9D]">
                            {writing.publishedAt ?? "Writings & Thoughts"}
                          </p>
                          <WritingCategoryTag category={writing.category} />
                        </div>
                        <h3
                          {...languageProps(writing.language)}
                          className="mt-2 font-serif text-2xl tracking-[-.035em] text-[#F3EEE6] group-hover:text-[#E3C58F] sm:text-3xl"
                        >
                          {writing.title}
                        </h3>
                        <p
                          {...languageProps(writing.language)}
                          className="mt-2 max-w-2xl text-sm leading-6 text-[#CBB99F]"
                        >
                          {writing.summary}
                        </p>
                        <WritingTags tags={writing.tags} />
                      </div>
                      <ArrowUpRight className="hidden h-5 w-5 text-[#D8BE9D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:mt-1 sm:block" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      )}
    </>
  );
}
