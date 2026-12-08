'use client'

import { useState } from 'react'
import type { FAQ } from '@/lib/faqs'

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null)

  return (
    <div className="divide-y divide-[#40352B] border-y border-[#40352B]">
      {faqs.map((faq, index) => {
        const isOpen = openFaqId === faq.id
        const panelId = `faq-answer-${faq.id}`

        return (
          <article className="py-1" key={faq.id}>
            <h2>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className="group flex min-h-20 w-full items-center justify-between gap-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A16D]"
                onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                type="button"
              >
                <span className="flex min-w-0 items-start gap-4 sm:gap-6">
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 font-serif text-sm text-[#C6A16D]"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-xl leading-snug tracking-[-.03em] text-[#F3EEE6] transition-colors group-hover:text-[#E3C58F] sm:text-2xl">
                    {faq.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-9 shrink-0 place-items-center rounded-full border border-[#C6A16D]/35 text-xl leading-none text-[#D8BE9D] transition duration-300 ${isOpen ? 'rotate-45 bg-[#C6A16D]/10' : ''}`}
                >
                  +
                </span>
              </button>
            </h2>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              id={panelId}
              aria-hidden={!isOpen}
            >
              <div className="overflow-hidden">
                <p className="whitespace-pre-line pb-7 pl-10 pr-12 text-sm leading-7 text-[#D8C8B2] sm:pb-8 sm:pl-[3.25rem] sm:pr-16 sm:text-base sm:leading-8">
                  {faq.answer}
                </p>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
