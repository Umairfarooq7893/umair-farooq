import type { Metadata } from "next";
import { cache, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ShareWritingButton } from "@/components/share-writing-button";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";

type WritingPageProps = { params: Promise<{ slug: string }> };
type WritingRecord = {
  id: string;
  title: string;
  content: string;
  created_at: string;
};

const getPublishedWriting = cache(async (id: string) => {
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("writings")
    .select("id, title, content, created_at")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load writing details.");
  }

  if (!data) return null;

  return {
    id: data.id,
    title: data.title,
    content: data.content,
    created_at: data.created_at,
  } satisfies WritingRecord;
});

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Writings & Thoughts";
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

export async function generateMetadata({
  params,
}: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const writing = await getPublishedWriting(slug);
  return writing
    ? pageMetadata(writing.title, writing.content.slice(0, 160))
    : pageMetadata("Writing not found", "This writing could not be found.");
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
  const writing = await getPublishedWriting(slug);
  if (!writing) notFound();

  return (
    <article className="page-shell pb-16 sm:pb-24">
      <Link href="/writings" className="back-link">← All writings</Link>
      <header className="mx-auto mt-12 max-w-3xl border-b border-[#D5C3AD]/80 pb-10 sm:mt-16 sm:pb-14">
        <p className="eyebrow mb-5 text-[#80674F]">
          {formatPublishedDate(writing.created_at)}
        </p>
        <h1 className="font-serif text-4xl leading-[1.08] tracking-[-.05em] text-[#1E1D1B] sm:text-5xl md:text-6xl">
          {writing.title}
        </h1>
        <div className="mt-8">
          <ShareWritingButton title={writing.title} />
        </div>
      </header>

      <div className="article-body mx-auto max-w-[68ch] space-y-7 pt-10 text-base leading-8 text-[#393631] sm:pt-14 sm:text-lg sm:leading-9">
        <p className="whitespace-pre-line">{writing.content}</p>
      </div>

      <div className="mx-auto mt-12 max-w-[68ch] border-t border-[#D5C3AD]/80 pt-7 sm:mt-16">
        <Link href="/writings" className="text-link inline-flex min-h-11 items-center">
          ← Return to the journal
        </Link>
      </div>
    </article>
  );
}
