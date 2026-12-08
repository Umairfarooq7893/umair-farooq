'use server'

import { metric } from '@vercel/functions'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/admin'

const imagePathPattern =
  /^\/storage\/v1\/object\/public\/biography\/[0-9a-f-]+\.(?:jpg|jpeg|png|webp|avif)$/i

function isBiographyImageUrl(value: unknown): value is string {
  if (typeof value !== 'string' || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return false
  }

  try {
    const url = new URL(value)
    const supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL)

    return (
      url.origin === supabaseUrl.origin &&
      !url.search &&
      !url.hash &&
      imagePathPattern.test(url.pathname)
    )
  } catch {
    return false
  }
}

function getStoragePath(url: string) {
  if (!isBiographyImageUrl(url)) return null
  return url.slice(url.indexOf('/storage/v1/object/public/biography/') + '/storage/v1/object/public/biography/'.length)
}

export async function saveBiography(contentInput: unknown, imagesInput: unknown) {
  const { supabase } = await requireAdmin()
  const startedAt = performance.now()
  let outcome = 'error'

  try {
    if (
      typeof contentInput !== 'string' ||
      contentInput.length > 100_000 ||
      !Array.isArray(imagesInput) ||
      imagesInput.length > 20 ||
      !imagesInput.every(isBiographyImageUrl) ||
      new Set(imagesInput).size !== imagesInput.length
    ) {
      outcome = 'invalid'
      return {
        ok: false,
        message: 'Check the biography text and image list, then try saving again.',
      }
    }

    const { data: current, error: readError } = await supabase
      .from('biography')
      .select('images')
      .eq('id', 1)
      .maybeSingle()

    if (readError) {
      return {
        ok: false,
        message: 'We could not load the current biography before saving.',
      }
    }

    const images = imagesInput as string[]
    const { error: saveError } = await supabase
      .from('biography')
      .upsert(
        { id: 1, content: contentInput, images },
        { onConflict: 'id' },
      )

    if (saveError) {
      return {
        ok: false,
        message: 'We could not save the biography. Please try again later.',
      }
    }

    const previousImages = Array.isArray(current?.images)
      ? current.images.filter((image): image is string => typeof image === 'string')
      : []
    const removedPaths = previousImages
      .filter((image) => !images.includes(image))
      .map(getStoragePath)
      .filter((path): path is string => path !== null)

    let cleanupWarning = ''
    if (removedPaths.length > 0) {
      const { error: removeError } = await supabase.storage
        .from('biography')
        .remove(removedPaths)

      if (removeError) {
        cleanupWarning = ' The biography is saved, but some removed image files could not be deleted.'
      }
    }

    outcome = cleanupWarning ? 'partial' : 'success'
    revalidatePath('/biography')
    revalidatePath('/dashboard/biography')

    return {
      ok: true,
      message: `Biography saved successfully.${cleanupWarning}`,
    }
  } finally {
    metric('biography.save', 1, { outcome })
    metric('biography.save.duration_ms', performance.now() - startedAt, {
      outcome,
    })
  }
}
