import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

const footerLinks = [
  { label: "Podcasts", href: "/podcasts" },
  { label: "Writings & Thoughts", href: "/writings" },
  { label: "About", href: "/about" },
  { label: "Book me", href: "/book-me" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E4DED5] bg-[#F6F5F0]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-8 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
        <Link href="/" className="footer-brand font-serif">
          Umair Farooq<span aria-hidden="true">.</span>
        </Link>
        <p className="hidden text-sm text-[#514D46] lg:block">Good conversations begin with curiosity.</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#6D685F] sm:gap-x-6">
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
        <p className="text-[11px] leading-5 text-[#6D685F]">© 2026 Umair Farooq</p>
      </div>
    </footer>
  );
}
