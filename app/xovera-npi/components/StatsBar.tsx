'use client'

import { useEffect, useRef } from 'react'

interface StatItem {
  numericValue: number | null
  displayValue: string
  label: string
}

const STATS: StatItem[] = [
  { numericValue: 1, displayValue: '1', label: 'Funnel Built' },
  { numericValue: 1, displayValue: '1', label: 'CRM System' },
  { numericValue: 8, displayValue: '8', label: 'Automations Live' },
  { numericValue: null, displayValue: 'Ongoing', label: 'Monthly Retainer' },
]

export default function StatsBar() {
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        STATS.forEach((stat, i) => {
          if (stat.numericValue === null) return
          const el = numRefs.current[i]
          if (!el) return

          const counter = { val: 0 }
          const target = stat.numericValue

          gsap.to(counter, {
            val: target,
            duration: 1.5,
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
    <section className="bg-[#F7F7F5] border-y border-[#E5E5E5] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center py-4 px-6 ${
                i < STATS.length - 1 ? 'md:border-r md:border-[#E5E5E5]' : ''
              }`}
            >
              <span className="text-4xl font-extrabold text-[#F4501E] tabular-nums">
                {stat.numericValue !== null ? (
                  <span ref={el => { numRefs.current[i] = el }}>0</span>
                ) : (
                  stat.displayValue
                )}
              </span>
              <span className="text-sm text-gray-500 mt-1">/ {stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
