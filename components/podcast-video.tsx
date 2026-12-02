"use client";

import { useState } from "react";
import Image from "next/image";

export function PodcastVideo({ videoId, title, poster }: { videoId: string; title: string; poster?: string }) {
  const [play, setPlay] = useState(false);

  if (play) {
    return (
      <div className="relative aspect-video overflow-hidden bg-[#1E1D1B]">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`}
          title={`YouTube video: ${title}`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden bg-[#292724]">
      {poster ? <Image src={poster} alt={`Cover image for ${title}`} fill sizes="(max-width: 767px) 100vw, 90vw" className="object-cover opacity-70" /> : null}
      <button type="button" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`} className="relative z-[1] inline-flex min-h-14 items-center gap-3 border border-[#F6F5F0]/70 bg-[#1E1D1B]/90 px-6 py-4 text-sm font-medium text-[#F6F5F0] transition-colors hover:bg-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5C3AD] motion-reduce:transition-none">
        <span aria-hidden="true" className="text-lg">▶</span> Play conversation
      </button>
    </div>
  );
}
