'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'Can I customize a package based on my business needs?',
    answer:
      'Absolutely. Every business is different, so I tailor each package to your specific goals, budget, and stage of growth. We start with a quick discovery conversation and then shape a plan around what will actually move the needle for you.',
  },
  {
    question: 'Do you offer one-time projects or monthly packages?',
    answer:
      'Both. You can hire me for a focused one-time project such as a website build or campaign launch, or choose an ongoing monthly package for continuous strategy, optimization, and growth support.',
  },
  {
    question: 'What makes you different from a marketing agency?',
    answer:
      'You work directly with me — no account managers, handoffs, or junior staff. That means faster communication, personalized strategy, and a partner who is genuinely invested in your results rather than juggling dozens of accounts.',
  },
  {
    question: 'What information do you need before starting a project?',
    answer:
      'A clear picture of your business goals, target audience, current marketing efforts, and any existing assets like branding or analytics access. I provide a simple onboarding questionnaire to gather everything we need to hit the ground running.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            FAQ
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base font-semibold text-foreground sm:text-lg">
                    {faq.question}
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {isOpen ? (
                      <Minus className="size-4" aria-hidden="true" />
                    ) : (
                      <Plus className="size-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300 ease-in-out',
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
