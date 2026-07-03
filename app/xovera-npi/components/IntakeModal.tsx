'use client'

import { useEffect, useState } from 'react'

interface FormData {
  name: string
  email: string
  gymName: string
  phone: string
  leadsPerMonth: string
}

const EMPTY_FORM: FormData = {
  name: '',
  email: '',
  gymName: '',
  phone: '',
  leadsPerMonth: '',
}

function IconClose() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

export default function IntakeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: Replace with real endpoint (e.g. POST /api/demo-request)
    console.log('Demo request:', formData)
    setSubmitted(true)
  }

  function handleClose() {
    onClose()
    // Reset after the close transition so the form doesn't visibly flash on reopen.
    setTimeout(() => {
      setSubmitted(false)
      setFormData(EMPTY_FORM)
    }, 200)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book your Xovera demo"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={handleClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 transition-colors"
        >
          <IconClose />
        </button>

        {!submitted ? (
          <div className="p-8">
            <img
              src="/brand/voxility-icon.svg"
              alt=""
              aria-hidden="true"
              className="w-8 h-8 mb-5"
              draggable={false}
            />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E]">
              BOOK YOUR DEMO
            </p>
            <h2 className="text-2xl font-extrabold text-[#111111] mt-2 leading-tight">
              See Xovera answer a real lead — live.
            </h2>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              20 minutes. No slides, no pitch. Just Xovera texting, qualifying, and booking a tour for your gym.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              {[
                { label: 'Your name', name: 'name', type: 'text', placeholder: 'Jane Smith' },
                { label: 'Work email', name: 'email', type: 'email', placeholder: 'jane@yourgym.com' },
                { label: 'Gym / studio name', name: 'gymName', type: 'text', placeholder: 'Peak Performance Studio' },
                { label: 'Phone', name: 'phone', type: 'tel', placeholder: '+1 555 000 0000' },
              ].map(field => (
                <div key={field.name}>
                  <label className="block text-sm text-gray-600 mb-1 font-medium">{field.label}</label>
                  <input
                    required
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name as keyof FormData]}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F4501E] focus:border-transparent transition"
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm text-gray-600 mb-1 font-medium">How many leads per month</label>
                <select
                  name="leadsPerMonth"
                  value={formData.leadsPerMonth}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F4501E] focus:border-transparent transition bg-white"
                >
                  <option value="">Select range</option>
                  <option value="<50">&lt;50</option>
                  <option value="50-200">50–200</option>
                  <option value="200+">200+</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F4501E] text-white font-semibold py-3 rounded-lg hover:bg-[#D94318] transition-colors text-sm mt-2"
              >
                Book my demo →
              </button>
            </form>
            <p className="text-xs text-gray-400 text-center mt-3">
              We&apos;ll only follow up about your demo request.
            </p>
          </div>
        ) : (
          <div className="p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F4501E] flex items-center justify-center mx-auto">
              <IconCheck />
            </div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E] mt-6">
              REQUEST RECEIVED
            </p>
            <h2 className="text-2xl font-extrabold text-[#111111] mt-2">
              You&apos;re booked in, {formData.name.split(' ')[0] || 'friend'}.
            </h2>
            <p className="text-gray-500 text-sm mt-3 leading-relaxed max-w-xs mx-auto">
              A member of the Xovera team will reach out within one business day to lock in your live walkthrough.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 bg-[#111111] text-white font-semibold px-6 py-3 rounded-full hover:bg-black transition-colors text-sm"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
