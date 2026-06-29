'use client'

import { useRef, useState } from 'react'
import gsap from 'gsap'

const FAQS = [
  {
    q: 'Does this work with my existing gym software?',
    a: 'Yes. Xovera layers on top of MindBody, ABC Fitness, GHL, Glofox, and others. We connect in hours, not weeks.',
  },
  {
    q: 'What does the AI actually say to my leads?',
    a: 'Every message is written and tested for your gym. It sounds like your best salesperson, not a robot. You review and approve all scripts before go-live.',
  },
  {
    q: 'Can it book tours directly into my calendar?',
    a: 'Yes. Xovera syncs with your booking system and drops real appointments straight in, confirmed to the lead via SMS.',
  },
  {
    q: 'Does the voice AI sound like a robot?',
    a: "No. We use natural human-sounding voice models. Most leads don't know they're talking to AI — they just get a quick, helpful answer.",
  },
  {
    q: 'How long does it take to go live?',
    a: 'NPI was live in 4 weeks. Most gyms are up in under 2 weeks once onboarding starts.',
  },
]

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  const toggle = () => {
    const panel = panelRef.current
    if (!panel) return
    if (!open) {
      gsap.set(panel, { height: 'auto' })
      const h = panel.offsetHeight
      gsap.fromTo(panel, { height: 0 }, { height: h, duration: 0.35, ease: 'power2.out', clearProps: 'height' })
    } else {
      gsap.to(panel, { height: 0, duration: 0.25, ease: 'power2.in' })
    }
    setOpen(!open)
  }

  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button
        onClick={toggle}
        className="w-full flex justify-between items-center py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-semibold text-[16px] pr-4" style={{ color: 'var(--text)' }}>{q}</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--muted)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease', flexShrink: 0 }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div
        ref={panelRef}
        style={{ height: 0, overflow: 'hidden' }}
      >
        <p className="text-[15px] leading-relaxed pb-5" style={{ color: 'var(--muted)' }}>{a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
            COMMON QUESTIONS
          </p>
          <h2
            className="font-bold mt-4"
            style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', color: 'var(--text)' }}
          >
            Gym owner questions
          </h2>
        </div>
        <div>
          {FAQS.map((faq) => (
            <AccordionItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
