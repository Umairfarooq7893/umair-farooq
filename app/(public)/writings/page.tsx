import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import Link from "next/link";

export const metadata = pageMetadata("Writings & Thoughts", "Essays, reflections, opinions and short thoughts by Umair Farooq.");

function formatPublishedDate(value: string | null | undefined) {
  if (!value) return "Recently published";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently published";

  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

export default async function WritingsPage() {
  await connection();
  const supabase = await createClient();
  const { data: writings, error } = await supabase
    .from("writings")
    .select("id, title, content, created_at")
    .eq("published", true)
    .order("created_at", { ascending: false });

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
          {error ? (
            <p className="border-y border-[#D5C3AD] py-8 text-sm leading-7 text-[#6D685F]" role="alert">
              Writings could not be loaded right now. Please try again later.
            </p>
          ) : writings?.length ? (
            <div className="grid gap-5">
              {writings.map((writing) => (
                <article
                  className="border border-[#D5C3AD]/80 bg-[#EEEAE1] p-6 sm:p-9"
                  data-writing-id={writing.id}
                  key={writing.id}
                >
                  <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5C3AD]/80 pb-4">
                    <p className="eyebrow text-[#80674F]">Writings &amp; Thoughts</p>
                    <time className="text-xs text-[#756E64]" dateTime={writing.created_at}>
                      {formatPublishedDate(writing.created_at)}
                    </time>
                  </header>
                  <h2 className="mt-6 font-serif text-3xl leading-tight tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">
                    <Link className="transition-colors hover:text-[#80674F]" href={`/writings/${writing.id}`}>
                      {writing.title}
                    </Link>
                  </h2>
                  <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-[#514D46] sm:text-base sm:leading-8">
                    {writing.content}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="relative overflow-hidden border-y border-[#D5C3AD] py-12 sm:py-16">
              <p className="eyebrow text-[#80674F]">An independent journal</p>
              <h2 className="mt-5 font-serif text-3xl tracking-[-.04em] text-[#1E1D1B] sm:text-4xl">
                A space for considered perspectives.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#6D685F] sm:text-base">
                No writing has been published here yet. Essays and reflections will appear when they are ready to share.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
