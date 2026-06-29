'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollProgress() {
  useEffect(() => {
    const el = document.getElementById('scroll-progress')
    if (!el) return

    gsap.set(el, { scaleX: 0 })

    const st = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        gsap.set(el, { scaleX: self.progress })
      },
    })

    return () => st.kill()
  }, [])

  return null
}
