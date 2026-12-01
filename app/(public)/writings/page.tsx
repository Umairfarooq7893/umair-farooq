import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import { writings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writings",
  description: "Notes and writing from Umair Farooq.",
};

export default function WritingsPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <PageIntro
          eyebrow="Read · Reflect"
          title="A place for thoughts to take shape."
          description="Notes and reflections on the questions, encounters, and ideas that continue to unfold."
        />
        <section aria-label="Writing library" className="page-content">
          {writings.length ? (
            <div className="content-list">
              {writings.map((writing) => (
                <Link key={writing.slug} href={`/writings/${writing.slug}`} className="content-card group">
                  <span className="eyebrow text-[#80674F]">Writing{writing.publishedAt ? ` · ${writing.publishedAt}` : ""}</span>
                  <span className="mt-3 flex items-center justify-between gap-4 font-serif text-2xl tracking-[-.04em] sm:text-3xl">{writing.title}<ArrowUpRight /></span>
                  <span className="mt-3 block max-w-2xl text-sm leading-6 text-[#6D685F]">{writing.summary}</span>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title="The writing library is taking shape."
              description="No articles have been added yet. New writing will appear here when it is ready to share."
              href="/thoughts"
              linkLabel="Visit thoughts and perspectives"
            />
          )}
        </section>
      </div>
    </main>
  );
}
