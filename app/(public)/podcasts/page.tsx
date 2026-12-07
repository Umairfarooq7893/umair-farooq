import { metric } from "@vercel/functions";
import { Suspense } from "react";
import { PodcastLibrary } from "@/components/podcast-library";
import { podcasts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import { toPublishedPodcast } from "@/lib/podcasts";

export const metadata = pageMetadata("Podcasts", "Explore podcasts and conversations from Umair Farooq.", "/podcasts");

export default function PodcastsPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="grid items-end gap-8 border-b border-[#D8D0C4] pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 text-[#D8BE9D]">Listen <span aria-hidden="true" className="px-2 text-[#C6A16D]">/</span> Explore</p>
            <h1 className="max-w-[14ch] font-serif text-[clamp(2.75rem,7vw,6.75rem)] leading-[.98] tracking-[-.07em] text-[#F3EEE6]">
              Good questions <span className="text-[#D8BE9D]">make for better conversations.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pb-2">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[#D8BE9D]">A listening room for ideas</p>
            <p className="max-w-md border-l border-[#C6A16D] pl-5 text-base leading-7 text-[#C3B9AA] sm:text-lg sm:leading-8">
              A home for unhurried conversations with people and ideas that invite a closer listen.
            </p>
          </div>
        </header>
        <Suspense fallback={null}>
          <PublishedPodcasts />
        </Suspense>
      </div>
    </main>
  );
}

async function PublishedPodcasts() {
  const { data, error } = await loadPublishedPodcasts();
  const publishedPodcasts = (data ?? [])
    .map((podcast) => toPublishedPodcast(podcast))
    .filter((podcast) => podcast !== null);

  return (
    <div className="mt-14 sm:mt-16 lg:mt-20">
      {error ? (
        <p className="mb-8 border-y border-[#40352B] py-5 text-sm leading-7 text-[#B8AD9E]" role="alert">
          New podcasts could not be loaded right now. Please try again later.
        </p>
      ) : null}
      <PodcastLibrary podcasts={[...publishedPodcasts, ...podcasts]} />
    </div>
  );
}

async function loadPublishedPodcasts() {
  await connection();
  const supabase = await createClient();
  const startedAt = performance.now();
  let outcome = "error";
  try {
    const result = await supabase
      .from("podcasts")
      .select("id, title, description, youtube_url, category, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });

    outcome = result.error ? "error" : "success";
    return result;
  } finally {
    metric("podcasts.fetch", 1, { outcome });
    metric("podcasts.fetch.duration_ms", performance.now() - startedAt, {
      outcome,
    });
  }
}
