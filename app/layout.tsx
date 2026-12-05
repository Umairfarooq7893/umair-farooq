import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  // Localhost is only a development fallback; deployments should set NEXT_PUBLIC_SITE_URL.
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: {
    default: "Umair Farooq | Conversations & Ideas",
    template: "%s | Umair Farooq",
  },
  description:
    "Thoughtful conversations, podcasts, and writing from Umair Farooq.",
  openGraph: {
    type: "website",
    siteName: "Umair Farooq",
    title: "Umair Farooq | Conversations & Ideas",
    description: "Thoughtful conversations, podcasts, and writing from Umair Farooq.",
    ...(siteUrl ? { images: [{ url: new URL("/opengraph-image", siteUrl), width: 1200, height: 630, alt: "Umair Farooq — Conversations & Ideas" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Umair Farooq | Conversations & Ideas",
    description: "Thoughtful conversations, podcasts, and writing from Umair Farooq.",
    ...(siteUrl ? { images: [new URL("/opengraph-image", siteUrl)] } : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
