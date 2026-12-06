'use client'

import { useState, type FormEvent } from 'react'
import { podcastCategories } from '@/lib/content'
import { getYoutubeVideoId, isPodcastCategory } from '@/lib/podcasts'
import { createPodcast } from './actions'

export function PodcastForm() {
  const [isPublished, setIsPublished] = useState(false)
  const [submissionState, setSubmissionState] = useState<
    'idle' | 'pending' | 'success' | 'error'
  >('idle')
  const [statusMessage, setStatusMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submissionState === 'pending') return

    const form = event.currentTarget
    const formData = new FormData(form)
    const title = String(formData.get('title') ?? '').trim()
    const description = String(formData.get('description') ?? '').trim()
    const youtubeUrl = String(formData.get('youtube_url') ?? '').trim()
    const category = String(formData.get('category') ?? '')

    if (!title || !description || !youtubeUrl || !isPodcastCategory(category)) {
      setSubmissionState('error')
      setStatusMessage('Add a title, description, YouTube link, and category before saving this podcast.')
      return
    }

    if (!getYoutubeVideoId(youtubeUrl)) {
      setSubmissionState('error')
      setStatusMessage('Enter a valid YouTube video link.')
      return
    }

    setSubmissionState('pending')
    setStatusMessage('Saving podcast...')

    try {
      const result = await createPodcast(formData)
      setSubmissionState(result.ok ? 'success' : 'error')
      setStatusMessage(result.message)

      if (result.ok) {
        form.reset()
        setIsPublished(false)
      }
    } catch {
      setSubmissionState('error')
      setStatusMessage('We could not save this podcast. Please try again later.')
    }
  }

  return (
    <form
      aria-busy={submissionState === 'pending'}
      className="space-y-6 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_8px_28px_rgba(61,53,43,0.06)] sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="space-y-2">
        <label
          className="block text-sm font-semibold text-[#403c36]"
          htmlFor="podcast-title"
        >
          Title
        </label>
        <input
          autoComplete="off"
          className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
          disabled={submissionState === 'pending'}
          id="podcast-title"
          maxLength={200}
          name="title"
          placeholder="Give this conversation a title"
          required
          type="text"
        />
      </div>

      <div className="space-y-2">
        <label
          className="block text-sm font-semibold text-[#403c36]"
          htmlFor="podcast-description"
        >
          Description
        </label>
        <textarea
          className="min-h-36 w-full resize-y border border-[#d8d1c7] bg-white px-4 py-3 text-base leading-7 text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
          disabled={submissionState === 'pending'}
          id="podcast-description"
          maxLength={5000}
          name="description"
          placeholder="Describe the episode or conversation"
          required
          rows={6}
        />
      </div>

      <div className="space-y-2">
        <label
          className="block text-sm font-semibold text-[#403c36]"
          htmlFor="podcast-youtube-url"
        >
          YouTube Link
        </label>
        <input
          autoComplete="url"
          className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
          disabled={submissionState === 'pending'}
          id="podcast-youtube-url"
          name="youtube_url"
          placeholder="https://www.youtube.com/watch?v=..."
          required
          type="url"
        />
      </div>

      <div className="space-y-2">
        <label
          className="block text-sm font-semibold text-[#403c36]"
          htmlFor="podcast-category"
        >
          Category
        </label>
        <select
          className="min-h-12 w-full border border-[#d8d1c7] bg-white px-4 py-3 text-base text-[#1e1d1b] outline-none transition focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
          disabled={submissionState === 'pending'}
          id="podcast-category"
          name="category"
          required
          defaultValue=""
        >
          <option value="" disabled>
            Select a category
          </option>
          {podcastCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <label className="flex cursor-pointer items-center justify-between gap-5 rounded-xl border border-[#e4ded5] bg-white px-4 py-4">
        <span>
          <span className="block text-sm font-semibold text-[#403c36]">
            Published
          </span>
          <span className="mt-1 block text-xs leading-5 text-[#81796e]">
            Published podcasts appear on the public Podcasts page.
          </span>
        </span>
        <span className="relative inline-flex h-7 w-12 shrink-0 items-center">
          <input
            aria-label="Published"
            checked={isPublished}
            className="peer sr-only"
            disabled={submissionState === 'pending'}
            name="published"
            onChange={(event) => setIsPublished(event.target.checked)}
            role="switch"
            type="checkbox"
            value="true"
          />
          <span className="absolute inset-0 rounded-full bg-[#d8d1c7] transition-colors peer-checked:bg-[#58715d] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#80674f] peer-disabled:opacity-60" />
          <span className="absolute left-1 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
        </span>
      </label>

      <div className="flex flex-col gap-4 border-t border-[#e4ded5] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p
          aria-live="polite"
          className={`min-h-5 text-sm ${submissionState === 'success' ? 'text-emerald-800' : submissionState === 'error' ? 'text-red-900' : 'text-[#6d685f]'}`}
          role={submissionState === 'error' ? 'alert' : 'status'}
        >
          {statusMessage}
        </p>
        <button
          className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#263b49] bg-[#263b49] px-6 py-3 text-xs font-semibold uppercase tracking-[.12em] text-white transition hover:bg-[#1e303c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7893a3] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={submissionState === 'pending'}
          type="submit"
        >
          {submissionState === 'pending' ? 'Saving...' : 'Save podcast'}
        </button>
      </div>
    </form>
  )
}
