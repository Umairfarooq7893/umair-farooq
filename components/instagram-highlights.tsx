import { metric } from '@vercel/functions'
import { connection } from 'next/server'
import { parseInstagramReelUrl } from '@/lib/instagram-reels'
import { createClient } from '@/lib/supabase/server'
import { InstagramReelGallery, type InstagramReel } from './instagram-reel-gallery'

const reelThumbnails = [
  {
    shortcode: 'DaadeF4tiDE',
    title: 'Insights from an Educational Leader',
    thumbnailUrl: '/instagram/reel-01.jpg',
  },
  {
    shortcode: 'DZ7Xn9-xNoO',
    title: 'Prof C V Narasimulu, Principal CBIT Hyderabad',
    thumbnailUrl: '/instagram/reel-02.jpg',
  },
  {
    shortcode: 'Dbre1zBSTmp',
    title: 'In Conversation with Dr. L. Venkata Subramaniam',
    thumbnailUrl: '/instagram/reel-03.jpg',
  },
  {
    shortcode: 'DbiT4fpBWuh',
    title: 'Exclusive Podcast with the Director of CDC, CBIT',
    thumbnailUrl: '/instagram/reel-04.jpg',
  },
  {
    shortcode: 'DafeG24t75b',
    title: 'Insights from an Educational Leader',
    thumbnailUrl: '/instagram/reel-05.jpg',
  },
] as const

async function loadPublishedReels() {
  await connection()
  const supabase = await createClient()
  const startedAt = performance.now()
  let outcome = 'error'
  let reels: InstagramReel[] = []
  let hasError = false
  let hasMissingThumbnails = false
  const publishedShortcodes = new Set<string>()

  try {
    const { data, error } = await supabase
      .from('instagram_reels')
      .select('id, title, reel_url')
      .eq('published', true)
      .order('created_at', { ascending: false })

    hasError = Boolean(error)
    outcome = error ? 'error' : 'success'
    const publishedReels = (data ?? []).flatMap((reel) => {
      const parsedUrl = parseInstagramReelUrl(reel.reel_url)
      if (!parsedUrl) return []
      publishedShortcodes.add(parsedUrl.shortcode)

      const thumbnailUrl = reelThumbnails.find(
        (thumbnail) => thumbnail.shortcode === parsedUrl.shortcode,
      )?.thumbnailUrl

      if (!thumbnailUrl) {
        hasMissingThumbnails = true
        return []
      }

      return [{
        id: reel.id,
        title: reel.title,
        url: parsedUrl.url,
        shortcode: parsedUrl.shortcode,
        thumbnailUrl,
      }]
    })
    const configuredReels = reelThumbnails
      .filter((reel) => !publishedShortcodes.has(reel.shortcode))
      .map((reel) => ({
        id: `featured-${reel.shortcode}`,
        title: reel.title,
        url: `https://www.instagram.com/reel/${reel.shortcode}/`,
        shortcode: reel.shortcode,
        thumbnailUrl: reel.thumbnailUrl,
      }))

    reels = [...publishedReels, ...configuredReels]
  } finally {
    metric('instagram_reels.fetch', 1, { outcome })
    metric('instagram_reels.fetch.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }

  return { reels, hasError, hasMissingThumbnails }
}

export async function InstagramHighlights({ className = '' }: { className?: string }) {
  const { reels, hasError, hasMissingThumbnails } = await loadPublishedReels()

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
      {hasMissingThumbnails ? (
        <p className="mb-4 text-xs leading-5 text-[#6D685F]" role="status">
          Some published Reels still need a thumbnail added to the Reel image list.
        </p>
      ) : null}
      {!hasError && reels.length === 0 ? (
        <p className="text-sm leading-6 text-[#6D685F]" role="status">
          {hasMissingThumbnails
            ? 'No published Reels have a configured thumbnail yet.'
            : 'No published Instagram Reels are available yet.'}
        </p>
      ) : null}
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
