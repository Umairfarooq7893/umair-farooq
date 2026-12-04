import writingStore from "@/content/writings.json";
import type { Writing } from "@/lib/content";

export type { Writing, WritingLanguage, WritingSection } from "@/lib/content";

export const writings: Writing[] = writingStore;

export function getWriting(slug: string) {
  return writings.find((writing) => writing.slug === slug);
}
