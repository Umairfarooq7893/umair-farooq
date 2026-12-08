import Link from 'next/link'
import { connection } from 'next/server'
import type { Quote } from '@/lib/quotes'
import { requireAdmin } from '@/lib/supabase/admin'
import { QuoteManager } from './quote-manager'

export default async function QuotesAdminPage() {
  await connection()

  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from('quotes')
    .select('id, text, author, created_at')
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Unable to load quotes: ${error.message}`)
  }

  const quotes = (data ?? []) as Quote[]

  return (
    <main className="min-h-screen bg-[#f6f5f0] px-5 py-8 text-[#1e1d1b] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          className="inline-flex min-h-10 items-center text-sm text-[#6d685f] transition hover:text-[#1e1d1b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9c8161]"
          href="/dashboard"
        >
          <span aria-hidden="true" className="mr-2">←</span>
          Admin dashboard
        </Link>

        <header className="mb-8 mt-8 border-b border-[#d5c3ad]/75 pb-6 sm:mb-10 sm:mt-10 sm:pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b7052]">
            Publishing tools
          </p>
          <h1 className="mt-3 font-serif text-4xl tracking-[-0.06em] sm:text-5xl">
            Quotes
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6d685f] sm:text-base">
            Add and manage philosophical quotes displayed on your public Quotes
            page.
          </p>
        </header>

        <QuoteManager initialQuotes={quotes} />
      </div>
    </main>
  )
}
