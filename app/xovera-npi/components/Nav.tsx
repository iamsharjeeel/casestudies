'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = ['Features', 'Integrations', 'Services', 'Alternatives', 'Blog']

export default function Nav() {
  const navRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const st = ScrollTrigger.create({
      start: '80px top',
      onEnter: () => nav.classList.add('shadow-sm'),
      onLeaveBack: () => nav.classList.remove('shadow-sm'),
    })

    return () => st.kill()
  }, [])

  return (
    <>
      <nav
        ref={navRef}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b h-16 flex items-center transition-shadow duration-200"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 no-underline">
            <span
              className="w-3.5 h-3.5 rounded-sm inline-block relative"
              style={{ background: 'var(--orange)', top: '-1px' }}
            />
            <span className="font-bold text-[17px]" style={{ color: 'var(--text)' }}>Xovera</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm transition-colors"
                style={{ color: 'var(--muted)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              className="text-sm transition-colors"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
            >
              Log in
            </a>
            <MagneticButton
              className="px-4 py-2 text-sm font-semibold rounded-full text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: 'var(--orange)' } as React.CSSProperties}
            >
              Get started
            </MagneticButton>
          </div>

          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-0.5 bg-current" style={{ color: 'var(--text)' }} />
            <span className="block w-6 h-0.5 bg-current" />
            <span className="block w-6 h-0.5 bg-current" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
          style={{ background: 'var(--dark)' }}
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl"
            aria-label="Close menu"
          >
            ×
          </button>
          <div className="flex flex-col items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={() => setMenuOpen(false)}
                className="text-4xl font-bold text-white hover:text-[--orange] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
