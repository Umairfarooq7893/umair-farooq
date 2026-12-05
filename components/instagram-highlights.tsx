"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const instagramReels = [
  { shortcode: "DaadeF4tiDE", thumbnail: "/instagram/reel-01.jpg" },
  { shortcode: "DZ7Xn9-xNoO", thumbnail: "/instagram/reel-02.jpg" },
  { shortcode: "Dbre1zBSTmp", thumbnail: "/instagram/reel-03.jpg" },
  { shortcode: "DbiT4fpBWuh", thumbnail: "/instagram/reel-04.jpg" },
  { shortcode: "DafeG24t75b", thumbnail: "/instagram/reel-05.jpg" },
] as const;

export function InstagramHighlights({ className = "" }: { className?: string }) {
  const [selectedReel, setSelectedReel] = useState<(typeof instagramReels)[number] | null>(null);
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
    <section aria-labelledby="instagram-highlights-title" className={className}>
      <div className="mb-8 flex flex-col gap-3 border-b border-[#D5C3AD] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-[#80674F]">A little more in motion</p>
          <h2 id="instagram-highlights-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">
            Instagram highlights
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-[#6D685F] sm:text-right">
          Select a cover to watch its Reel here, or open it directly on Instagram.
        </p>
      </div>

      <ul
        aria-label="Instagram Reels"
        className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
        tabIndex={0}
      >
        {instagramReels.map((reel, index) => {
          const url = `https://www.instagram.com/reel/${reel.shortcode}/`;

          return (
            <li key={reel.shortcode} className="w-[min(76vw,260px)] shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setSelectedReel(reel)}
                aria-label={`Play Instagram Reel ${index + 1}`}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#D5C3AD]/70 bg-[#1E1D1B] text-left shadow-[0_18px_45px_rgba(54,43,32,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
              >
                <span className="relative block aspect-[9/16] overflow-hidden">
                  <Image
                    src={reel.thumbnail}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 76vw, 260px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20 group-focus-visible:bg-black/20 motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                  >
                    <span className="grid size-12 place-items-center rounded-full border border-white/80 bg-black/55 pl-1 text-xl text-white shadow-lg">
                      ▶
                    </span>
                  </span>
                </span>
              </button>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-10 items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#80674F] transition-colors hover:text-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
              >
                Open on Instagram <span aria-hidden="true">↗</span>
              </a>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="instagram-reel-dialog-title"
        onClose={() => setSelectedReel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="instagram-reel-dialog fixed inset-0 m-0 flex h-dvh w-screen max-h-none max-w-none items-center justify-center border-0 bg-black/95 p-4 text-white"
      >
        <div className="flex max-h-[90dvh] w-full max-w-[470px] flex-col">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 id="instagram-reel-dialog-title" className="eyebrow shrink-0 whitespace-nowrap text-[9px] text-white/75">
              Instagram Reel
            </h2>
            <div className="flex items-center gap-2">
              {selectedReel ? (
                <a
                  href={`https://www.instagram.com/reel/${selectedReel.shortcode}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.08em] text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Open on Instagram <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close Instagram Reel"
                className="grid size-10 place-items-center rounded-full border border-white/30 text-2xl leading-none text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>
          {selectedReel ? (
            <div className="relative mx-auto aspect-[9/16] w-[min(90vw,405px,42dvh)] overflow-hidden rounded-2xl border border-white/15 bg-black">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.instagram.com/reel/${selectedReel.shortcode}/embed/`}
                title={`Instagram Reel ${selectedReel.shortcode}`}
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}
        </div>
      </dialog>
    </section>
  );
}
