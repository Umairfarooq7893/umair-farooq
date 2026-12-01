import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "About",
  description: "About Umair Farooq and the conversations, ideas, and writing collected here.",
};

export default function AboutPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <PageIntro
          eyebrow="About Umair"
          title="Curiosity is where it begins."
          description="I’m a host, writer, and curious mind drawn to the stories behind the people and ideas shaping our world."
        />
        <section aria-label="About Umair Farooq" className="about-content page-content">
          <p className="about-lead font-serif">Here, thoughtful conversations find room to breathe.</p>
          <p className="page-description max-w-2xl">This is a space for the conversations I host, the ideas I explore, and the writing that grows from both.</p>
        </section>
      </div>
    </main>
  );
}
