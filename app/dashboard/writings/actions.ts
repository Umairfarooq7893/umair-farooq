'use server'

import { metric } from '@vercel/functions'
import { revalidatePath } from 'next/cache'
import { isWritingCategory } from '@/lib/writing-categories'
import { requireAdmin } from '@/lib/supabase/admin'

function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function createWriting(formData: FormData) {
  const { supabase } = await requireAdmin()

  const title = readText(formData, 'title')
  const content = readText(formData, 'content')
  const category = readText(formData, 'category')
  const published = formData.get('published') === 'true'

  if (!title || !content || !isWritingCategory(category)) {
    return {
      ok: false,
      message: 'Add a title, content, and category before saving this writing.',
    }
  }

  if (title.length > 200 || content.length > 50000) {
    return {
      ok: false,
      message: 'The title or content is longer than the allowed limit.',
    }
  }

  const startedAt = performance.now()
  let outcome = 'error'

  try {
    const { error } = await supabase.from('writings').insert({
      title,
      content,
      category,
      published,
    })

    if (error) {
      return {
        ok: false,
        message: 'We could not save this writing. Please try again later.',
      }
    }

    outcome = 'success'
    revalidatePath('/writings')

    return {
      ok: true,
      message: published
        ? 'Writing published successfully.'
        : 'Writing saved as a draft.',
    }
  } finally {
    metric('writings.create', 1, { outcome })
    metric('writings.create.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}
