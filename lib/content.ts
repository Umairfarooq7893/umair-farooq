export const podcastCategories = [
  "Education & Career",
  "CEOs & Entrepreneurs",
  "Technology & Innovation",
  "Social Impact",
  "Personal Journeys",
] as const;

export type PodcastCategory = (typeof podcastCategories)[number];

export type Podcast = {
  slug: string;
  title: string;
  summary: string;
  category: PodcastCategory;
  guest?: string;
  guestIntroduction?: string;
  publishedAt?: string;
  /** Local thumbnail path under /public, for example /podcasts/episode.jpg. */
  thumbnail?: string;
  thumbnailAlt?: string;
  youtubeVideoId?: string;
  keyDiscussionPoints?: string[];
  relatedEpisodeSlugs?: string[];
  body?: string[];
  featured?: boolean;
};

export type WritingLanguage = "en" | "ur" | "ur-Latn";
export type WritingSection = {
  content: string;
  language?: WritingLanguage;
};

export type Writing = {
  slug: string;
  title: string;
  summary: string;
  publishedAt?: string;
  body?: string[];
  featured?: boolean;
  tags?: string[];
  /** Optional fields keep existing writing entries backward-compatible. */
  language?: WritingLanguage;
  sections?: WritingSection[];
};

// Add verified episodes and writing here when details are provided.
export const podcasts: Podcast[] = [];
export const writings: Writing[] = [];

export function getPodcast(slug: string) {
  return podcasts.find((podcast) => podcast.slug === slug);
}

export function getRelatedPodcasts(podcast: Podcast) {
  return (podcast.relatedEpisodeSlugs ?? [])
    .map((slug) => getPodcast(slug))
    .filter((related): related is Podcast => Boolean(related));
}

export function getWriting(slug: string) {
  return writings.find((writing) => writing.slug === slug);
}
