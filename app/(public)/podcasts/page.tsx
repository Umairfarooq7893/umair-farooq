import { pageMetadata } from "@/lib/seo";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import Link from "next/link";

export const metadata = pageMetadata("Podcasts", "Explore podcasts and conversations from Umair Farooq.");

function formatPublishedDate(value: string | null | undefined) {
  if (!value) return "Recently published";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently published";

  return new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date);
}

export default async function PodcastsPage() {
  await connection();
  const supabase = await createClient();
  const { data: podcasts, error } = await supabase
    .from("podcasts")
    .select("id, title, description, audio_url, created_at")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="grid items-end gap-8 border-b border-[#D8D0C4] pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 text-[#80674F]">A listening room for ideas</p>
            <h1 className="max-w-[15ch] font-serif text-[clamp(3.25rem,7vw,6.75rem)] leading-[.94] tracking-[-.07em] text-[#1E1D1B]">
              Good questions <span className="text-[#80674F]">that make better conversations.</span>
            </h1>
          </div>
        </header>
        <section aria-label="Published podcasts" className="mt-14 grid gap-5 sm:mt-16 lg:mt-20">
          {error ? (
            <p className="border-y border-[#D8D0C4] py-8 text-sm leading-7 text-[#6D685F]" role="alert">
              Podcasts could not be loaded right now. Please try again later.
            </p>
          ) : podcasts?.length ? (
            podcasts.map((podcast) => (
              <article
                className="grid gap-6 border border-[#D8D0C4] bg-[#EEEAE2] p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,.75fr)] lg:items-center lg:gap-10"
                data-podcast-id={podcast.id}
                key={podcast.id}
              >
                <div>
                  <p className="eyebrow text-[#80674F]">Podcast conversation</p>
                  <h2 className="mt-3 font-serif text-3xl leading-tight tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">
                    <Link className="transition-colors hover:text-[#80674F]" href={`/podcasts/${podcast.id}`}>
                      {podcast.title}
                    </Link>
                  </h2>
                  <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-[#514D46] sm:text-base sm:leading-8">
                    {podcast.description}
                  </p>
                  <time className="mt-5 block text-xs text-[#756E64]" dateTime={podcast.created_at}>
                    Published {formatPublishedDate(podcast.created_at)}
                  </time>
                </div>
                <div className="border border-[#D8D0C4] bg-[#FBFAF7] p-4 sm:p-5">
                  <p className="eyebrow mb-3 text-[#80674F]">Listen to the episode</p>
                  <audio className="w-full" controls preload="none" src={podcast.audio_url}>
                    Your browser does not support the audio player.
                  </audio>
                </div>
              </article>
            ))
          ) : (
            <div className="border-y border-[#D8D0C4] py-12 sm:py-16">
              <p className="eyebrow text-[#80674F]">The listening room</p>
              <h2 className="mt-5 font-serif text-3xl tracking-[-.04em] text-[#1E1D1B] sm:text-4xl">
                A conversation to begin with.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#6D685F] sm:text-base">
                No podcasts have been published here yet. New conversations will appear when they are ready to share.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
