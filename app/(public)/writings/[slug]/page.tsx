import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWriting } from "@/lib/content";
import { EmptyState } from "@/components/empty-state";

type WritingPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const writing = getWriting(slug);

  return writing
    ? { title: writing.title, description: writing.summary }
    : { title: "Writing not found" };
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

  return (
      <article className="page-shell">
        <Link href="/writings" className="back-link">← All writings</Link>
        <header className="page-intro mt-10">
          <p className="eyebrow mb-5 text-[#80674F]">Writing{writing.publishedAt ? ` · ${writing.publishedAt}` : ""}</p>
          <h1 className="page-title font-serif">{writing.title}</h1>
          <p className="page-description mt-6 max-w-2xl">{writing.summary}</p>
        </header>
        <div className="page-content">
          {writing.body?.length ? (
            <div className="article-body">
              {writing.body.map((paragraph, index) => <p key={`${writing.slug}-${index}`}>{paragraph}</p>)}
            </div>
          ) : (
            <EmptyState title="The full article will appear here." description="This page is ready for the article text when it is added to the writing library." />
          )}
        </div>
      </article>
  );
}
