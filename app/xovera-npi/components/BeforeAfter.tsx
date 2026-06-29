'use client'

import { useState } from 'react'

const BEFORE = [
  'Leads arriving from multiple channels with zero central follow-up',
  'Staff manually chasing inquiries, dropping the ball after 48 hours',
  'Ad spend with no visibility back to actual booked revenue',
  'No system to qualify, nurture, or rebook cold leads',
  'Front desk gone at 5pm — every evening enquiry lost',
]

const AFTER = [
  'Centralised all lead sources into one GHL pipeline',
  'AI follow-up responds in under 60 seconds, 24/7',
  'Full Meta Conversions API — cost per booked tour tracked',
  '8 automation sequences: qualify, nurture, rebook, reactivate',
  'Voice AI answers after-hours calls, books directly into calendar',
]

export default function BeforeAfter() {
  const [active, setActive] = useState<'before' | 'after'>('before')

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
            FROM NPI, YOUR CALL
          </p>
          <h2
            className="font-bold mt-4"
            style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', color: 'var(--text)' }}
          >
            The gaps NPI had — and how we closed them
          </h2>
        </div>

        {/* Toggle */}
        <div
          className="flex rounded-full p-1 w-fit mx-auto mt-8"
          style={{ background: 'var(--off-white)' }}
        >
          {(['before', 'after'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className="px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300"
              style={{
                background: active === tab ? 'var(--orange)' : 'transparent',
                color: active === tab ? 'white' : 'var(--muted)',
              }}
            >
              {tab === 'before' ? 'Before Xovera' : 'After Xovera'}
            </button>
          ))}
        </div>

        {/* Card */}
        <div
          className="mt-8 rounded-3xl overflow-hidden border shadow-sm transition-colors duration-300"
          style={{
            borderColor: 'var(--border)',
            background: active === 'before' ? 'var(--off-white)' : 'var(--dark)',
          }}
        >
          <div className="p-10" style={{ opacity: 1, transition: 'opacity 0.3s ease' }}>
            <h3
              className="text-2xl font-bold"
              style={{ color: active === 'before' ? 'var(--text)' : 'white' }}
            >
              {active === 'before' ? 'What NPI was dealing with' : 'What Xovera built and activated'}
            </h3>
            <ul className="mt-6 space-y-4">
              {(active === 'before' ? BEFORE : AFTER).map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 mt-0.5 font-bold"
                    style={{ color: active === 'before' ? 'var(--muted)' : 'var(--orange)' }}
                  >
                    {active === 'before' ? '—' : '✓'}
                  </span>
                  <span
                    className="text-[15px]"
                    style={{ color: active === 'before' ? 'var(--text)' : 'rgba(255,255,255,0.7)' }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
