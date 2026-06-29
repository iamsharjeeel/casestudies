'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 486, label: 'Leads Generated' },
  { value: 214, label: 'Tours Booked' },
  { value: 151, label: 'Leads Qualified' },
  { value: 42, label: 'Active Members from this cohort' },
]

export default function Results() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        if (prefersReducedMotion) return
        STATS.forEach((stat, i) => {
          const span = numRefs.current[i]
          if (!span) return
          gsap.to({ val: 0 }, {
            val: stat.value,
            duration: 2,
            ease: 'power2.out',
            delay: i * 0.2,
            onUpdate: function () {
              span.textContent = Math.round(this.targets()[0].val).toString()
            },
          })
        })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <section
      id="results"
      ref={sectionRef}
      className="min-h-screen flex flex-col items-center justify-center py-24 relative overflow-hidden"
      style={{ background: 'var(--dark)' }}
    >
      {/* Ghost watermark */}
      <div
        className="absolute pointer-events-none select-none font-black text-transparent whitespace-nowrap"
        style={{
          fontSize: '20vw',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          WebkitTextStroke: '1px rgba(255,255,255,0.025)',
          zIndex: 0,
        }}
      >
        486
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
          THE RESULT
        </p>
        <h2
          className="font-black text-white tracking-tight mt-4"
          style={{ fontSize: 'clamp(2.5rem,5vw,5rem)' }}
        >
          486 leads. 214 booked. 4 weeks.
        </h2>
        <p className="mt-4 max-w-lg mx-auto text-center" style={{ color: 'rgba(255,255,255,0.5)' }}>
          The engagement spike that turned NPI into a capacity problem. From chasing leads to managing overflow.
        </p>

        <div
          className="grid grid-cols-2 gap-px mt-20"
          style={{ background: 'rgba(255,255,255,0.1)' }}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="p-12 text-center"
              style={{ background: 'var(--dark)' }}
            >
              <div
                className="font-black tracking-tight"
                style={{ fontSize: 'clamp(3rem,6vw,6rem)', color: 'var(--orange)' }}
              >
                <span ref={(el) => { numRefs.current[i] = el }}>{stat.value}</span>
              </div>
              <div className="text-[13px] mt-2 font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
