"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "FAQ", href: "/faq", path: "/faq" },
  { label: "Biography", href: "/biography", path: "/biography" },
  { label: "Podcasts", href: "/podcasts", path: "/podcasts" },
  { label: "Writings & Thoughts", href: "/writings", path: "/writings" },
  { label: "About", href: "/about", path: "/about" },
  { label: "Contact", href: "/contact", path: "/contact" },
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
    <header className="site-header w-full px-5 py-3 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3">
        <Link href="/" aria-label="Umair Farooq, home" className="brand-mark font-serif">
          Umair Farooq
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] md:hidden"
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
          className={`${menuOpen ? "flex" : "hidden"} site-nav order-3 w-full flex-col items-stretch gap-1 border-t border-[var(--line)] pt-3 md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:border-0 md:pt-0`}
        >
          {navigation.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className="nav-link rounded-full px-3 py-2.5 md:px-3 md:py-2"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link className="nav-contact order-2 md:order-3" href="/book-me">Let’s Talk</Link>
      </div>
    </header>
  );
}
