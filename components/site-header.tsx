import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { SiteNavigation, SiteNavigationFallback } from "@/components/site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header mx-auto w-full max-w-[1440px] px-5 py-5 sm:px-10 sm:py-6 lg:px-16">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-4 md:flex-nowrap md:gap-x-8">
        <Link href="/" aria-label="Umair Farooq, home" className="brand-mark font-serif">
          Umair Farooq
        </Link>
        <Suspense fallback={<SiteNavigationFallback />}>
          <SiteNavigation />
        </Suspense>
        <Link className="nav-contact order-2 md:order-3" href="/contact">
          Let’s connect <ArrowUpRight />
        </Link>
      </div>
    </header>
  );
}
