import type { WritingCategory } from "@/lib/writing-categories";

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
  category?: PodcastCategory;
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
  category?: WritingCategory;
  publishedAt?: string;
  body?: string[];
  featured?: boolean;
  tags?: string[];
  /** Optional fields keep existing writing entries backward-compatible. */
  language?: WritingLanguage;
  sections?: WritingSection[];
};

export const podcasts: Podcast[] = [
  {
    slug: "from-ibm-to-quantum-with-dr-l-venkata-subramaniam",
    title: "From IBM to Quantum: Building India’s Deep-Tech Future with Dr. L. Venkata Subramaniam",
    summary: "Dr. L. Venkata Subramaniam reflects on leaving IBM to launch Qbit Force and help shift India from a technology consumer to a deep-tech creator. The conversation explores building domestic design–fabricate–test ecosystems inspired by India's 1980s auto-industry growth, moving past qubit-count hype toward full-stack and supply-chain strength, going beyond textbooks through hands-on engineering, and embracing failure as an essential part of research and innovation.",
    category: "CEOs & Entrepreneurs",
    guest: "Dr. L. Venkata Subramaniam",
    guestIntroduction: "CEO of Qbit Force, CTO of Qkrishi, former IBM Master Inventor, holder of 34 international patents, and author of Quantum Nation",
    youtubeVideoId: "pm0gvJWfBE4",
    featured: true,
  },
  {
    slug: "cbit-placements-core-vs-tech-careers-with-dr-n-l-n-reddy",
    title: "Cracking CBIT Placements & Core vs. Tech Careers with Dr. N. L. N. Reddy",
    summary: "Dr. N. L. N. Reddy breaks down how campus placements work at CBIT—from CGPA shortlisting, backlog rules, and the 1.5x and super-dream offer policies to why early prep, strong DSA, and real engineering depth matter far more than chasing grades or last-minute cramming. He also addresses core-branch challenges around pay and location, highlights GATE and PSU pathways, and explains why adopting AI as a productivity tool is essential for modern engineers.",
    category: "Education & Career",
    guest: "Dr. N. L. N. Reddy",
    guestIntroduction: "Advisor, Career Development Centre (CDC) at CBIT, with over three decades of experience and longtime placement leadership at the institute",
    youtubeVideoId: "wlHrOZOMsMQ",
  },
  {
    slug: "experiential-learning-ai-future-engineering-with-prof-g-chandramohan-reddy",
    title: "Experiential Learning, AI & The Future of Engineering with Prof. G. Chandramohan Reddy",
    summary: "Prof. G. Chandramohan Reddy discusses shifting engineering education from rote memorization to hands-on experiential learning, interdisciplinary teamwork, and real-world problem solving starting from the first year. He shares perspectives on using AI as a productivity collaborator rather than fearing job replacement, balancing academics with internships and startup culture, and staying grounded in fundamentals, adaptability, and perseverance as you build your career.",
    category: "Education & Career",
    guest: "Prof. G. Chandramohan Reddy",
    guestIntroduction: "Principal of Mahatma Gandhi Institute of Technology (MGIT) and seasoned academic administrator",
    youtubeVideoId: "GkqFZ2jytWY",
  },
  {
    slug: "careers-internships-future-cbit-with-prof-c-v-narasimhulu",
    title: "Careers, Internships & The Future of CBIT with Prof. C. V. Narasimhulu",
    summary: "Prof. C. V. Narasimhulu shares practical guidance on why engineering employability depends on coding, problem-solving, internships, and communication rather than grades alone. The conversation covers bridging the gap between classroom theory and industry expectations, weighing jobs against higher studies, building strong networks through campus clubs and societies, staying multidisciplinary and grounded in ethics, and CBIT's five-year vision to expand industry labs, centers of excellence, and high-package career opportunities.",
    category: "Education & Career",
    guest: "Prof. C. V. Narasimhulu",
    guestIntroduction: "Principal of Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad",
    youtubeVideoId: "MWqTndqKz7E",
  },
];

export function getPodcast(slug: string) {
  return podcasts.find((podcast) => podcast.slug === slug);
}

export function getRelatedPodcasts(podcast: Podcast) {
  return (podcast.relatedEpisodeSlugs ?? [])
    .map((slug) => getPodcast(slug))
    .filter((related): related is Podcast => Boolean(related));
}
