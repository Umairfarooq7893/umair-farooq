'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

export type InstagramReel = {
  id: string
  title: string
  url: string
  shortcode: string
  thumbnailUrl?: string
}

function ReelPlayBadge() {
  return (
    <span className="grid size-14 place-items-center rounded-full border border-white/75 bg-black/45 text-white shadow-lg backdrop-blur-sm transition-colors group-hover:bg-black/60">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-6 fill-current">
        <path d="M8.25 5.76c0-.76.83-1.23 1.49-.84l10.03 6.03a1.22 1.22 0 0 1 0 2.1L9.74 19.08a.97.97 0 0 1-1.49-.83V5.76Z" />
      </svg>
    </span>
  )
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
      {hasError ? (
        <p className="mb-4 text-sm leading-7 text-[#CBB99F]" role="alert">
          Instagram Reels could not be loaded right now. Please try again later.
        </p>
      ) : null}
      <ul
        aria-label="Instagram Reels"
        className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D]"
        tabIndex={0}
      >
        {reels.map((reel) => (
          <li key={reel.id} className="w-[min(76vw,260px)] shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setSelectedReel(reel)}
              aria-label={`Play Instagram Reel: ${reel.title}`}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[#40352B] shadow-[0_18px_45px_rgba(0,0,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D]"
            >
              <span className="relative block aspect-[9/16] overflow-hidden bg-[#17130F]">
                {reel.thumbnailUrl ? (
                  <>
                    <Image
                      src={reel.thumbnailUrl}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 76vw, 260px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.035] group-focus-visible:scale-[1.035] motion-reduce:transition-none"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <ReelPlayBadge />
                    </span>
                  </>
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-full w-full flex-col justify-between bg-[linear-gradient(155deg,#2A1F14_0%,#17130F_55%,#0D0A08_100%)] p-5 text-left"
                  >
                    <span className="relative z-[1] flex shrink-0 items-center justify-between text-[9px] font-semibold uppercase tracking-[.16em] text-[#D8BE9D]">
                      <span>Instagram Reel</span>
                      <span className="font-serif text-xs tracking-[-.08em] text-[#D1AE78]">UF</span>
                    </span>
                    <span className="relative my-2 flex flex-1 items-center justify-center">
                      <span className="pointer-events-none absolute aspect-square w-[92%] rounded-full border border-[#D1AE78]/15" />
                      <span className="pointer-events-none absolute aspect-square w-[64%] rounded-full border border-[#D1AE78]/25" />
                      <span className="relative z-[1]">
                        <ReelPlayBadge />
                      </span>
                    </span>
                    <span className="relative z-[1] line-clamp-3 shrink-0 pt-2 font-serif text-base leading-snug tracking-[-.02em] text-[#F3EEE6] sm:text-lg">
                      {reel.title}
                    </span>
                  </span>
                )}
              </span>
            </button>
            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-10 items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#D8BE9D] transition-colors hover:text-[#F3EEE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D]"
            >
              Open on Instagram <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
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
