'use server'

import { metric } from '@vercel/functions'
import { revalidatePath } from 'next/cache'
import { parseInstagramReelUrl } from '@/lib/instagram-reels'
import { requireAdmin } from '@/lib/supabase/admin'

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function createReel(formData: FormData) {
  const { supabase } = await requireAdmin()
  const title = readText(formData, 'title')
  const reelUrl = readText(formData, 'reel_url')
  const published = formData.get('published') === 'true'

  if (!title || !reelUrl) {
    return {
      ok: false,
      message: 'Add a title and Reel URL before saving this Reel.',
    }
  }

  if (title.length > 200) {
    return { ok: false, message: 'The title is longer than the allowed limit.' }
  }

  const parsedReelUrl = parseInstagramReelUrl(reelUrl)
  if (!parsedReelUrl) {
    return { ok: false, message: 'Enter a valid HTTPS Instagram Reel link.' }
  }

  const startedAt = performance.now()
  let outcome = 'error'

  try {
    const { error } = await supabase.from('instagram_reels').insert({
      title,
      reel_url: parsedReelUrl.url,
      published,
    })

    if (error) {
      return {
        ok: false,
        message: 'We could not save this Reel. Please try again later.',
      }
    }

    outcome = 'success'
    revalidatePath('/')
    revalidatePath('/about')

    return {
      ok: true,
      message: published
        ? 'Reel published successfully.'
        : 'Reel saved as a draft.',
    }
  } finally {
    metric('instagram_reels.create', 1, { outcome })
    metric('instagram_reels.create.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}
