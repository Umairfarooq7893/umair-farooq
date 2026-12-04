import type { Metadata } from "next";

export function pageMetadata(title: string, description: string): Metadata {
  const socialTitle = title === "Home" ? "Umair Farooq | Conversations & Ideas" : `${title} | Umair Farooq`;

  return {
    title,
    description,
    openGraph: { title: socialTitle, description, siteName: "Umair Farooq", type: "website" },
    twitter: { card: "summary", title: socialTitle, description },
  };
}
