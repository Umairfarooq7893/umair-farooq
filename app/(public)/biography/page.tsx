import Image from 'next/image'
import { Fragment, Suspense } from 'react'
import { connection } from 'next/server'
import { pageMetadata } from '@/lib/seo'
import { createClient } from '@/lib/supabase/server'

export const metadata = pageMetadata(
  'Biography',
  'A personal portrait of Umair Farooq, told in words and images.',
  '/biography',
)

async function BiographyStory() {
  await connection()

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('biography')
    .select('content, images')
    .eq('id', 1)
    .maybeSingle()

  if (error) {
    throw new Error(`Unable to load the biography: ${error.message}`)
  }

  const paragraphs = (data?.content ?? '')
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph: string) => paragraph.trim())
    .filter(Boolean)
  const images = Array.isArray(data?.images)
    ? data.images.filter((image): image is string => typeof image === 'string')
    : []
  const imageSlots = Array.from({ length: paragraphs.length + 1 }, () => [] as string[])

  images.forEach((image, index) => {
    const slot = Math.min(
      paragraphs.length,
      Math.floor(((index + 1) * (paragraphs.length + 1)) / (images.length + 1)),
    )
    imageSlots[slot].push(image)
  })

  return paragraphs.length === 0 && images.length === 0 ? (
    <p className="mt-12 max-w-2xl border-l-2 border-[#C6A16D] pl-5 text-base leading-8 text-[#D8C8B2]">
      This biography is taking shape. Please check back soon.
    </p>
  ) : (
    <article
      aria-label="Umair Farooq biography"
      className="mx-auto mt-12 max-w-4xl sm:mt-16"
    >
      <div className="space-y-7 text-base leading-8 text-[#E0D2BD] sm:text-lg sm:leading-9">
        {imageSlots.map((slotImages, slotIndex) => (
          <Fragment key={`biography-slot-${slotIndex}`}>
            {slotImages.map((image) => {
              const imageIndex = images.indexOf(image)
              const isOffset = imageIndex % 2 === 1

              return (
                <figure
                  className={`relative my-10 aspect-[16/10] overflow-hidden border border-[#C6A16D]/35 bg-[#17130F] shadow-[0_24px_60px_rgba(0,0,0,0.36)] sm:my-14 ${isOffset ? 'md:ml-auto md:mr-10 md:w-[88%]' : 'md:ml-10 md:w-[88%]'}`}
                  key={image}
                >
                  <Image
                    alt={`Biography image ${imageIndex + 1}`}
                    className="object-cover"
                    fill
                    sizes="(max-width: 767px) calc(100vw - 2.5rem), 760px"
                    src={image}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0A08]/25 via-transparent to-white/[.04]"
                  />
                </figure>
              )
            })}
            {paragraphs[slotIndex] ? (
              <p className="max-w-[68ch] whitespace-pre-line">
                {paragraphs[slotIndex]}
              </p>
            ) : null}
          </Fragment>
        ))}
      </div>
    </article>
  )
}

export default function BiographyPage() {
  return (
    <main className="page-main">
      <div className="page-shell">
        <header className="relative overflow-hidden border-b border-[#40352B] pb-12 sm:pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-[#C6A16D]/20 sm:-right-12 sm:-top-44 sm:size-[30rem]"
          />
          <div className="relative">
            <p className="eyebrow text-[#D8BE9D]">
              Umair Farooq <span className="px-2">/</span> Biography
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3.5rem,9vw,8rem)] leading-[.9] tracking-[-.075em] text-[#F3EEE6]">
              A life in chapters.
            </h1>
            <p className="mt-6 max-w-xl font-serif text-lg leading-8 text-[#D8C8B2] sm:text-xl">
              A personal portrait, told in words and images.
            </p>
          </div>
        </header>
        <Suspense
          fallback={
            <p className="mt-12 animate-pulse text-sm text-[#D8C8B2]" role="status">
              Loading biography…
            </p>
          }
        >
          <BiographyStory />
        </Suspense>
      </div>
    </main>
  )
}
