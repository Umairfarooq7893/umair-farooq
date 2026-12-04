import { PodcastLibrary } from "@/components/podcast-library";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Podcasts", "Explore podcasts and conversations from Umair Farooq.");

export default function PodcastsPage() {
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
        <div className="mt-14 sm:mt-16 lg:mt-20">
          <PodcastLibrary />
        </div>
      </div>
    </main>
  );
}
