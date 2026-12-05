import { PodcastLibrary } from "@/components/podcast-library";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import type { Podcast } from "@/lib/content";

export const metadata = pageMetadata("Podcasts", "Explore podcasts and conversations from Umair Farooq.", "/podcasts");

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently published";
  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

export default async function PodcastsPage() {
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("podcasts")
    .select("id, title, description, created_at")
    .eq("published", true)
    .order("created_at", { ascending: false });

  const podcasts: Podcast[] = (data ?? []).map((podcast, index) => ({
    slug: podcast.id,
    title: podcast.title,
    summary: podcast.description,
    publishedAt: formatPublishedDate(podcast.created_at),
    featured: index === 0,
  }));

  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="grid items-end gap-8 border-b border-[#D8D0C4] pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 text-[#80674F]">Listen <span aria-hidden="true" className="px-2 text-[#B89B7A]">/</span> Explore</p>
            <h1 className="max-w-[14ch] font-serif text-[clamp(2.75rem,7vw,6.75rem)] leading-[.98] tracking-[-.07em] text-[#1E1D1B]">
              Good questions <span className="text-[#80674F]">make for better conversations.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pb-2">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[#80674F]">A listening room for ideas</p>
            <p className="max-w-md border-l border-[#B89B7A] pl-5 text-base leading-7 text-[#5C5852] sm:text-lg sm:leading-8">
              A home for unhurried conversations with people and ideas that invite a closer listen.
            </p>
          </div>
        </header>
        <div className="mt-14 sm:mt-16 lg:mt-20">
          {error ? (
            <p className="border-y border-[#D8D0C4] py-8 text-sm leading-7 text-[#6D685F]" role="alert">
              Podcasts could not be loaded right now. Please try again later.
            </p>
          ) : (
            <PodcastLibrary podcasts={podcasts} />
          )}
        </div>
      </div>
    </main>
  );
}
