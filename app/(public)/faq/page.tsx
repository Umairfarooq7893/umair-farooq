import { Suspense } from 'react'
import { connection } from 'next/server'
import { FAQAccordion } from '@/components/faq-accordion'
import type { FAQ } from '@/lib/faqs'
import { pageMetadata } from '@/lib/seo'
import { createClient } from '@/lib/supabase/server'

export const metadata = pageMetadata(
  'FAQ',
  'Answers to common questions about Umair Farooq, his conversations, writing, and collaborations.',
  '/faq',
)

async function FAQContent() {
  await connection()

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('faqs')
    .select('id, question, answer, display_order, created_at')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) {
    throw new Error(`Unable to load FAQs: ${error.message}`)
  }

  const faqs = (data ?? []) as FAQ[]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {faqs.length > 0 ? (
        <FAQAccordion faqs={faqs} />
      ) : (
        <p className="border-y border-[#40352B] py-8 text-base leading-7 text-[#D8C8B2]">
          The answers are being gathered. Please check back soon.
        </p>
      )}
    </>
  )
}

export default function FAQPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="relative overflow-hidden border-b border-[#40352B] pb-12 sm:pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-[#C6A16D]/20 sm:-right-12 sm:-top-44 sm:size-[30rem]"
          />
          <div className="relative">
            <p className="eyebrow text-[#D8BE9D]">
              A little clarity <span className="px-2">/</span> FAQ
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3.5rem,9vw,8rem)] leading-[.9] tracking-[-.075em] text-[#F3EEE6]">
              Good questions.
              <br />
              Clear answers.
            </h1>
            <p className="mt-6 max-w-xl font-serif text-lg leading-8 text-[#D8C8B2] sm:text-xl">
              A few things you might be wondering about.
            </p>
          </div>
        </header>

        <section aria-label="Frequently asked questions" className="mx-auto mt-10 max-w-4xl sm:mt-14">
          <Suspense
            fallback={
              <p className="animate-pulse border-y border-[#40352B] py-8 text-sm text-[#D8C8B2]" role="status">
                Loading questions…
              </p>
            }
          >
            <FAQContent />
          </Suspense>
        </section>
      </div>
    </main>
  )
}
