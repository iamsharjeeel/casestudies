'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Stat {
  value: number | null
  label: string
  display: string
}

const STATS: Stat[] = [
  { value: 1, label: 'Funnel Built', display: '1' },
  { value: 1, label: 'CRM Centralised', display: '1' },
  { value: 8, label: 'Automations Live', display: '8' },
  { value: null, label: 'Monthly Retainer', display: 'Ongoing' },
]

export default function StatsBar() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])
  const colRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 50%',
      once: true,
      onEnter: () => {
        STATS.forEach((stat, i) => {
          const col = colRefs.current[i]
          if (!col) return

          if (!prefersReducedMotion) {
            gsap.fromTo(col, { opacity: 0, y: 20 }, {
              opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: i * 0.15,
            })
          }

          if (stat.value !== null && !prefersReducedMotion) {
            const span = numRefs.current[i]
            if (!span) return
            gsap.to({ val: 0 }, {
              val: stat.value,
              duration: 1.5,
              ease: 'power2.out',
              delay: i * 0.15,
              onUpdate: function () {
                span.textContent = Math.round(this.targets()[0].val).toString()
              },
            })
          }
        })
      },
    })

    return () => st.kill()
  }, [])

  return (
    <div
      ref={sectionRef}
      className="py-14 border-y"
      style={{ background: 'var(--off-white)', borderColor: 'var(--border)' }}
    >
      <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x" style={{ borderColor: 'var(--border)' }}>
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            ref={(el) => { colRefs.current[i] = el }}
            className="flex-1 text-center px-8 py-8 md:py-0"
          >
            <div
              className="font-black tracking-tight"
              style={{ fontSize: 'clamp(2.5rem,4vw,4rem)', color: 'var(--orange)' }}
            >
              <span ref={(el) => { numRefs.current[i] = el }}>
                {stat.display}
              </span>
            </div>
            <div className="text-[13px] mt-1 font-medium" style={{ color: 'var(--muted)' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
