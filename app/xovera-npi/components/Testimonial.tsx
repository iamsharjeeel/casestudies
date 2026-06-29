'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonial() {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const st = ScrollTrigger.create({
      trigger: cardRef.current,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.fromTo(cardRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <section className="py-24" style={{ background: 'var(--off-white)' }}>
      <div
        ref={cardRef}
        className="max-w-2xl mx-auto px-6 bg-white rounded-3xl p-12 border relative overflow-hidden"
        style={{ borderColor: 'var(--border)', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}
      >
        {/* Background quote mark */}
        <div
          className="absolute top-6 left-8 font-black leading-none select-none pointer-events-none"
          style={{
            fontSize: '8rem',
            color: 'var(--orange)',
            opacity: 0.06,
          }}
        >
          &ldquo;
        </div>

        <blockquote className="text-[1.35rem] font-medium leading-relaxed relative z-10" style={{ color: 'var(--text)' }}>
          &ldquo;Xovera gave us one system our staff can trust. We now know exactly where each lead is, what happens next, and who owns the next action.&rdquo;
        </blockquote>

        <div className="mt-8 flex items-center gap-4 relative z-10">
          <div
            className="w-11 h-11 rounded-full flex-center text-white font-bold text-sm flex-shrink-0"
            style={{ background: 'var(--orange)' }}
          >
            TN
          </div>
          <div>
            <div className="font-semibold text-[15px]" style={{ color: 'var(--text)' }}>Taylor</div>
            <div className="text-[13px]" style={{ color: 'var(--muted)' }}>Head of Performance, Newtown Performance Institute</div>
          </div>
        </div>
      </div>
    </section>
  )
}
