import { metric } from '@vercel/functions'
import { connection } from 'next/server'
import { parseInstagramReelUrl } from '@/lib/instagram-reels'
import { createClient } from '@/lib/supabase/server'
import { InstagramReelGallery, type InstagramReel } from './instagram-reel-gallery'

async function loadPublishedReels() {
  await connection()
  const supabase = await createClient()
  const startedAt = performance.now()
  let outcome = 'error'
  let reels: InstagramReel[] = []
  let hasError = false

  try {
    const { data, error } = await supabase
      .from('instagram_reels')
      .select('id, title, reel_url')
      .eq('published', true)
      .order('created_at', { ascending: false })

    hasError = Boolean(error)
    outcome = error ? 'error' : 'success'
    reels = (data ?? []).flatMap((reel) => {
      const parsedUrl = parseInstagramReelUrl(reel.reel_url)
      return parsedUrl
        ? [{
            id: reel.id,
            title: reel.title,
            url: parsedUrl.url,
            shortcode: parsedUrl.shortcode,
          }]
        : []
    })
  } finally {
    metric('instagram_reels.fetch', 1, { outcome })
    metric('instagram_reels.fetch.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }

  return { reels, hasError }
}

export async function InstagramHighlights({ className = '' }: { className?: string }) {
  const { reels, hasError } = await loadPublishedReels()

  return (
    <section aria-labelledby="instagram-highlights-title" className={className}>
      <div className="mb-8 flex flex-col gap-3 border-b border-[#D5C3AD] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-[#80674F]">A little more in motion</p>
          <h2 id="instagram-highlights-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">
            Instagram highlights
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-[#6D685F] sm:text-right">
          Select a cover to watch its Reel here, or open it directly on Instagram.
        </p>
      </div>
      <InstagramReelGallery reels={reels} hasError={hasError} />
    </section>
  )
}

export function InstagramHighlightsFallback({ className = '' }: { className?: string }) {
  return (
    <section aria-labelledby="instagram-highlights-title" className={className}>
      <div className="mb-8 flex flex-col gap-3 border-b border-[#D5C3AD] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-[#80674F]">A little more in motion</p>
          <h2 id="instagram-highlights-title" className="mt-3 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">
            Instagram highlights
          </h2>
        </div>
      </div>
      <p className="text-sm leading-6 text-[#6D685F]" role="status">
        Loading Instagram Reels...
      </p>
    </section>
  )
}
