import { ArrowUpRight } from "@/components/icons";

type PodcastEpisodeVideoProps = {
  videoId: string;
  title: string;
};

export function PodcastEpisodeVideo({ videoId, title }: PodcastEpisodeVideoProps) {
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;

  return (
    <div>
      <div className="relative aspect-video overflow-hidden bg-[#1E1D1B]">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`}
          title={`YouTube video: ${title}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <a
        className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-full bg-[#80674F] px-5 py-3 text-xs font-semibold uppercase tracking-[.12em] text-[#F6F5F0] transition-colors hover:bg-[#1E1D1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E7457] motion-reduce:transition-none"
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Watch on YouTube <ArrowUpRight />
      </a>
    </div>
  );
}
