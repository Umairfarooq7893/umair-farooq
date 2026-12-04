'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function createWriting(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect('/login')
  }

  const title = readText(formData, 'title')
  const content = readText(formData, 'content')
  const published = formData.get('published') === 'true'

  if (!title || !content) {
    return {
      ok: false,
      message: 'Add a title and content before saving this writing.',
    }
  }

  if (title.length > 200 || content.length > 50000) {
    return {
      ok: false,
      message: 'The title or content is longer than the allowed limit.',
    }
  }

  try {
    const { error } = await supabase.from('writings').insert({
      title,
      content,
      published,
    })

    if (error) {
      return {
        ok: false,
        message: 'We could not save this writing. Please try again later.',
      }
    }

    revalidatePath('/writings')

    return {
      ok: true,
      message: published
        ? 'Writing published successfully.'
        : 'Writing saved as a draft.',
    }
  } catch {
    return {
      ok: false,
      message: 'We could not save this writing. Please try again later.',
    }
  }
}
