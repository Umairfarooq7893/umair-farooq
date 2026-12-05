import Link from "next/link";
import { FaEnvelope, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { ArrowUpRight } from "@/components/icons";
import { ContactEnquiryForm } from "@/components/contact-enquiry-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contact", "Get in touch with Umair Farooq about conversations, collaborations, and enquiries.", "/contact");

const contactChannels = [
  { name: "Email", detail: "mirumair7275@gmail.com", href: "mailto:mirumair7275@gmail.com", external: false, marker: "01", icon: FaEnvelope },
  { name: "Instagram", detail: "https://www.instagram.com/mir_umair_farooq/", href: "https://www.instagram.com/mir_umair_farooq/", external: true, marker: "02", icon: FaInstagram },
  { name: "LinkedIn", detail: "https://www.linkedin.com/in/umair-farooq-5b9580380/", href: "https://www.linkedin.com/in/umair-farooq-5b9580380/", external: true, marker: "03", icon: FaLinkedin },
  { name: "YouTube", detail: "https://www.youtube.com/@umairf313", href: "https://www.youtube.com/@umairf313", external: true, marker: "04", icon: FaYoutube },
];

export default function ContactPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="grid gap-8 border-b border-[#D5C3AD]/75 pb-10 sm:pb-14 lg:grid-cols-[1.05fr_.95fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow mb-5 text-[#80674F]">Contact <span className="px-2">/</span> Open conversation</p>
            <h1 className="max-w-[11ch] font-serif text-[clamp(2.7rem,7.2vw,6.8rem)] leading-[.98] tracking-[-.065em] text-[#1E1D1B]">
              Let’s start a conversation.
            </h1>
          </div>
          <div className="max-w-xl lg:justify-self-end lg:pb-2">
            <p className="text-base leading-7 text-[#5D5851] sm:text-lg sm:leading-8">
              For visitors, organisations, podcast guests, and potential collaborators, this is a place to get in touch and share what you have in mind.
            </p>
            <Link href="/book-me" className="text-link mt-6 inline-flex items-center gap-3">
              Making a booking request? Visit Book Me <ArrowUpRight />
            </Link>
          </div>
        </header>

        <div className="grid gap-12 pt-10 sm:pt-14 lg:grid-cols-[.78fr_1.22fr] lg:gap-16 lg:pt-16">
          <aside aria-label="Contact channels" className="min-w-0 lg:pt-2">
            <div className="mb-5 flex items-center justify-between border-b border-[#D5C3AD] pb-3">
              <h2 className="eyebrow text-[#80674F]">Find me here</h2>
              <span className="text-[0.65rem] uppercase tracking-[.16em] text-[#8A8176]">Direct channels</span>
            </div>
            <ul className="divide-y divide-[#D5C3AD]/75">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;

                return (
                  <li key={channel.name} className="grid grid-cols-[2.5rem_1fr] gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-4">
                    <span aria-hidden="true" className="pt-1 font-serif text-lg text-[#B89B7A]">{channel.marker}</span>
                    <div className="min-w-0">
                      <h3 className="flex items-center gap-4 font-serif text-xl tracking-[-.025em] text-[#1E1D1B]">
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-[#80674F]" focusable="false" />
                        {channel.name}
                      </h3>
                      <a
                        className="mt-1 block w-full break-all text-sm leading-6 text-[#777067] underline decoration-[#B89B7A] underline-offset-4 transition-colors hover:text-[#80674F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80674F]"
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                      >
                        {channel.detail}
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </aside>

          <section aria-labelledby="enquiry-title" className="min-w-0">
            <ContactEnquiryForm />
          </section>
        </div>
      </div>
    </main>
  );
}
