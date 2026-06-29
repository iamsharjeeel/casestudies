'use client'

import { useEffect, useState } from 'react'

export default function AnnouncementBar() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem('npi-announcement-dismissed')
    if (dismissed === '1') setHidden(true)
  }, [])

  const dismiss = () => {
    setHidden(true)
    localStorage.setItem('npi-announcement-dismissed', '1')
  }

  if (hidden) return null

  return (
    <div
      style={{ background: 'var(--orange)' }}
      className="relative py-2.5 text-center text-white text-[13px] font-medium"
    >
      ★ NPI Case Study · 486 leads, 214 booked tours, 4 weeks ·{' '}
      <a href="#results" className="underline">
        Read the full story →
      </a>
      <button
        onClick={dismiss}
        aria-label="Dismiss"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors leading-none text-lg"
      >
        ×
      </button>
    </div>
  )
}
