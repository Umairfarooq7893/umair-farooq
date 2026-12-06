import { podcastCategories, type Podcast, type PodcastCategory } from "@/lib/content";

const youtubeHosts = new Set([
  "youtu.be",
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

export function isPodcastCategory(value: string): value is PodcastCategory {
  return podcastCategories.some((category) => category === value);
}

export function getYoutubeVideoId(value: string) {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }

  if (!youtubeHosts.has(url.hostname.toLowerCase())) return null;

  const videoId =
    url.hostname.toLowerCase() === "youtu.be"
      ? url.pathname.split("/").filter(Boolean)[0]
      : url.pathname === "/watch"
        ? url.searchParams.get("v")
        : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];

  return videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : null;
}

export type PublishedPodcastRecord = {
  id: string;
  title: string;
  description: string;
  youtube_url: string | null;
  category: string | null;
  created_at: string;
};

export function toPublishedPodcast(record: PublishedPodcastRecord): Podcast | null {
  const youtubeVideoId = record.youtube_url
    ? getYoutubeVideoId(record.youtube_url)
    : null;

  if (!youtubeVideoId || !record.category || !isPodcastCategory(record.category)) {
    return null;
  }

  const date = new Date(record.created_at);

  return {
    slug: record.id,
    title: record.title,
    summary: record.description,
    category: record.category,
    youtubeVideoId,
    ...(Number.isNaN(date.getTime())
      ? {}
      : { publishedAt: new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date) }),
  };
}
