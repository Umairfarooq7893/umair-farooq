'use client'

import { useState, type FormEvent } from 'react'
import type { Quote } from '@/lib/quotes'
import { createQuote, deleteQuote } from './actions'

function formatTimestamp(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(date)
}

export function QuoteManager({ initialQuotes }: { initialQuotes: Quote[] }) {
  const [quotes, setQuotes] = useState(initialQuotes)
  const [isSaving, setIsSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [status, setStatus] = useState('')
  const [hasError, setHasError] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSaving) return

    const form = event.currentTarget
    const formData = new FormData(form)
    setIsSaving(true)
    setHasError(false)
    setStatus('Adding quote…')

    try {
      const result = await createQuote(
        formData.get('text'),
        formData.get('author'),
      )

      if (!result.ok) {
        setHasError(true)
        setStatus(result.message)
        return
      }

      setQuotes((current) => [result.quote, ...current])
      form.reset()
      setStatus(result.message)
    } catch {
      setHasError(true)
      setStatus('We could not add this quote. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(quote: Quote) {
    if (deletingId) return

    setDeletingId(quote.id)
    setHasError(false)
    setStatus('Deleting quote…')

    try {
      const result = await deleteQuote(quote.id)
      if (!result.ok) {
        setHasError(true)
        setStatus(result.message)
        return
      }

      setQuotes((current) => current.filter((item) => item.id !== quote.id))
      setStatus(result.message)
    } catch {
      setHasError(true)
      setStatus('We could not delete this quote. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="space-y-10">
      <form
        aria-busy={isSaving}
        className="space-y-5 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_8px_28px_rgba(61,53,43,0.06)] sm:p-8"
        onSubmit={handleSubmit}
      >
        <div className="space-y-2">
          <label
            className="block text-sm font-semibold text-[#403c36]"
            htmlFor="quote-text"
          >
            Quote
          </label>
          <textarea
            className="min-h-36 w-full resize-y border border-[#d8d1c7] bg-white px-4 py-3 text-base leading-7 text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
            disabled={isSaving}
            id="quote-text"
            maxLength={5000}
            name="text"
            placeholder="Write a philosophical quote or reflection…"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            className="block text-sm font-semibold text-[#403c36]"
            htmlFor="quote-author"
          >
            Author
          </label>
          <input
            autoComplete="off"
            className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60 sm:max-w-sm"
            defaultValue="Umair Farooq"
            disabled={isSaving}
            id="quote-author"
            maxLength={200}
            name="author"
            placeholder="Umair Farooq"
            type="text"
          />
        </div>

        <div className="flex flex-col gap-4 border-t border-[#e4ded5] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p
            aria-live="polite"
            className={`min-h-5 text-sm ${hasError ? 'text-red-900' : 'text-[#6d685f]'}`}
            role={hasError ? 'alert' : 'status'}
          >
            {status}
          </p>
          <button
            className="inline-flex min-h-12 items-center justify-center border border-[#263b49] bg-[#263b49] px-6 py-3 text-xs font-semibold uppercase tracking-[.12em] text-white transition hover:bg-[#1e303c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7893a3] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSaving}
            type="submit"
          >
            {isSaving ? 'Adding…' : 'Add quote'}
          </button>
        </div>
      </form>

      <section aria-labelledby="quotes-list-title">
        <div className="mb-5 flex flex-col gap-3 border-b border-[#d5c3ad]/75 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-[#80674f]">Your content</p>
            <h2
              className="mt-2 font-serif text-3xl tracking-[-0.045em] sm:text-4xl"
              id="quotes-list-title"
            >
              Existing Quotes
            </h2>
          </div>
          <span className="w-fit rounded-full border border-[#e4ded5] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#6d685f]">
            {quotes.length} {quotes.length === 1 ? 'quote' : 'quotes'}
          </span>
        </div>

        {quotes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d8d1c7] bg-white/55 px-6 py-10 text-center">
            <p className="font-serif text-xl tracking-[-0.03em] text-[#403c36]">
              No quotes yet
            </p>
            <p className="mt-2 text-sm text-[#81796e]">
              Add your first quote above.
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {quotes.map((quote) => (
              <li
                className="rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_4px_16px_rgba(61,53,43,0.04)] sm:p-6"
                key={quote.id}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0">
                    <blockquote className="whitespace-pre-line break-words font-serif text-xl leading-relaxed tracking-[-0.025em] text-[#292722]">
                      “{quote.text}”
                    </blockquote>
                    <p className="mt-3 text-xs font-medium text-[#6d685f]">
                      — {quote.author}
                      {quote.created_at ? (
                        <span className="ml-3 text-[#8a8379]">
                          · {formatTimestamp(quote.created_at)}
                        </span>
                      ) : null}
                    </p>
                  </div>
                  <button
                    aria-label={`Delete quote: ${quote.text.slice(0, 60)}`}
                    className="shrink-0 rounded-full border border-[#e4ded5] px-3 py-2 text-xs font-semibold text-[#7b3b32] transition hover:border-[#c89a91] hover:bg-[#fff5f3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c5348] disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={deletingId !== null}
                    onClick={() => void handleDelete(quote)}
                    type="button"
                  >
                    {deletingId === quote.id ? 'Deleting…' : 'Delete'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
