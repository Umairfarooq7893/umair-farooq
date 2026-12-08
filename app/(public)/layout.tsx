import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-to-content" href="#main-content">Skip to content</a>
      <Suspense fallback={<header className="site-header w-full px-5 py-4 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-[1280px] items-center justify-between md:justify-center"><Link href="/" aria-label="Umair Farooq, home" className="font-serif text-lg tracking-[-.03em] text-[#F3EEE6] md:hidden">Umair Farooq</Link><nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex lg:gap-9"><Link className="py-1 text-sm font-medium text-[#A89E91]" href="/">Home</Link><Link className="py-1 text-sm font-medium text-[#A89E91]" href="/about">About</Link><Link className="py-1 text-sm font-medium text-[#A89E91]" href="/podcasts">Podcast</Link><Link className="py-1 text-sm font-medium text-[#A89E91]" href="/quotes">Quotes</Link><Link className="py-1 text-sm font-medium text-[#A89E91]" href="/book-me">Book a Podcast</Link><Link className="py-1 text-sm font-medium text-[#A89E91]" href="/faq">FAQ</Link><Link className="py-1 text-sm font-medium text-[#A89E91]" href="/contact">Contact</Link></nav></div></header>}>
        <SiteHeader />
      </Suspense>
      <div id="main-content" tabIndex={-1} className="main-content-target">{children}</div>
      <SiteFooter />
    </>
  );
}
