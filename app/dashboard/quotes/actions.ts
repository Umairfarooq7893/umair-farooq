'use server'

import { metric } from '@vercel/functions'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/admin'

export async function createQuote(textInput: unknown, authorInput: unknown) {
  const { supabase } = await requireAdmin()
  const startedAt = performance.now()
  let outcome = 'error'

  try {
    const text = typeof textInput === 'string' ? textInput.trim() : ''
    const rawAuthor = typeof authorInput === 'string' ? authorInput.trim() : ''
    const author = rawAuthor || 'Umair Farooq'

    if (!text || text.length > 5000 || author.length > 200) {
      outcome = 'invalid'
      return {
        ok: false as const,
        message: 'Add a quote (up to 5,000 characters) and a valid author name.',
      }
    }

    const { data, error } = await supabase
      .from('quotes')
      .insert({ text, author })
      .select('id, text, author, created_at')
      .single()

    if (error || !data) {
      return {
        ok: false as const,
        message: 'We could not save this quote. Please try again later.',
      }
    }

    outcome = 'success'
    revalidatePath('/quotes')
    revalidatePath('/dashboard/quotes')

    return {
      ok: true as const,
      quote: data,
      message: 'Quote added successfully.',
    }
  } finally {
    metric('quotes.create', 1, { outcome })
    metric('quotes.create.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}

export async function deleteQuote(idInput: unknown) {
  const { supabase } = await requireAdmin()
  const startedAt = performance.now()
  let outcome = 'error'

  try {
    if (
      typeof idInput !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        idInput,
      )
    ) {
      outcome = 'invalid'
      return {
        ok: false as const,
        message: 'This quote could not be identified.',
      }
    }

    const { data, error } = await supabase
      .from('quotes')
      .delete()
      .eq('id', idInput)
      .select('id')
      .maybeSingle()

    if (error) {
      return {
        ok: false as const,
        message: 'We could not delete this quote. Please try again later.',
      }
    }

    if (!data) {
      outcome = 'not_found'
      return { ok: false as const, message: 'This quote no longer exists.' }
    }

    outcome = 'success'
    revalidatePath('/quotes')
    revalidatePath('/dashboard/quotes')

    return { ok: true as const, message: 'Quote deleted.' }
  } finally {
    metric('quotes.delete', 1, { outcome })
    metric('quotes.delete.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}
