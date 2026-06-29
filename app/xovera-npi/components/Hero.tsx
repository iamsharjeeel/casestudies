'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import MagneticButton from './MagneticButton'

const HEADLINE_WORDS = ['We', 'turned', 'a', 'leaking', 'funnel', 'into', 'a', 'paying', 'machine', '—', 'automatically.']

export default function Hero() {
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const trustRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [scrollHidden, setScrollHidden] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const tl = gsap.timeline()

    tl.fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.3 })

    wordRefs.current.forEach((word, i) => {
      if (!word) return
      gsap.set(word, { opacity: 0, y: 40, rotateX: -20 })
    })

    tl.to(wordRefs.current.filter(Boolean), {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.06,
    }, '-=0.2')

    tl.fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    tl.fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    tl.fromTo(trustRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
    tl.fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '+=0.2')

    const onScroll = () => {
      if (window.scrollY > 50) setScrollHidden(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: 'var(--dark)' }}
    >
      {/* Layer 1: Video */}
      {/* TODO: Replace with real gym video — women training/managing in gym setting, warm cinematic grade, 16:9, ideally 1080p WebM for perf */}
      <video
        ref={videoRef}
        src="/videos/gym-hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0, transition: 'opacity 1s ease' }}
        onCanPlay={(e) => { (e.currentTarget as HTMLVideoElement).style.opacity = '1' }}
      />

      {/* Layer 2: Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.85) 100%)' }}
      />

      {/* Layer 3: Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto w-full">
        <div ref={eyebrowRef} className="flex items-center gap-2" style={{ opacity: 0 }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ background: 'var(--orange)' }} />
          <span
            className="text-[11px] font-semibold tracking-[0.15em] uppercase"
            style={{ color: 'var(--orange)' }}
          >
            GYM &amp; FITNESS STUDIO · CASE STUDY
          </span>
        </div>

        <div style={{ perspective: '800px' }} className="mt-6">
          <h1
            className="font-black text-white leading-[0.92] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(3.5rem,8vw,7.5rem)' }}
          >
            {HEADLINE_WORDS.map((word, i) => (
              <span
                key={i}
                ref={(el) => { wordRefs.current[i] = el }}
                className="inline-block mr-[0.2em]"
                style={{ display: 'inline-block' }}
              >
                {word === 'paying' ? (
                  <span style={{ color: 'var(--orange)' }} className="orange-underline">{word}</span>
                ) : word}
              </span>
            ))}
          </h1>
        </div>

        <p
          ref={subRef}
          className="text-lg max-w-lg mx-auto mt-8 leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.6)', opacity: 0 }}
        >
          NPI had leads. They didn&apos;t have a system. Xovera fixed the architecture — pipelines, paid ads, follow-up, booking — and deployed it in 4 weeks.
        </p>

        <div ref={ctaRef} className="flex flex-wrap gap-4 justify-center mt-10" style={{ opacity: 0 }}>
          <MagneticButton
            className="px-7 py-3.5 font-semibold text-sm rounded-full text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: 'var(--orange)' } as React.CSSProperties}
          >
            See How We Did It
          </MagneticButton>
          <MagneticButton
            className="px-7 py-3.5 font-semibold text-sm rounded-full text-white transition-all duration-200 hover:bg-white/10"
            style={{ border: '1px solid rgba(255,255,255,0.2)' } as React.CSSProperties}
          >
            Book a Free Call
          </MagneticButton>
        </div>

        <div
          ref={trustRef}
          className="mt-8 text-[13px] tracking-wide"
          style={{ color: 'rgba(255,255,255,0.3)', opacity: 0 }}
        >
          No new software · Deployed in days · Australia &amp; US
        </div>
      </div>

      {/* Scroll indicator */}
      {!scrollHidden && (
        <div
          ref={scrollRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border-2 flex-center"
          style={{ borderColor: 'rgba(255,255,255,0.2)', opacity: 0 }}
        >
          <div className="w-1 h-1.5 rounded-full bg-white animate-bounce" />
        </div>
      )}
    </section>
  )
}
