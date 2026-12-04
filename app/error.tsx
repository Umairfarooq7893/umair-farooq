"use client";

import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <div className="page-shell not-found-content">
          <p className="eyebrow mb-5 text-[#80674F]">A momentary pause</p>
          <h1 className="page-title font-serif">This page could not load.</h1>
          <p className="page-description mt-5">Please try again. If the issue continues, return to the home page.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button type="button" onClick={reset} className="nav-contact inline-flex">Try again <span aria-hidden="true">↻</span></button>
            <Link href="/" className="text-link">Return home</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
