import { metric } from '@vercel/functions'
import { Suspense } from 'react'
import { connection } from 'next/server'
import type { Quote } from '@/lib/quotes'
import { pageMetadata } from '@/lib/seo'
import { createClient } from '@/lib/supabase/server'

export const metadata = pageMetadata(
  'Quotes',
  'Philosophical quotes, reflections, and ideas worth returning to by Umair Farooq.',
  '/quotes',
)

async function loadQuotes() {
  await connection()

  const supabase = await createClient()
  const startedAt = performance.now()
  let outcome = 'error'

  try {
    const result = await supabase
      .from('quotes')
      .select('id, text, author, created_at')
      .order('created_at', { ascending: false })

    outcome = result.error ? 'error' : 'success'
    return result
  } finally {
    metric('quotes.fetch', 1, { outcome })
    metric('quotes.fetch.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}

async function QuotesContent() {
  const { data, error } = await loadQuotes()

  if (error) {
    return (
      <p
        className="border-y border-[#241D16] py-8 text-sm leading-7 text-[#CBB99F]"
        role="alert"
      >
        Quotes could not be loaded right now. Please try again later.
      </p>
    )
  }

  const quotes = (data ?? []) as Quote[]

  if (quotes.length === 0) {
    return (
      <div className="border-y border-[#241D16] py-12 sm:py-16">
        <p className="eyebrow text-[#D1AE78]">An ongoing collection</p>
        <h2 className="mt-4 font-serif text-3xl tracking-[-.03em] text-[#F3EEE6]">
          The page is waiting for its first line.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-[#9E9487] sm:text-base">
          Philosophical reflections and notes will appear here as they are
          published.
        </p>
      </div>
    )
  }

  return (
    <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
      {quotes.map((quote, index) => (
        <figure
          className="mb-6 break-inside-avoid rounded-md border border-[#241D16] bg-[#110D0A] p-7 transition-colors hover:border-[#D1AE78]/50 sm:p-8"
          key={quote.id}
        >
          <span
            aria-hidden="true"
            className="block font-serif text-5xl leading-[.75] text-[#D1AE78]/65"
          >
            “
          </span>
          <blockquote className="mt-4 whitespace-pre-line font-serif text-xl leading-relaxed tracking-[-.02em] text-[#F3EEE6] sm:text-[1.4rem]">
            {quote.text}
          </blockquote>
          <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-[#221B15] pt-4 text-xs">
            <span className="font-medium tracking-[.02em] text-[#D1AE78]">
              — {quote.author || 'Umair Farooq'}
            </span>
            <span
              aria-hidden="true"
              className="tabular-nums tracking-[.12em] text-[#8E8375]"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function QuotesPage() {
  return (
    <main className="min-h-[68vh] bg-[#0D0A08] text-[#F3EEE6]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
        <header className="relative overflow-hidden border-b border-[#221B15] pb-12 sm:pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-[#D1AE78]/15 sm:-right-12 sm:-top-44 sm:size-[28rem]"
          />
          <div className="relative">
            <p className="eyebrow text-[#D1AE78]">
              Reflections <span className="px-2 text-[#8E8375]">/</span> Quotes
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[.92] tracking-[-.05em] text-white">
              Thoughts distilled.
            </h1>
            <p className="mt-6 max-w-xl font-serif text-lg leading-8 text-[#A89E91] sm:text-xl">
              Philosophical notes, observations, and ideas worth returning to.
            </p>
          </div>
        </header>

        <section aria-label="Quotes collection" className="mt-12 sm:mt-16">
          <Suspense
            fallback={
              <p
                className="animate-pulse border-y border-[#221B15] py-8 text-sm text-[#A89E91]"
                role="status"
              >
                Loading quotes…
              </p>
            }
          >
            <QuotesContent />
          </Suspense>
        </section>
      </div>
    </main>
  )
}
