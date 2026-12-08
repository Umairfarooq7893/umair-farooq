"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "/", matchPrefix: false },
  { label: "About", href: "/about", matchPrefix: true },
  { label: "Podcast", href: "/podcasts", matchPrefix: true },
  { label: "Quotes", href: "/quotes", matchPrefix: true },
  { label: "Book a Podcast", href: "/book-me", matchPrefix: true },
  { label: "FAQ", href: "/faq", matchPrefix: true },
  { label: "Contact", href: "/contact", matchPrefix: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header w-full px-5 py-4 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 md:justify-center">
        <Link
          href="/"
          aria-label="Umair Farooq, home"
          className="font-serif text-lg tracking-[-.03em] text-[#F3EEE6] md:hidden"
        >
          Umair Farooq
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle inline-flex h-10 w-10 items-center justify-center rounded border border-[#2A221A] text-[#F3EEE6] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} order-3 w-full flex-col items-stretch gap-1 border-t border-[#221B15] pt-3 md:order-1 md:flex md:w-auto md:flex-row md:items-center md:justify-center md:gap-7 md:border-0 md:pt-0 lg:gap-9`}
        >
          {navigation.map((item) => {
            const isActive = item.matchPrefix
              ? pathname === item.href || pathname.startsWith(`${item.href}/`)
              : pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`py-2 text-sm font-medium tracking-[.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D1AE78] md:py-1 ${
                  isActive
                    ? "text-[#F3EEE6]"
                    : "text-[#A89E91] hover:text-[#F3EEE6]"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
