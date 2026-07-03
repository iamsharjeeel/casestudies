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
  const sectionRef = useRef<HTMLElement | null>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let triggered = false

    function animateIn() {
      if (triggered) return
      triggered = true

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        STATS.forEach((stat, i) => {
          if (stat.numericValue === null) return
          const el = numRefs.current[i]
          if (el) el.textContent = stat.numericValue.toString()
        })
        return
      }

      import('gsap').then(({ gsap }) => {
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
            onUpdate() {
              el.textContent = Math.round(counter.val).toString()
            },
            onComplete() {
              el.textContent = target.toString()
            },
          })
        })
      })
    }

    // IntersectionObserver reacts to real viewport geometry, so the counters
    // reliably animate in regardless of how the section entered view.
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          animateIn()
          observer.disconnect()
        })
      },
      { threshold: 0.4 }
    )
    observer.observe(section)

    // Belt-and-braces: environments that never dispatch a real intersection
    // (e.g. full-page screenshot tools) would otherwise leave counters at 0.
    const forceTimeout = window.setTimeout(animateIn, 2500)

    return () => {
      observer.disconnect()
      window.clearTimeout(forceTimeout)
    }
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#F7F7F5] border-y border-[#E5E5E5] py-12">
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
