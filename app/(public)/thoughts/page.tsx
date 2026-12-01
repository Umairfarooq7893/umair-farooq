import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";
import { thoughts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Thoughts",
  description: "Thoughts and perspectives from Umair Farooq.",
};

export default function ThoughtsPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <PageIntro
          eyebrow="Thoughts · Perspectives"
          title="Some ideas stay with us long after the conversation ends."
          description="A space for questions, observations, and perspectives that continue beyond the conversation."
        />
        <section aria-label="Thoughts and perspectives" className="page-content">
          {thoughts.length ? (
            <div className="content-list">
              {thoughts.map((thought) => (
                <article key={thought.slug} className="content-card">
                  <h2 className="font-serif text-2xl tracking-[-.04em]">{thought.title}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6D685F]">{thought.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="This space is ready for the first thought."
              description="No perspectives have been published here yet. In the meantime, explore the writing library."
              href="/writings"
              linkLabel="Explore writings"
            />
          )}
        </section>
      </div>
    </main>
  );
}
