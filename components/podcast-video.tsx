"use client";

import { useState } from "react";
import Image from "next/image";

export function PodcastVideo({
  videoId,
  title,
  poster,
  sizes = "(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw",
}: {
  videoId: string;
  title: string;
  poster?: string;
  sizes?: string;
}) {
  const [play, setPlay] = useState(false);

  if (play) {
    return (
      <div className="relative aspect-video overflow-hidden bg-[#17130F]">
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
    <div className="group relative grid aspect-video place-items-center overflow-hidden bg-[#17130F]">
      {poster ? <Image src={poster} alt={`Cover image for ${title}`} fill sizes={sizes} className="object-cover transition-[filter] duration-300 group-hover:brightness-90 motion-reduce:transition-none" /> : null}
      <button
        type="button"
        onClick={() => setPlay(true)}
        aria-label={`Play video: ${title}`}
        className="absolute inset-0 z-[1] grid place-items-center focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D5C3AD]"
      >
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-full border border-[#D1AE78]/80 bg-[#0D0A08]/85 pl-1 text-xl text-white transition-transform group-hover:scale-105 motion-reduce:transition-none">▶</span>
      </button>
    </div>
  );
}
