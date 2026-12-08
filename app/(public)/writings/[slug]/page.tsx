import type { Metadata } from "next";
import { metric } from "@vercel/functions";
import { cache, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ShareWritingButton } from "@/components/share-writing-button";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";
import { isWritingCategory } from "@/lib/writing-categories";

type WritingPageProps = { params: Promise<{ slug: string }> };
type WritingRecord = {
  id: string;
  title: string;
  content: string;
  category: string | null;
  created_at: string;
};

const getPublishedWriting = cache(async (id: string): Promise<WritingRecord | null> => {
  await connection();
  const supabase = await createClient();
  const startedAt = performance.now();
  let outcome = "error";
  try {
    const { data, error } = await supabase
      .from("writings")
      .select("id, title, content, category, created_at")
      .eq("id", id)
      .eq("published", true)
      .maybeSingle();

    if (error) throw new Error("Unable to load writing details.");
    outcome = "success";
    return data;
  } finally {
    metric("writings.detail.fetch", 1, { outcome });
    metric("writings.detail.fetch.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
});

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Writings & Thoughts";
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const writing = await getPublishedWriting(slug);
  const summary = writing?.content.trim().split(/\n\s*\n/, 1)[0]?.slice(0, 160) ?? "";

  return writing
    ? pageMetadata(writing.title, summary, `/writings/${writing.id}`)
    : { title: "Writing not found", robots: { index: false, follow: false } };
}

export default function WritingDetailPage({ params }: WritingPageProps) {
  return (
    <main className="page-main">
      <Suspense fallback={null}>
        <WritingDetail params={params} />
      </Suspense>
    </main>
  );
}

async function WritingDetail({ params }: WritingPageProps) {
  const { slug } = await params;
  const writing = await getPublishedWriting(slug);
  if (!writing) notFound();

  const paragraphs = writing.content.trim().split(/\n\s*\n/).filter(Boolean);

  return (
    <article className="page-shell pb-16 sm:pb-24">
      <Link href="/writings" className="back-link">← All writings</Link>
      <header className="mx-auto mt-12 max-w-3xl border-b border-[#40352B] pb-10 sm:mt-16 sm:pb-14">
        <p className="eyebrow mb-5 text-[#D8BE9D]">{formatPublishedDate(writing.created_at)}</p>
        {isWritingCategory(writing.category) ? (
          <p className="mt-4">
            <span className="inline-flex w-fit border border-[#695538] bg-[#2A2119] px-3 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#E8D2AF]">
              {writing.category}
            </span>
          </p>
        ) : null}
        <h1 className="font-serif text-4xl leading-[1.08] tracking-[-.05em] text-[#F3EEE6] sm:text-5xl md:text-6xl">{writing.title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#CBB99F] sm:text-lg sm:leading-8">
          {paragraphs[0]?.slice(0, 240) ?? ""}
        </p>
        <div className="mt-8"><ShareWritingButton title={writing.title} /></div>
      </header>

      <div className="article-reading mx-auto max-w-[68ch] pt-10 sm:pt-14">
        <div className="space-y-7 text-base leading-8 text-[#E0D2BD] sm:text-lg sm:leading-9">
          {paragraphs.map((paragraph, index) => (
            <p key={`${writing.id}-paragraph-${index}`} className="whitespace-pre-line">{paragraph}</p>
          ))}
        </div>
        <div className="mt-12 border-t border-[#40352B] pt-7 sm:mt-16">
          <Link href="/writings" className="text-link inline-flex min-h-11 items-center">← Return to the journal</Link>
        </div>
      </div>
    </article>
  );
}
