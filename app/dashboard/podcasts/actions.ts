'use server'

import { revalidatePath } from 'next/cache'
import { getYoutubeVideoId, isPodcastCategory } from '@/lib/podcasts'
import { requireAdmin } from '@/lib/supabase/admin'

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function createPodcast(formData: FormData) {
  const { supabase } = await requireAdmin()

  const title = readText(formData, 'title')
  const description = readText(formData, 'description')
  const youtubeUrl = readText(formData, 'youtube_url')
  const category = readText(formData, 'category')
  const published = formData.get('published') === 'true'

  if (!title || !description || !youtubeUrl || !isPodcastCategory(category)) {
    return {
      ok: false,
      message: 'Add a title, description, YouTube link, and category before saving this podcast.',
    }
  }

  if (title.length > 200 || description.length > 5000) {
    return {
      ok: false,
      message: 'The title or description is longer than the allowed limit.',
    }
  }

  let parsedYoutubeUrl: URL
  try {
    parsedYoutubeUrl = new URL(youtubeUrl)
  } catch {
    return { ok: false, message: 'Enter a valid YouTube video link.' }
  }

  if (parsedYoutubeUrl.protocol !== 'https:' || !getYoutubeVideoId(youtubeUrl)) {
    return { ok: false, message: 'Enter a valid HTTPS YouTube video link.' }
  }

  const { error } = await supabase.from('podcasts').insert({
    title,
    description,
    youtube_url: parsedYoutubeUrl.toString(),
    category,
    published,
  })

  if (error) {
    return {
      ok: false,
      message: 'We could not save this podcast. Please try again later.',
    }
  }

  revalidatePath('/podcasts')

  return {
    ok: true,
    message: published
      ? 'Podcast published successfully.'
      : 'Podcast saved as a draft.',
  }
}
