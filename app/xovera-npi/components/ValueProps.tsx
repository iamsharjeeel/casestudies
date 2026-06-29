'use client'

import { useEffect, useRef, useCallback, ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface CardGlowProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

function CardGlow({ children, className = '', style }: CardGlowProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    ref.current.style.setProperty('--mouse-x', `${x}px`)
    ref.current.style.setProperty('--mouse-y', `${y}px`)
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={className}
      style={{ position: 'relative', ...style }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(244,80,30,0.04) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </div>
  )
}

function IconLightning() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function IconGear() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

function IconPhoneWave() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      <path d="M14.05 2a9 9 0 0 1 8 7.94" />
      <path d="M14.05 6A5 5 0 0 1 18 10" />
    </svg>
  )
}

const CARDS = [
  {
    icon: <IconLightning />,
    eyebrow: 'SPEED TO LEAD',
    heading: 'Reply in seconds, not hours',
    body: "Every inquiry NPI received — form, ad, DM, or call — got an instant response. Xovera qualified the lead and booked a tour before the front desk saw the notification.",
  },
  {
    icon: <IconGear />,
    eyebrow: 'FULL AUTOMATION',
    heading: 'Turn every ad click into a booked session',
    body: "Every Meta and Google click flowed straight into NPI's pipeline — engaged, qualified, and booked, with outcome tracked back to each campaign.",
  },
  {
    icon: <IconPhoneWave />,
    eyebrow: 'VOICE AI AGENTS',
    heading: 'An AI receptionist that never misses a call',
    body: "A human-sounding voice agent answered NPI's calls 24/7 — handled membership questions, booked tours, and routed real issues to staff. At 9pm on a Sunday, no call goes unanswered.",
  },
]

export default function ValueProps() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        gsap.fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        gsap.fromTo(cardRefs.current.filter(Boolean), { opacity: 0, y: 60 }, {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15, delay: 0.2,
        })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <section ref={sectionRef} className="py-24" style={{ background: 'var(--off-white)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={eyebrowRef} className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
            THREE RESULTS
          </p>
          <h2
            className="font-bold mt-4"
            style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', color: 'var(--text)' }}
          >
            Three ways Xovera grew NPI
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {CARDS.map((card, i) => (
            <CardGlow
              key={i}
              className="bg-white rounded-3xl p-8 border overflow-hidden"
              style={{ borderColor: 'var(--border)' } as React.CSSProperties}
            >
              <div
                ref={(el) => { cardRefs.current[i] = el }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex-center mb-6"
                  style={{ background: 'var(--orange-dim)' }}
                >
                  {card.icon}
                </div>
                <p className="text-[11px] font-semibold tracking-[0.15em] uppercase mb-2" style={{ color: 'var(--orange)' }}>
                  {card.eyebrow}
                </p>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--text)' }}>
                  {card.heading}
                </h3>
                <p className="text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {card.body}
                </p>
              </div>
            </CardGlow>
          ))}
        </div>
      </div>
    </section>
  )
}
