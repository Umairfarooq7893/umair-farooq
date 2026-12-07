import { metric } from "@vercel/functions";
import { Suspense } from "react";
import { WritingLibrary } from "@/components/writing-library";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import type { Writing } from "@/lib/writings";
import { isWritingCategory } from "@/lib/writing-categories";

export const metadata = pageMetadata("Writings & Thoughts", "Essays, reflections, opinions and short thoughts by Umair Farooq.", "/writings");

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Writings & Thoughts";
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

async function loadPublishedWritings() {
  await connection();
  const supabase = await createClient();
  const startedAt = performance.now();
  let outcome = "error";
  try {
    const result = await supabase
      .from("writings")
      .select("id, title, content, category, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });

    outcome = result.error ? "error" : "success";
    return result;
  } finally {
    metric("writings.fetch", 1, { outcome });
    metric("writings.fetch.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
}

export default function WritingsPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="grid gap-8 border-b border-[#D5C3AD]/70 pb-12 pt-4 md:grid-cols-[1.2fr_.8fr] md:items-end md:gap-16 md:pb-16">
          <div>
            <p className="eyebrow mb-5 text-[#80674F]">Writings & Thoughts</p>
            <h1 className="max-w-3xl font-serif text-[clamp(2.65rem,8vw,5.5rem)] leading-[.98] tracking-[-.055em] text-[#1E1D1B]">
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
        <Suspense fallback={null}>
          <PublishedWritings />
        </Suspense>
      </div>
    </main>
  );
}

async function PublishedWritings() {
  const { data, error } = await loadPublishedWritings();

  const writings: Writing[] = (data ?? []).map((writing) => {
    const firstParagraph = writing.content.trim().split(/\n\s*\n/, 1)[0] ?? "";
    return {
      slug: writing.id,
      title: writing.title,
      summary: firstParagraph.length > 240 ? `${firstParagraph.slice(0, 237)}...` : firstParagraph,
      ...(isWritingCategory(writing.category) ? { category: writing.category } : {}),
      publishedAt: formatPublishedDate(writing.created_at),
    };
  });

  return (
    <section aria-label="Writing library" className="pt-10 sm:pt-14">
      {error ? (
        <p className="border-y border-[#D5C3AD] py-8 text-sm leading-7 text-[#6D685F]" role="alert">
          Writings could not be loaded right now. Please try again later.
        </p>
      ) : (
        <WritingLibrary writings={writings} />
      )}
    </section>
  );
}
