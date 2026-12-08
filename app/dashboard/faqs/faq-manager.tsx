'use client'

import { useState, type FormEvent } from 'react'
import type { FAQ } from '@/lib/faqs'
import { createFaq, deleteFaq } from './actions'

export function FAQManager({ initialFaqs }: { initialFaqs: FAQ[] }) {
  const [faqs, setFaqs] = useState(initialFaqs)
  const [nextOrder, setNextOrder] = useState(
    initialFaqs.reduce((highest, faq) => Math.max(highest, faq.display_order), -1) + 1,
  )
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
    setStatus('Adding FAQ…')

    try {
      const result = await createFaq(
        formData.get('question'),
        formData.get('answer'),
        formData.get('display_order'),
      )

      if (!result.ok) {
        setHasError(true)
        setStatus(result.message)
        return
      }

      setFaqs((current) =>
        [...current, result.faq].sort(
          (left, right) =>
            left.display_order - right.display_order ||
            left.created_at.localeCompare(right.created_at),
        ),
      )
      setNextOrder((current) => Math.max(current + 1, result.faq.display_order + 1))
      form.reset()
      setStatus(result.message)
    } catch {
      setHasError(true)
      setStatus('We could not add this FAQ. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(faq: FAQ) {
    if (deletingId) return

    setDeletingId(faq.id)
    setHasError(false)
    setStatus('Deleting FAQ…')

    try {
      const result = await deleteFaq(faq.id)
      if (!result.ok) {
        setHasError(true)
        setStatus(result.message)
        return
      }

      setFaqs((current) => current.filter((item) => item.id !== faq.id))
      setStatus(result.message)
    } catch {
      setHasError(true)
      setStatus('We could not delete this FAQ. Please try again.')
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
            htmlFor="faq-question"
          >
            Question
          </label>
          <input
            autoComplete="off"
            className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
            disabled={isSaving}
            id="faq-question"
            maxLength={500}
            name="question"
            placeholder="What would you like people to know?"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            className="block text-sm font-semibold text-[#403c36]"
            htmlFor="faq-answer"
          >
            Answer
          </label>
          <textarea
            className="min-h-36 w-full resize-y border border-[#d8d1c7] bg-white px-4 py-3 text-base leading-7 text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
            disabled={isSaving}
            id="faq-answer"
            maxLength={10_000}
            name="answer"
            placeholder="Write a clear, helpful answer…"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            className="block text-sm font-semibold text-[#403c36]"
            htmlFor="faq-display-order"
          >
            Display order
          </label>
          <input
            className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60 sm:max-w-40"
            disabled={isSaving}
            id="faq-display-order"
            max={10_000}
            min={0}
            name="display_order"
            onChange={(event) => setNextOrder(Number(event.currentTarget.value))}
            required
            type="number"
            value={nextOrder}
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
            {isSaving ? 'Adding…' : 'Add FAQ'}
          </button>
        </div>
      </form>

      <section aria-labelledby="faq-list-title">
        <div className="mb-5 flex flex-col gap-3 border-b border-[#d5c3ad]/75 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-[#80674f]">Your content</p>
            <h2
              className="mt-2 font-serif text-3xl tracking-[-0.045em] sm:text-4xl"
              id="faq-list-title"
            >
              Existing FAQs
            </h2>
          </div>
          <span className="w-fit rounded-full border border-[#e4ded5] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#6d685f]">
            {faqs.length} {faqs.length === 1 ? 'question' : 'questions'}
          </span>
        </div>

        {faqs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d8d1c7] bg-white/55 px-6 py-10 text-center">
            <p className="font-serif text-xl tracking-[-0.03em] text-[#403c36]">
              No FAQs yet
            </p>
            <p className="mt-2 text-sm text-[#81796e]">
              Add your first question above.
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {faqs.map((faq) => (
              <li
                className="rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_4px_16px_rgba(61,53,43,0.04)] sm:p-6"
                key={faq.id}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a8379]">
                      Order {faq.display_order}
                    </p>
                    <h3 className="mt-2 break-words font-serif text-xl tracking-[-0.035em] text-[#292722]">
                      {faq.question}
                    </h3>
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-[#5f5a52]">
                      {faq.answer}
                    </p>
                  </div>
                  <button
                    aria-label={`Delete FAQ: ${faq.question}`}
                    className="shrink-0 rounded-full border border-[#e4ded5] px-3 py-2 text-xs font-semibold text-[#7b3b32] transition hover:border-[#c89a91] hover:bg-[#fff5f3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c5348] disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={deletingId !== null}
                    onClick={() => void handleDelete(faq)}
                    type="button"
                  >
                    {deletingId === faq.id ? 'Deleting…' : 'Delete'}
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
