'use client'

import { useEffect, ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis()
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    return () => {
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
