import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteUrl = configuredSiteUrl ? new URL(configuredSiteUrl).origin : undefined;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    ...(siteUrl ? { alternates: { canonical: new URL(path, `${siteUrl.replace(/\/$/, "")}/`) } } : {}),
    openGraph: {
      title,
      description,
      ...(siteUrl ? {
        url: new URL(path, `${siteUrl.replace(/\/$/, "")}/`),
        images: [{ url: new URL("/opengraph-image", siteUrl), width: 1200, height: 630, alt: "Umair Farooq — Conversations & Ideas" }],
      } : {}),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(siteUrl ? { images: [new URL("/opengraph-image", siteUrl)] } : {}),
    },
  };
}
