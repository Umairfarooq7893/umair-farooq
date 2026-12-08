'use server'

import { metric } from '@vercel/functions'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/admin'

export async function createFaq(
  questionInput: unknown,
  answerInput: unknown,
  displayOrderInput: unknown,
) {
  const { supabase } = await requireAdmin()
  const startedAt = performance.now()
  let outcome = 'error'

  try {
    const question =
      typeof questionInput === 'string' ? questionInput.trim() : ''
    const answer = typeof answerInput === 'string' ? answerInput.trim() : ''
    const displayOrder =
      typeof displayOrderInput === 'number'
        ? displayOrderInput
        : typeof displayOrderInput === 'string' && displayOrderInput.trim()
          ? Number(displayOrderInput)
          : Number.NaN

    if (
      !question ||
      question.length > 500 ||
      !answer ||
      answer.length > 10_000 ||
      !Number.isSafeInteger(displayOrder) ||
      displayOrder < 0 ||
      displayOrder > 10_000
    ) {
      outcome = 'invalid'
      return {
        ok: false as const,
        message:
          'Add a question and answer, and use a whole-number display order between 0 and 10,000.',
      }
    }

    const { data, error } = await supabase
      .from('faqs')
      .insert({ question, answer, display_order: displayOrder })
      .select('id, question, answer, display_order, created_at')
      .single()

    if (error || !data) {
      return {
        ok: false as const,
        message: 'We could not save this FAQ. Please try again later.',
      }
    }

    outcome = 'success'
    revalidatePath('/faq')
    revalidatePath('/dashboard/faqs')

    return {
      ok: true as const,
      faq: data,
      message: 'FAQ added successfully.',
    }
  } finally {
    metric('faqs.create', 1, { outcome })
    metric('faqs.create.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}

export async function deleteFaq(idInput: unknown) {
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
      return { ok: false as const, message: 'This FAQ could not be identified.' }
    }

    const { data, error } = await supabase
      .from('faqs')
      .delete()
      .eq('id', idInput)
      .select('id')
      .maybeSingle()

    if (error) {
      return {
        ok: false as const,
        message: 'We could not delete this FAQ. Please try again later.',
      }
    }

    if (!data) {
      outcome = 'not_found'
      return { ok: false as const, message: 'This FAQ no longer exists.' }
    }

    outcome = 'success'
    revalidatePath('/faq')
    revalidatePath('/dashboard/faqs')

    return { ok: true as const, message: 'FAQ deleted.' }
  } finally {
    metric('faqs.delete', 1, { outcome })
    metric('faqs.delete.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}
