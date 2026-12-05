import { BookingRequestForm } from "@/components/booking-request-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Book Me", "Request a podcast guest appearance, collaboration, or institutional conversation with Umair Farooq.", "/book-me");

export default function BookMePage() {
  return (
    <main className="min-h-[68vh] [color-scheme:dark] bg-[#1E1D1B] text-[#F6F5F0]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-5 py-14 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-24 lg:px-16 lg:py-28">
        <section aria-labelledby="book-me-title" className="self-start pt-2">
          <p className="text-[10px] font-semibold uppercase leading-relaxed tracking-[.16em] text-[#D5C3AD]">Podcast · Collaboration · Conversation</p>
          <h1 id="book-me-title" className="mt-6 max-w-[10ch] font-serif text-[clamp(2.7rem,6.3vw,6.2rem)] font-normal leading-[.98] tracking-[-.065em]">Let’s start a conversation.</h1>
          <p className="mt-6 max-w-[36rem] text-base leading-[1.85] text-[#D0CBC2] sm:text-lg">
            Whether you have a story to share, an idea to collaborate on, or an institutional conversation in mind, I’d be glad to hear from you.
          </p>

          <aside className="mt-10 max-w-[29rem] border-l-2 border-[#B89B7A] bg-[#292724] px-5 py-5">
            <span className="text-[10px] font-semibold uppercase leading-relaxed tracking-[.16em] text-[#D5C3AD]">01 / A NOTE</span>
            <p className="mt-3 font-serif text-lg leading-relaxed text-[#F6F5F0]">Requests are reviewed individually and are subject to confirmation.</p>
          </aside>

          <p className="mt-5 max-w-[28rem] text-sm leading-7 text-[#AAA49A]">
            This form sends your request for review. Submitting it does not confirm a booking.
          </p>
        </section>

        <BookingRequestForm />
      </div>
    </main>
  );
}
