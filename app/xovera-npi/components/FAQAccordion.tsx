'use client'

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

const FAQS: FAQItem[] = [
  {
    question: 'Does this work with my existing gym software?',
    answer:
      'Yes. Xovera layers on top of MindBody, ABC Fitness, GHL, Glofox, and others. We connect in hours, not weeks.',
  },
  {
    question: 'What does the AI actually say to my leads?',
    answer:
      'Every message is written and tested for your gym. It sounds like your best salesperson, not a robot. You review and approve all scripts before go-live.',
  },
  {
    question: 'Can it book tours directly into my calendar?',
    answer:
      'Yes. Xovera syncs with your booking system and drops real appointments straight in, confirmed to the lead via SMS.',
  },
  {
    question: 'Does the voice AI sound like a robot?',
    answer:
      "No. We use natural human-sounding voice models. Most leads don't know they're talking to an AI — they just get a quick, helpful answer.",
  },
  {
    question: 'How long does it take to go live?',
    answer:
      'NPI was live in 4 weeks. Most gyms are up in under 2 weeks once onboarding starts.',
  },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="max-w-2xl mx-auto mt-12">
      {FAQS.map((faq, i) => (
        <div key={i} className="border-b border-gray-100">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex justify-between items-center w-full text-left py-5 gap-4"
            aria-expanded={openIndex === i}
          >
            <span className="font-medium text-gray-900 text-base">{faq.question}</span>
            <svg
              className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                openIndex === i ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div
            className={`overflow-hidden transition-all duration-200 ${
              openIndex === i ? 'max-h-40 pb-5' : 'max-h-0'
            }`}
          >
            <p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
