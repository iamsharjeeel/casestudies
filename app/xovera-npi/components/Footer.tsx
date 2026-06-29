'use client'

import { useState } from 'react'

const LINKS = {
  PRODUCT: ['Features', 'CRM', 'Ads', 'Integrations', 'Services', 'Get Started'],
  SOLUTIONS: ['AI Receptionist', 'Widget Builder', 'AI Integrations', 'AI SDR', 'AI for Gyms'],
  ALTERNATIVES: ['Competitor 1', 'Competitor 2', 'Competitor 3', 'All alternatives'],
  COMPANY: ['About', 'Careers', 'Help', 'Feedback'],
}

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    <footer className="bg-white pt-16 pb-12" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Newsletter */}
          <div className="lg:max-w-xs">
            <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Get launch updates</p>
            <p className="text-[13px] mt-1" style={{ color: 'var(--muted)' }}>No spam, just product news worth knowing about.</p>
            {subscribed ? (
              <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--orange)' }}>You&apos;re subscribed!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex mt-4 gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="flex-1 border rounded-full px-4 py-2.5 text-sm focus:outline-none transition min-w-0"
                  style={{ borderColor: 'var(--border)' }}
                  onFocus={(e) => { e.currentTarget.style.boxShadow = '0 0 0 2px var(--orange)' }}
                  onBlur={(e) => { e.currentTarget.style.boxShadow = 'none' }}
                />
                <button
                  type="submit"
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-colors flex-shrink-0"
                  style={{ background: 'var(--orange)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#D94318' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--orange)' }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {Object.entries(LINKS).map(([col, items]) => (
              <div key={col}>
                <h4
                  className="text-[11px] font-bold tracking-widest uppercase mb-4"
                  style={{ color: 'var(--text)' }}
                >
                  {col}
                </h4>
                {items.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block text-[14px] mb-2 transition-colors"
                    style={{ color: 'var(--muted)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)' }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p className="text-[13px]" style={{ color: 'var(--muted)' }}>
            © 2025 Xovera. All rights reserved.
          </p>
          <a href="/" className="flex items-center gap-2 no-underline">
            <span
              className="w-3.5 h-3.5 rounded-sm inline-block"
              style={{ background: 'var(--orange)' }}
            />
            <span className="font-bold text-[15px]" style={{ color: 'var(--text)' }}>Xovera</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
