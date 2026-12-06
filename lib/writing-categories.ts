export const writingCategories = [
  "Social Criticism",
  "Technology Criticism",
  "Unnecessary Systems",
  "Education System",
  "Created Systems",
] as const;

export type WritingCategory = (typeof writingCategories)[number];

export function isWritingCategory(value: unknown): value is WritingCategory {
  return (
    typeof value === "string" &&
    writingCategories.some((category) => category === value)
  );
}
