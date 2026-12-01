import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { EmptyState } from "@/components/empty-state";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact information for Umair Farooq.",
};

export default function ContactPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <PageIntro
          eyebrow="Contact"
          title="Let’s start a conversation."
          description="For podcast invitations, thoughtful ideas, and other enquiries."
        />
        <section aria-label="Contact information" className="page-content">
          <EmptyState
            title="Contact details are not configured yet."
            description="No email address or social contact channel has been provided for this site."
          />
          <Link href="/book-me" className="text-link mt-6 inline-flex items-center gap-3">
            View booking request page <ArrowUpRight />
          </Link>
        </section>
      </div>
    </main>
  );
}
