'use client'

import { useEffect, useRef, useState } from 'react'

export type InstagramReel = {
  id: string
  title: string
  url: string
  shortcode: string
}

export function InstagramReelGallery({
  reels,
  hasError,
}: {
  reels: InstagramReel[]
  hasError: boolean
}) {
  const [selectedReel, setSelectedReel] = useState<InstagramReel | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedReel && !dialog.open) {
      dialog.showModal()
    } else if (!selectedReel && dialog.open) {
      dialog.close()
    }
  }, [selectedReel])

  return (
    <>
      <ul
        aria-label="Instagram Reels"
        className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
        tabIndex={0}
      >
        {hasError ? (
          <li className="w-full border-y border-[#D5C3AD] py-6 text-sm leading-7 text-[#6D685F]" role="alert">
            Instagram Reels could not be loaded right now. Please try again later.
          </li>
        ) : reels.length ? (
          reels.map((reel, index) => (
            <li key={reel.id} className="w-[min(76vw,260px)] shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setSelectedReel(reel)}
                aria-label={`Play ${reel.title}`}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#D5C3AD]/70 bg-[#1E1D1B] text-left shadow-[0_18px_45px_rgba(54,43,32,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
              >
                <span className="relative block aspect-[9/16] overflow-hidden bg-[radial-gradient(ellipse_at_75%_15%,rgba(184,155,122,.8),transparent_35%),linear-gradient(155deg,#80674F_0%,#493A2D_48%,#1E1D1B_100%)]">
                  <span aria-hidden="true" className="absolute -right-10 top-12 size-52 rounded-full border border-white/15" />
                  <span aria-hidden="true" className="absolute -right-2 top-20 size-36 rounded-full border border-white/20" />
                  <span aria-hidden="true" className="absolute -right-2 top-28 size-20 rounded-full border border-white/25" />
                  <span className="absolute inset-x-5 bottom-6">
                    <span className="block text-[10px] font-semibold uppercase tracking-[.18em] text-[#E8D5BD]">
                      Instagram Reel <span aria-hidden="true">/ {String(index + 1).padStart(2, '0')}</span>
                    </span>
                    <span className="mt-3 block font-serif text-2xl leading-tight tracking-[-.04em] text-white">
                      {reel.title}
                    </span>
                  </span>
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
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-10 items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#80674F] transition-colors hover:text-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80674F]"
              >
                Open on Instagram <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))
        ) : (
          <li className="w-[min(76vw,260px)] shrink-0 snap-start">
            <div className="relative grid aspect-[9/16] place-items-end overflow-hidden rounded-2xl border border-[#D5C3AD]/70 bg-[radial-gradient(ellipse_at_75%_15%,rgba(184,155,122,.8),transparent_35%),linear-gradient(155deg,#80674F_0%,#493A2D_48%,#1E1D1B_100%)] p-6 shadow-[0_18px_45px_rgba(54,43,32,0.14)]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#E8D5BD]">
                  Instagram Reels
                </p>
                <p className="mt-3 font-serif text-2xl leading-tight tracking-[-.04em] text-white">
                  New highlights are on their way.
                </p>
              </div>
            </div>
          </li>
        )}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="instagram-reel-dialog-title"
        onClose={() => setSelectedReel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
        className="instagram-reel-dialog fixed inset-0 m-0 flex h-dvh w-screen max-h-none max-w-none items-center justify-center border-0 bg-black/95 p-4 text-white"
      >
        <div className="flex max-h-[90dvh] w-full max-w-[470px] flex-col">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 id="instagram-reel-dialog-title" className="eyebrow shrink-0 whitespace-nowrap text-[9px] text-white/75">
              {selectedReel?.title ?? 'Instagram Reel'}
            </h2>
            <div className="flex items-center gap-2">
              {selectedReel ? (
                <a
                  href={selectedReel.url}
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
                title={selectedReel.title}
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}
        </div>
      </dialog>
    </>
  )
}
