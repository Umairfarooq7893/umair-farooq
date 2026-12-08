'use client'

import Image from 'next/image'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { createClient } from '@/lib/supabase/client'
import { saveBiography } from './actions'

const imageBucket = 'biography'
const maxImageSize = 10 * 1024 * 1024
const maxImages = 20
const imageExtensions: Record<string, string> = {
  'image/avif': 'avif',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

export function BiographyForm({
  initialContent,
  initialImages,
}: {
  initialContent: string
  initialImages: string[]
}) {
  const [content, setContent] = useState(initialContent)
  const [images, setImages] = useState(initialImages)
  const [files, setFiles] = useState<File[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [status, setStatus] = useState('')
  const [hasError, setHasError] = useState(false)

  function handleFileSelection(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.currentTarget.files ?? [])
    event.currentTarget.value = ''

    const unsupportedFile = selectedFiles.find(
      (file) => !imageExtensions[file.type] || file.size > maxImageSize,
    )
    if (unsupportedFile) {
      setHasError(true)
      setStatus('Use JPG, PNG, WebP, or AVIF images smaller than 10 MB.')
      return
    }

    if (images.length + files.length + selectedFiles.length > maxImages) {
      setHasError(true)
      setStatus(`A biography can contain up to ${maxImages} images.`)
      return
    }

    setFiles((currentFiles) => [...currentFiles, ...selectedFiles])
    setHasError(false)
    setStatus('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSaving) return

    setIsSaving(true)
    setHasError(false)
    setStatus('Saving biography…')

    const supabase = createClient()
    const uploadedPaths: string[] = []

    try {
      const uploadedUrls: string[] = []

      for (const file of files) {
        const path = `${crypto.randomUUID()}.${imageExtensions[file.type]}`
        const { error } = await supabase.storage
          .from(imageBucket)
          .upload(path, file, {
            cacheControl: '31536000',
            contentType: file.type,
            upsert: false,
          })

        if (error) {
          const cleanup = uploadedPaths.length
            ? await supabase.storage.from(imageBucket).remove(uploadedPaths)
            : null
          const cleanupNote = cleanup?.error
            ? ' Some uploaded files may need to be removed from Storage manually.'
            : ''
          setHasError(true)
          setStatus(`An image could not be uploaded. ${error.message}${cleanupNote}`)
          return
        }

        uploadedPaths.push(path)
        const { data } = supabase.storage.from(imageBucket).getPublicUrl(path)
        uploadedUrls.push(data.publicUrl)
      }

      const nextImages = [...images, ...uploadedUrls]
      const result = await saveBiography(content, nextImages)

      if (!result.ok) {
        const cleanup = uploadedPaths.length
          ? await supabase.storage.from(imageBucket).remove(uploadedPaths)
          : null
        const cleanupNote = cleanup?.error
          ? ' Some uploaded files may need to be removed from Storage manually.'
          : ''
        setHasError(true)
        setStatus(`${result.message}${cleanupNote}`)
        return
      }

      setImages(nextImages)
      setFiles([])
      setStatus(result.message)
    } catch {
      const cleanup = uploadedPaths.length
        ? await supabase.storage.from(imageBucket).remove(uploadedPaths)
        : null
      const cleanupNote = cleanup?.error
        ? ' Some uploaded files may need to be removed from Storage manually.'
        : ''
      setHasError(true)
      setStatus(`We could not save the biography. Please try again.${cleanupNote}`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form
      aria-busy={isSaving}
      className="space-y-6 rounded-2xl border border-[#e4ded5] bg-[#fbfaf7] p-5 shadow-[0_8px_28px_rgba(61,53,43,0.06)] sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="space-y-2">
        <label
          className="block text-sm font-semibold text-[#403c36]"
          htmlFor="biography-content"
        >
          Biography text
        </label>
        <textarea
          className="min-h-96 w-full resize-y border border-[#d8d1c7] bg-white px-4 py-3 text-base leading-7 text-[#1e1d1b] outline-none transition placeholder:text-[#9a9388] focus:border-[#9c8161] focus:ring-4 focus:ring-[#b89b7a]/15 disabled:opacity-60"
          disabled={isSaving}
          id="biography-content"
          maxLength={100_000}
          onChange={(event) => setContent(event.currentTarget.value)}
          placeholder="Write your biography. Separate paragraphs with a blank line."
          value={content}
        />
        <p className="text-xs text-[#81796e]">
          Separate paragraphs with a blank line; images will be interspersed throughout.
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-sm font-semibold text-[#403c36]">Photography</p>
          <p className="mt-1 text-xs leading-5 text-[#81796e]">
            Add up to {maxImages} JPG, PNG, WebP, or AVIF images (10 MB each).
          </p>
        </div>

        <label
          className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-[#b89b7a] bg-white px-4 py-5 text-center transition hover:bg-[#f8f4ed] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#9c8161]"
          htmlFor="biography-images"
        >
          <span className="text-sm font-semibold text-[#403c36]">Choose images</span>
          <span className="text-xs text-[#81796e]">Select multiple images at once</span>
          <input
            accept="image/avif,image/jpeg,image/png,image/webp"
            className="sr-only"
            disabled={isSaving}
            id="biography-images"
            multiple
            onChange={handleFileSelection}
            type="file"
          />
        </label>

        {images.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((image, index) => (
              <li
                className="relative aspect-[4/3] overflow-hidden border border-[#e4ded5] bg-[#ede8df]"
                key={image}
              >
                <Image
                  alt={`Biography image ${index + 1}`}
                  className="object-cover"
                  fill
                  sizes="(max-width: 639px) 45vw, 220px"
                  src={image}
                />
                <button
                  aria-label={`Remove biography image ${index + 1}`}
                  className="absolute right-2 top-2 grid size-8 place-items-center rounded-full border border-white/60 bg-black/75 text-lg leading-none text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60"
                  disabled={isSaving}
                  onClick={() => setImages((current) => current.filter((url) => url !== image))}
                  type="button"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {files.length > 0 ? (
          <ul aria-label="Images waiting to upload" className="space-y-2">
            {files.map((file, index) => (
              <li
                className="flex items-center justify-between gap-3 rounded-lg border border-[#e4ded5] bg-white px-3 py-2 text-sm text-[#403c36]"
                key={`${file.name}-${file.lastModified}`}
              >
                <span className="min-w-0 truncate">{file.name}</span>
                <button
                  aria-label={`Remove ${file.name}`}
                  className="shrink-0 text-xs font-semibold text-[#6d685f] underline underline-offset-2 hover:text-[#1e1d1b]"
                  disabled={isSaving}
                  onClick={() => setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))}
                  type="button"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : null}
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
          {isSaving ? 'Saving…' : 'Save biography'}
        </button>
      </div>
    </form>
  )
}
