import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShareWritingButton } from "@/components/share-writing-button";
import { EmptyState } from "@/components/empty-state";
import { getWriting, type WritingLanguage } from "@/lib/writings";
import { pageMetadata } from "@/lib/seo";

type WritingPageProps = { params: Promise<{ slug: string }> };

function languageProps(language?: WritingLanguage) {
  if (language === "ur") return { lang: "ur", dir: "rtl" as const };
  if (language === "ur-Latn") return { lang: "ur-Latn", dir: "ltr" as const };
  return { lang: "en", dir: "ltr" as const };
}

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const writing = getWriting(slug);
  return writing ? pageMetadata(writing.title, writing.summary) : pageMetadata("Writing not found", "This writing could not be found.");
}

export default function WritingDetailPage({ params }: WritingPageProps) {
  return (
    <main className="page-main">
      <Suspense fallback={<p className="page-shell text-[#6D685F]">Loading writing…</p>}>
        <WritingDetail params={params} />
      </Suspense>
    </main>
  );
}

async function WritingDetail({ params }: WritingPageProps) {
  const { slug } = await params;
  const writing = getWriting(slug);
  if (!writing) notFound();

  const fallbackLanguage = writing.language;
  const hasBody = Boolean(writing.sections?.length || writing.body?.length);

  return (
    <article className="page-shell pb-16 sm:pb-24">
      <Link href="/writings" className="back-link">← All writings</Link>
      <header className="mx-auto mt-12 max-w-3xl border-b border-[#D5C3AD]/80 pb-10 sm:mt-16 sm:pb-14">
        <p className="eyebrow mb-5 text-[#80674F]">{writing.publishedAt ?? "Writings & Thoughts"}</p>
        <h1 {...languageProps(fallbackLanguage)} className="font-serif text-4xl leading-[1.08] tracking-[-.05em] text-[#1E1D1B] sm:text-5xl md:text-6xl">{writing.title}</h1>
        <p {...languageProps(fallbackLanguage)} className="mt-6 max-w-2xl text-base leading-7 text-[#6D685F] sm:text-lg sm:leading-8">{writing.summary}</p>
        {writing.tags?.length ? (
          <ul aria-label="Topics" className="mt-5 flex flex-wrap gap-2">
            {writing.tags.map((tag) => <li key={tag} className="border border-[#D5C3AD] px-3 py-1.5 text-[0.65rem] uppercase tracking-[.12em] text-[#6C543D]">{tag}</li>)}
          </ul>
        ) : null}
        <div className="mt-8"><ShareWritingButton title={writing.title} /></div>
      </header>

      <div className="mx-auto max-w-[68ch] pt-10 sm:pt-14">
        {hasBody ? (
          <div className="space-y-7 text-base leading-8 text-[#393631] sm:text-lg sm:leading-9">
            {writing.sections?.length
              ? writing.sections.map((section, index) => {
                  const language = section.language ?? fallbackLanguage;
                  const isUrdu = language === "ur";
                  return (
                    <p
                      key={`${writing.slug}-section-${index}`}
                      {...languageProps(language)}
                      className={`whitespace-pre-line ${isUrdu ? "text-right" : ""}`}
                    >
                      {section.content}
                    </p>
                  );
                })
              : writing.body?.map((paragraph, index) => (
                  <p key={`${writing.slug}-paragraph-${index}`} {...languageProps(fallbackLanguage)} className={`whitespace-pre-line ${fallbackLanguage === "ur" ? "text-right" : ""}`}>
                    {paragraph}
                  </p>
                ))}
          </div>
        ) : (
          <EmptyState
            title="The full piece is not published yet."
            description="This reading page is ready for the writing when it is available to share."
          />
        )}
        <div className="mt-12 border-t border-[#D5C3AD]/80 pt-7 sm:mt-16">
          <Link href="/writings" className="text-link inline-flex min-h-11 items-center">← Return to the journal</Link>
        </div>
      </div>
    </article>
  );
}
