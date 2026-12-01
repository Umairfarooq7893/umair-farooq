export type Podcast = {
  slug: string;
  title: string;
  summary: string;
  guest?: string;
  publishedAt?: string;
  audioUrl?: string;
  body?: string[];
  featured?: boolean;
};

export type Writing = {
  slug: string;
  title: string;
  summary: string;
  publishedAt?: string;
  body?: string[];
  featured?: boolean;
};

export type Thought = {
  slug: string;
  title: string;
  summary: string;
};

// Add verified work here when episode, article, and thought details are provided.
export const podcasts: Podcast[] = [];
export const writings: Writing[] = [];
export const thoughts: Thought[] = [];

export function getPodcast(slug: string) {
  return podcasts.find((podcast) => podcast.slug === slug);
}

export function getWriting(slug: string) {
  return writings.find((writing) => writing.slug === slug);
}
