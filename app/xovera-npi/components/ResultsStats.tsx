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
  const containerRef = useRef<HTMLDivElement | null>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let triggered = false

    function animateIn() {
      if (triggered) return
      triggered = true

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        RESULTS.forEach((stat, i) => {
          const el = numRefs.current[i]
          if (el) el.textContent = stat.value.toString()
        })
        return
      }

      import('gsap').then(({ gsap }) => {
        RESULTS.forEach((stat, i) => {
          const el = numRefs.current[i]
          if (!el) return

          const counter = { val: 0 }
          const target = stat.value

          gsap.to(counter, {
            val: target,
            duration: 2,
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
    observer.observe(container)

    // Belt-and-braces: environments that never dispatch a real intersection
    // (e.g. full-page screenshot tools) would otherwise leave counters at 0.
    const forceTimeout = window.setTimeout(animateIn, 2500)

    return () => {
      observer.disconnect()
      window.clearTimeout(forceTimeout)
    }
  }, [])

  return (
    <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 max-w-2xl mx-auto">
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
