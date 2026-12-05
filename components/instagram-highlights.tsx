"use client";

import { useEffect, useRef, useState } from "react";
import { FaInstagram } from "react-icons/fa6";

const instagramReels = [
  { number: "01", title: "A moment from the mic", url: "https://www.instagram.com/reel/DaadeF4tiDE/", gradient: "from-[#172A46] via-[#37576D] to-[#B89B7A]" },
  { number: "02", title: "Ideas in motion", url: "https://www.instagram.com/reel/DZ7Xn9-xNoO/", gradient: "from-[#5B3246] via-[#A45A70] to-[#E3A978]" },
  { number: "03", title: "Stories worth sharing", url: "https://www.instagram.com/reel/Dbre1zBSTmp/", gradient: "from-[#164A3A] via-[#478069] to-[#C7B197]" },
  { number: "04", title: "Behind the conversation", url: "https://www.instagram.com/reel/DbiT4fpBWuh/", gradient: "from-[#38304A] via-[#645783] to-[#CE9D70]" },
  { number: "05", title: "A thought to take away", url: "https://www.instagram.com/reel/DafeG24t75b/", gradient: "from-[#34414A] via-[#7A684F] to-[#D4A778]" },
];

type InstagramReel = (typeof instagramReels)[number];

export function InstagramHighlights({ className = "" }: { className?: string }) {
  const [selectedReel, setSelectedReel] = useState<InstagramReel | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedReel && !dialog.open) {
      dialog.showModal();
    } else if (!selectedReel && dialog.open) {
      dialog.close();
    }
  }, [selectedReel]);

  return (
    <>
      <section aria-labelledby="instagram-highlights-title" className={className}>
        <div className="mb-8 flex flex-col gap-3 border-b border-[#D5C3AD] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-[#80674F]">A little more in motion</p>
            <h2 id="instagram-highlights-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">Instagram highlights</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#6D685F] sm:text-right">Short moments from stories, ideas, and conversations.</p>
        </div>
        <ul aria-label="Instagram Reel highlights" className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5">
          {instagramReels.map((reel) => (
            <li key={reel.number} className="w-[min(76vw,260px)] shrink-0 snap-start">
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Play Instagram Reel ${reel.number}: ${reel.title}`}
                onClick={() => setSelectedReel(reel)}
                className={`group relative block w-full aspect-[9/16] overflow-hidden rounded-2xl bg-gradient-to-br ${reel.gradient} p-6 text-left shadow-[0_18px_45px_rgba(54,43,32,0.14)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_24px_55px_rgba(54,43,32,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F] motion-reduce:transition-none`}
              >
                <span aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-125 motion-reduce:transition-none" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/5" />
                <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white/15 text-white opacity-100 backdrop-blur-sm transition-opacity md:opacity-0 md:group-hover:opacity-100">
                  <FaInstagram aria-hidden="true" className="size-5" />
                </span>
                <span className="relative flex h-full flex-col justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/80">Reel / {reel.number}</span>
                  <span>
                    <span className="mb-3 block h-px w-10 bg-white/70" />
                    <span className="block max-w-[12ch] font-serif text-3xl leading-tight tracking-[-.04em] text-[#F6F5F0]">{reel.title}</span>
                    <span className="mt-4 block text-[10px] font-semibold uppercase tracking-[.16em] text-white/75">View Instagram Reel</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="instagram-reel-dialog-title"
        onClose={() => setSelectedReel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedReel(null);
        }}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-[28rem] overflow-y-auto rounded-2xl border border-[#D5C3AD] bg-[#1E1D1B] p-4 text-[#F6F5F0] shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        {selectedReel ? (
          <>
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 id="instagram-reel-dialog-title" className="font-serif text-xl text-[#F6F5F0]">{selectedReel.title}</h2>
              <button
                type="button"
                onClick={() => setSelectedReel(null)}
                className="rounded-full border border-white/30 px-3 py-2 text-xs font-semibold text-[#F6F5F0] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5C3AD]"
              >
                Close
              </button>
            </div>
            <div
              className="relative mx-auto aspect-[9/16] overflow-hidden bg-black"
              style={{ width: "min(82vw, 22rem, 40.5vh)" }}
            >
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`${selectedReel.url}embed/`}
                title={`Instagram Reel: ${selectedReel.title}`}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a
              href={selectedReel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#E4C9A6] underline decoration-[#E4C9A6]/50 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5C3AD]"
            >
              Open on Instagram <FaInstagram aria-hidden="true" className="size-4" />
            </a>
          </>
        ) : null}
      </dialog>
    </>
  );
}
