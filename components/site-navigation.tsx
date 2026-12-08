"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "FAQ", href: "/faq" },
  { label: "Biography", href: "/biography" },
  { label: "Podcasts", href: "/podcasts" },
  { label: "Writings & Thoughts", href: "/writings" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function NavigationLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Main navigation" className="site-nav order-3 flex w-full flex-wrap items-center justify-start gap-x-2 gap-y-2 md:order-2 md:w-auto md:flex-nowrap md:gap-y-0 md:gap-x-2 lg:gap-x-3">
      {navigation.map((item) => {
        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            className="nav-link"
            href={item.href}
            aria-current={isActive ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteNavigation() {
  return <NavigationLinks pathname={usePathname()} />;
}

export function SiteNavigationFallback() {
  return <NavigationLinks pathname={null} />;
}
