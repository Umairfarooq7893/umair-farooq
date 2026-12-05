import { FaInstagram } from "react-icons/fa6";

const instagramReels = [
  "https://www.instagram.com/reel/DaadeF4tiDE/",
  "https://www.instagram.com/reel/DZ7Xn9-xNoO/",
  "https://www.instagram.com/reel/Dbre1zBSTmp/",
  "https://www.instagram.com/reel/DbiT4fpBWuh/",
  "https://www.instagram.com/reel/DafeG24t75b/",
];

export function InstagramHighlights({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="instagram-highlights-title" className={className}>
      <div className="mb-8 flex flex-col gap-3 border-b border-[#D5C3AD] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-[#80674F]">A little more in motion</p>
          <h2 id="instagram-highlights-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Instagram highlights</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-[#6D685F] sm:text-right">Watch each Reel with Instagram’s native player controls.</p>
      </div>
      <ul aria-label="Instagram Reels" className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5">
        {instagramReels.map((url, index) => (
          <li key={url} className="w-[min(76vw,260px)] shrink-0 snap-start">
            <div className="group overflow-hidden rounded-2xl border border-[#D5C3AD]/70 bg-[#1E1D1B] shadow-[0_18px_45px_rgba(54,43,32,0.14)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none">
              <div className="relative aspect-[9/16] overflow-hidden">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`${url}embed/`}
                  title={`Instagram Reel ${index + 1}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-10 items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#80674F] transition-colors hover:text-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
            >
              Open Reel on Instagram <FaInstagram aria-hidden="true" className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
