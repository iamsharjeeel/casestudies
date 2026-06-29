'use client'

import { useEffect, useRef } from 'react'

interface ResultStat {
  value: number
  label: string
}

const RESULTS: ResultStat[] = [
  { value: 486, label: 'Leads Generated' },
  { value: 214, label: 'Tours Booked' },
  { value: 151, label: 'Leads Qualified' },
  { value: 42, label: 'Active Ongoing Members from this cohort' },
]

export default function ResultsStats() {
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        RESULTS.forEach((stat, i) => {
          const el = numRefs.current[i]
          if (!el) return

          const counter = { val: 0 }
          const target = stat.value

          gsap.to(counter, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate() {
              el.textContent = Math.round(counter.val).toString()
            },
            onComplete() {
              el.textContent = target.toString()
            },
          })
        })
      })
    })
  }, [])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 max-w-2xl mx-auto">
      {RESULTS.map((stat, i) => (
        <div
          key={stat.label}
          className="border border-white/10 rounded-2xl p-8 text-center"
        >
          <span className="text-4xl font-extrabold text-[#F4501E] tabular-nums">
            <span ref={el => { numRefs.current[i] = el }}>0</span>
          </span>
          <p className="text-white/70 text-sm mt-2 leading-snug">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
