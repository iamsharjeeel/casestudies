'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    num: '01',
    heading: 'Connect your tools',
    body: "Linked NPI's CRM, calendar, Meta and Google Ads in one place. No developer required, live in hours.",
    tag: 'GHL · Meta · Google',
  },
  {
    num: '02',
    heading: 'Xovera engages every lead',
    body: 'Answers DMs, inbound calls, and ad clicks instantly. Qualifies, books, or routes in under 60 seconds.',
    tag: 'AI · SMS · Voice',
  },
  {
    num: '03',
    heading: 'Tours and trials get booked',
    body: "The AI handles membership questions, optimises for conversions, and drops appointments straight into NPI's calendar.",
    tag: 'Calendar Sync · CRM',
  },
  {
    num: '04',
    heading: 'You see members, not clicks',
    body: 'Every interaction tracked to a booked member. You know exactly which ads and channels fill your floor.',
    tag: 'Attribution · Reporting',
  },
]

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReducedRef = useRef(false)

  useEffect(() => {
    prefersReducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedRef.current) return

    const track = trackRef.current
    if (!track) return

    const totalScroll = track.scrollWidth - window.innerWidth

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${totalScroll}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="what-we-built" ref={sectionRef} style={{ background: 'var(--off-white)', position: 'relative' }}>
      {/* Horizontal scroll layout */}
      <div className="h-screen overflow-hidden flex items-center">
        <div ref={trackRef} className="flex gap-12 px-[10vw]" style={{ willChange: 'transform' }}>
          {/* Intro card */}
          <div className="min-w-[40vw] flex flex-col justify-center">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
              SYSTEM OVERVIEW
            </p>
            <h2
              className="font-black tracking-tight leading-tight mt-4"
              style={{ fontSize: 'clamp(2.5rem,5vw,5rem)', color: 'var(--text)' }}
            >
              Everything<br />we built<br />for NPI.
            </h2>
            <p className="mt-4 text-base" style={{ color: 'var(--muted)' }}>
              One platform. Every touchpoint. 4 weeks.
            </p>
            <div
              className="mt-6 text-[13px] font-semibold flex items-center gap-1"
              style={{ color: 'var(--orange)', animation: 'marquee-right 1.5s ease-in-out infinite alternate' }}
            >
              <span>→ scroll</span>
            </div>
          </div>

          {/* Step cards */}
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="min-w-[380px] bg-white rounded-3xl p-10 border flex-shrink-0 flex flex-col justify-between"
              style={{ borderColor: 'var(--border)', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}
            >
              <div>
                <p className="text-[11px] font-bold tracking-widest mb-4" style={{ color: 'var(--orange)' }}>
                  {step.num}
                </p>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--text)' }}>
                  {step.heading}
                </h3>
                <p className="text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {step.body}
                </p>
              </div>
              <div className="mt-8">
                <span
                  className="text-[11px] font-mono"
                  style={{ color: 'var(--muted)' }}
                >
                  {step.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reduced motion fallback — vertical grid */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          #what-we-built .h-screen { height: auto; padding: 6rem 1.5rem; }
          #what-we-built [style*="willChange"] { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; padding: 0; transform: none !important; }
          #what-we-built .min-w-\\[40vw\\] { min-width: 0; }
          #what-we-built .min-w-\\[380px\\] { min-width: 0; }
        }
      `}</style>
    </section>
  )
}
