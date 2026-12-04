'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function createPodcast(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect('/login')
  }

  const title = readText(formData, 'title')
  const description = readText(formData, 'description')
  const audioUrl = readText(formData, 'audio_url')
  const published = formData.get('published') === 'true'

  if (!title || !description || !audioUrl) {
    return {
      ok: false,
      message: 'Add a title, description, and audio URL before saving this podcast.',
    }
  }

  if (title.length > 200 || description.length > 5000) {
    return {
      ok: false,
      message: 'The title or description is longer than the allowed limit.',
    }
  }

  let parsedAudioUrl: URL
  try {
    parsedAudioUrl = new URL(audioUrl)
  } catch {
    return { ok: false, message: 'Enter a valid audio URL.' }
  }

  if (parsedAudioUrl.protocol !== 'https:' && parsedAudioUrl.protocol !== 'http:') {
    return { ok: false, message: 'The audio URL must use HTTP or HTTPS.' }
  }

  try {
    const { error } = await supabase.from('podcasts').insert({
      title,
      description,
      audio_url: parsedAudioUrl.toString(),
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
  } catch {
    return {
      ok: false,
      message: 'We could not save this podcast. Please try again later.',
    }
  }
}
