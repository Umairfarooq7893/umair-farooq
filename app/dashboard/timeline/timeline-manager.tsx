'use client'

import { useState, type FormEvent } from 'react'
import type { TimelineEntry } from '@/lib/timeline'
import { createTimelineEntry, deleteTimelineEntry } from './actions'

export function TimelineManager({
  initialEntries,
}: {
  initialEntries: TimelineEntry[]
}) {
  const [entries, setEntries] = useState(initialEntries)
  const [nextOrder, setNextOrder] = useState(
    initialEntries.reduce(
      (highest, entry) => Math.max(highest, entry.display_order),
      -1,
    ) + 1,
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
    setStatus('Adding timeline entry…')

    try {
      const result = await createTimelineEntry(
        formData.get('year'),
        formData.get('title'),
        formData.get('description'),
        formData.get('display_order'),
      )

      if (!result.ok) {
        setHasError(true)
        setStatus(result.message)
        return
      }

      setEntries((current) =>
        [...current, result.entry].sort(
          (left, right) =>
            left.display_order - right.display_order ||
            left.created_at.localeCompare(right.created_at),
        ),
      )
      setNextOrder((current) =>
        Math.max(current + 1, result.entry.display_order + 1),
      )
      form.reset()
      setStatus(result.message)
    } catch {
      setHasError(true)
      setStatus('We could not add this timeline entry. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(entry: TimelineEntry) {
    if (deletingId) return

    setDeletingId(entry.id)
    setHasError(false)
    setStatus('Deleting timeline entry…')

    try {
      const result = await deleteTimelineEntry(entry.id)
      if (!result.ok) {
        setHasError(true)
        setStatus(result.message)
        return
      }

      setEntries((current) => current.filter((item) => item.id !== entry.id))
      setStatus(result.message)
    } catch {
      setHasError(true)
      setStatus('We could not delete this timeline entry. Please try again.')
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
        <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
          <div className="space-y-2">
            <label
              className="block text-sm font-semibold text-[#403c36]"
              htmlFor="timeline-year"
            >
              Year
            </label>
            <input
              autoComplete="off"
              className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
              disabled={isSaving}
              id="timeline-year"
              maxLength={50}
              name="year"
              placeholder="2024"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              className="block text-sm font-semibold text-[#403c36]"
              htmlFor="timeline-title"
            >
              Title
            </label>
            <input
              autoComplete="off"
              className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
              disabled={isSaving}
              id="timeline-title"
              maxLength={300}
              name="title"
              placeholder="Launched Curiosity Podcast"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            className="block text-sm font-semibold text-[#403c36]"
            htmlFor="timeline-description"
          >
            Description
          </label>
          <textarea
            className="min-h-36 w-full resize-y border border-[#d8d1c7] bg-white px-4 py-3 text-base leading-7 text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
            disabled={isSaving}
            id="timeline-description"
            maxLength={5000}
            name="description"
            placeholder="Share what happened during this milestone…"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            className="block text-sm font-semibold text-[#403c36]"
            htmlFor="timeline-display-order"
          >
            Display order
          </label>
          <input
            className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60 sm:max-w-40"
            disabled={isSaving}
            id="timeline-display-order"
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
            {isSaving ? 'Adding…' : 'Add entry'}
          </button>
        </div>
      </form>

      <section aria-labelledby="timeline-list-title">
        <div className="mb-5 flex flex-col gap-3 border-b border-[#d5c3ad]/75 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-[#80674f]">Your content</p>
            <h2
              className="mt-2 font-serif text-3xl tracking-[-0.045em] sm:text-4xl"
              id="timeline-list-title"
            >
              Existing Timeline Entries
            </h2>
          </div>
          <span className="w-fit rounded-full border border-[#e4ded5] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#6d685f]">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d8d1c7] bg-white/55 px-6 py-10 text-center">
            <p className="font-serif text-xl tracking-[-0.03em] text-[#403c36]">
              No timeline entries yet
            </p>
            <p className="mt-2 text-sm text-[#81796e]">
              Add your first milestone above.
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {entries.map((entry) => (
              <li
                className="rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_4px_16px_rgba(61,53,43,0.04)] sm:p-6"
                key={entry.id}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-[#d5c3ad]/70 bg-[#f6f1e9] px-3 py-1 text-xs font-semibold text-[#6b543b]">
                        {entry.year}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a8379]">
                        Order {entry.display_order}
                      </span>
                    </div>
                    <h3 className="mt-3 break-words font-serif text-xl tracking-[-0.035em] text-[#292722]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#5f5a52]">
                      {entry.description}
                    </p>
                  </div>
                  <button
                    aria-label={`Delete timeline entry: ${entry.title}`}
                    className="shrink-0 rounded-full border border-[#e4ded5] px-3 py-2 text-xs font-semibold text-[#7b3b32] transition hover:border-[#c89a91] hover:bg-[#fff5f3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c5348] disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={deletingId !== null}
                    onClick={() => void handleDelete(entry)}
                    type="button"
                  >
                    {deletingId === entry.id ? 'Deleting…' : 'Delete'}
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
