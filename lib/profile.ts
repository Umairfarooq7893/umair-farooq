export const profile = {
  name: "Umair Farooq",
  profession: "[Add your profession]",
  headline: "[Add a concise headline about the work you do]",
  tagline: "[Add your one-line tagline]",
  bio: [
    "[Add a sentence about your background and what brought you to this work.]",
    "[Add a sentence about the problems you enjoy solving and the people you work with.]",
    "[Add a sentence about what you are exploring or hoping to do next.]",
  ],
  location: "[City, country]",
} as const;

export const aboutStats = [
  { label: "Experience", value: "[Add years]" },
  { label: "Projects", value: "[Add count]" },
  { label: "Focus", value: "[Add specialty]" },
  { label: "Based in", value: profile.location },
] as const;
