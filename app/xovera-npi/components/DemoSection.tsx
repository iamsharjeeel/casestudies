'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from './MagneticButton'
import ParticleField from './ParticleField'
import PhoneChat from './PhoneChat'

gsap.registerPlugin(ScrollTrigger)

export default function DemoSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        gsap.fromTo(leftRef.current, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
        gsap.fromTo(rightRef.current, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen relative overflow-hidden flex items-center"
      style={{ background: 'var(--dark)' }}
    >
      <ParticleField />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
              SEE IT IN ACTION
            </p>
            <h2
              className="font-black text-white tracking-tight mt-4 leading-tight"
              style={{ fontSize: 'clamp(2.5rem,5vw,5rem)' }}
            >
              A missed inquiry<br />
              at 9pm.<br />
              A booked tour<br />
              <span style={{ color: 'var(--orange)' }}>by 9:01.</span>
            </h2>
            <p className="mt-6 text-[15px] max-w-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
              While NPI&apos;s front desk was closed, Xovera texted back in seconds, answered the questions, and booked the tour straight into the calendar. No lead left on read.
            </p>

            <div className="flex gap-10 mt-10">
              {[
                { num: '<60s', label: 'Avg. reply time' },
                { num: '3.2×', label: 'More tours booked' },
                { num: '0', label: 'Leads to voicemail' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-[2.5rem] font-black text-white leading-none">{stat.num}</div>
                  <div className="text-[13px] mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <MagneticButton
                className="px-7 py-3.5 font-semibold text-sm rounded-full text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: 'var(--orange)' } as React.CSSProperties}
              >
                See a Lead Live →
              </MagneticButton>
            </div>
          </div>

          {/* Right */}
          <div ref={rightRef} style={{ opacity: 0 }}>
            <PhoneChat />
          </div>
        </div>
      </div>
    </section>
  )
}
