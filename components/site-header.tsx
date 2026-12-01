import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

const navigation = [
  { label: "Podcasts", href: "/podcasts" },
  { label: "Writings", href: "/writings" },
  { label: "Thoughts", href: "/thoughts" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header mx-auto w-full max-w-[1440px] px-5 py-5 sm:px-10 sm:py-6 lg:px-16">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 md:flex-nowrap">
        <Link href="/" aria-label="Umair Farooq, home" className="brand-mark font-serif">
          umair<span aria-hidden="true">.</span>
        </Link>
        <nav aria-label="Main navigation" className="site-nav order-3 flex w-full items-center justify-between gap-3 border-t border-[#E5E0D8] pt-3 md:order-2 md:w-auto md:justify-start md:gap-5 md:border-0 md:pt-0 lg:gap-7">
          {navigation.map((item) => (
            <Link key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="nav-contact order-2 md:order-3" href="/book-me">
          Let’s talk <ArrowUpRight />
        </Link>
      </div>
    </header>
  );
}
