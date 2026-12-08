import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

const footerLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Biography", href: "/biography" },
  { label: "Podcasts", href: "/podcasts" },
  { label: "Quotes", href: "/quotes" },
  { label: "Writings & Thoughts", href: "/writings" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-8 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
        <Link href="/" className="footer-brand font-serif">
          Umair Farooq<span aria-hidden="true">.</span>
        </Link>
        <p className="hidden text-sm text-[#D8C8B2] lg:block">Good conversations begin with curiosity.</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#CBB99F] sm:gap-x-6">
          {footerLinks.map((item) => (
            <Link key={item.href} className="footer-link" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="footer-link inline-flex items-center gap-2 text-xs">
          Back to top <ArrowUpRight />
        </Link>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 pb-5 sm:px-10 lg:px-16">
        <p className="text-[11px] leading-5 text-[#CBB99F]">© 2026 Umair Farooq</p>
      </div>
    </footer>
  );
}
