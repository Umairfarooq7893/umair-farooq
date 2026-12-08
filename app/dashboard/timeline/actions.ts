'use server'

import { metric } from '@vercel/functions'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/admin'

export async function createTimelineEntry(
  yearInput: unknown,
  titleInput: unknown,
  descriptionInput: unknown,
  displayOrderInput: unknown,
) {
  const { supabase } = await requireAdmin()
  const startedAt = performance.now()
  let outcome = 'error'

  try {
    const year = typeof yearInput === 'string' ? yearInput.trim() : ''
    const title = typeof titleInput === 'string' ? titleInput.trim() : ''
    const description =
      typeof descriptionInput === 'string' ? descriptionInput.trim() : ''
    const displayOrder =
      typeof displayOrderInput === 'number'
        ? displayOrderInput
        : typeof displayOrderInput === 'string' && displayOrderInput.trim()
          ? Number(displayOrderInput)
          : Number.NaN

    if (
      !year ||
      year.length > 50 ||
      !title ||
      title.length > 300 ||
      !description ||
      description.length > 5000 ||
      !Number.isSafeInteger(displayOrder) ||
      displayOrder < 0 ||
      displayOrder > 10_000
    ) {
      outcome = 'invalid'
      return {
        ok: false as const,
        message:
          'Add a year, title, description, and whole-number display order between 0 and 10,000.',
      }
    }

    const { data, error } = await supabase
      .from('timeline')
      .insert({
        year,
        title,
        description,
        display_order: displayOrder,
      })
      .select('id, year, title, description, display_order, created_at')
      .single()

    if (error || !data) {
      return {
        ok: false as const,
        message: 'We could not save this timeline entry. Please try again later.',
      }
    }

    outcome = 'success'
    revalidatePath('/about')
    revalidatePath('/dashboard/timeline')

    return {
      ok: true as const,
      entry: data,
      message: 'Timeline entry added successfully.',
    }
  } finally {
    metric('timeline.create', 1, { outcome })
    metric('timeline.create.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}

export async function deleteTimelineEntry(idInput: unknown) {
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
        message: 'This timeline entry could not be identified.',
      }
    }

    const { data, error } = await supabase
      .from('timeline')
      .delete()
      .eq('id', idInput)
      .select('id')
      .maybeSingle()

    if (error) {
      return {
        ok: false as const,
        message:
          'We could not delete this timeline entry. Please try again later.',
      }
    }

    if (!data) {
      outcome = 'not_found'
      return {
        ok: false as const,
        message: 'This timeline entry no longer exists.',
      }
    }

    outcome = 'success'
    revalidatePath('/about')
    revalidatePath('/dashboard/timeline')

    return { ok: true as const, message: 'Timeline entry deleted.' }
  } finally {
    metric('timeline.delete', 1, { outcome })
    metric('timeline.delete.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}
