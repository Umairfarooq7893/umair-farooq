import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteUrl = configuredSiteUrl ? new URL(configuredSiteUrl).origin : undefined;

export function pageMetadata(title: string, description: string, path?: string): Metadata {
  const socialTitle = title === "Home" ? "Umair Farooq | Conversations & Ideas" : `${title} | Umair Farooq`;
  const canonicalUrl = path && siteUrl ? new URL(path, `${siteUrl.replace(/\/$/, "")}/`) : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title: socialTitle,
      description,
      siteName: "Umair Farooq",
      ...(siteUrl ? {
        ...(canonicalUrl ? { url: canonicalUrl } : {}),
        images: [{ url: new URL("/opengraph-image", siteUrl), width: 1200, height: 630, alt: "Umair Farooq — Conversations & Ideas" }],
      } : {}),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(siteUrl ? { images: [new URL("/opengraph-image", siteUrl)] } : {}),
    },
  };
}
