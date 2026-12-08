import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-to-content" href="#main-content">Skip to content</a>
      <Suspense fallback={<header className="site-header w-full px-5 py-3 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-[1440px] items-center justify-between"><Link href="/" aria-label="Umair Farooq, home" className="brand-mark font-serif">umair<span aria-hidden="true">.</span></Link><nav aria-label="Main navigation" className="hidden gap-4 md:flex"><Link className="nav-link" href="/faq">FAQ</Link><Link className="nav-link" href="/biography">Biography</Link><Link className="nav-link" href="/#about">About</Link><Link className="nav-link" href="/#work">Work</Link><Link className="nav-link" href="/podcasts">Podcasts</Link><Link className="nav-link" href="/writings">Writings</Link><Link className="nav-link" href="/#contact">Contact</Link></nav></div></header>}>
        <SiteHeader />
      </Suspense>
      <div id="main-content" tabIndex={-1} className="main-content-target">{children}</div>
      <SiteFooter />
    </>
  );
}
