'use client'

import { useState } from 'react'
import MagneticButton from './MagneticButton'

export default function CTAForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    console.log('Demo request:', data)
    setSubmitted(true)
  }

  return (
    <section
      className="py-24 border-t"
      style={{
        background: 'var(--dark)',
        borderColor: 'rgba(255,255,255,0.1)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 25% 60%, rgba(244,80,30,0.07) 0%, transparent 55%)' }}
      />
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-20 items-start relative z-10">
        {/* Left */}
        <div>
          <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
            BOOK YOUR DEMO
          </p>
          <h2
            className="font-black text-white tracking-tight mt-4 leading-tight"
            style={{ fontSize: 'clamp(2.5rem,4vw,4rem)' }}
          >
            Your gym has<br />the same gaps<br />NPI had.
          </h2>
          <p className="mt-6 text-[15px]" style={{ color: 'rgba(255,255,255,0.55)' }}>
            In 20 minutes we&apos;ll show you Xovera answering a real lead for your gym — texting, qualifying, and booking a tour live. No slides. No pitch.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              'Free while in beta — no card required',
              'Live in an afternoon, no new software to learn',
              'Running across Australia and the US',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                  style={{ background: 'var(--orange)' }}
                />
                <span className="text-[15px]" style={{ color: 'rgba(255,255,255,0.6)' }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — form card */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mb-4">
                <circle cx="12" cy="12" r="11" stroke="var(--orange)" strokeWidth="2" />
                <path d="M7 12l3 3 7-7" stroke="var(--orange)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-lg font-semibold" style={{ color: 'var(--text)' }}>
                Thanks — we&apos;ll be in touch shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: 'name', label: 'Your name', type: 'text', placeholder: 'Alex Johnson' },
                { name: 'email', label: 'Work email', type: 'email', placeholder: 'alex@yourgym.com' },
                { name: 'gym', label: 'Gym / studio name', type: 'text', placeholder: 'Peak Performance Studio' },
                { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 555 000 0000' },
              ].map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="block text-[13px] font-semibold mb-1.5"
                    style={{ color: 'var(--text)' }}
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-4 py-3 text-[15px] rounded-xl border focus:outline-none transition"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 0 2px var(--orange)'
                      e.currentTarget.style.borderColor = 'transparent'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none'
                      e.currentTarget.style.borderColor = 'var(--border)'
                    }}
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="leads"
                  className="block text-[13px] font-semibold mb-1.5"
                  style={{ color: 'var(--text)' }}
                >
                  Leads per month
                </label>
                <select
                  id="leads"
                  name="leads"
                  className="w-full px-4 py-3 text-[15px] rounded-xl border focus:outline-none transition"
                  style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
                  onFocus={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 0 2px var(--orange)'
                    e.currentTarget.style.borderColor = 'transparent'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.borderColor = 'var(--border)'
                  }}
                >
                  <option value="">Select range</option>
                  <option value="<50">&lt;50</option>
                  <option value="50-200">50–200</option>
                  <option value="200+">200+</option>
                  <option value="not-sure">Not sure</option>
                </select>
              </div>

              <MagneticButton
                type="submit"
                className="w-full py-3.5 font-semibold text-[15px] rounded-xl text-white transition-colors mt-2"
                style={{ background: 'var(--orange)' } as React.CSSProperties}
              >
                Book my demo →
              </MagneticButton>

              <p className="text-[12px] text-center mt-3" style={{ color: 'var(--muted)' }}>
                We&apos;ll only follow up about your demo request.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
