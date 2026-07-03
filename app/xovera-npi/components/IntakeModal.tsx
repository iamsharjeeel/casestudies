'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface FormData {
  name: string
  email: string
  gymName: string
  phone: string
  leadsPerMonth: string
}

interface IntakeModalProps {
  open: boolean
  onClose: () => void
}

export default function IntakeModal({ open, onClose }: IntakeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    gymName: '',
    phone: '',
    leadsPerMonth: '',
  })

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else {
      if (dialog.open) dialog.close()
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: Replace with real endpoint (e.g. POST /api/demo-request)
    console.log('Demo request:', formData)
    setSubmitted(true)
  }

  function handleClose() {
    setSubmitted(false)
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      className="backdrop:bg-black/60 bg-transparent p-0 m-auto max-w-none w-full h-full max-h-none open:flex open:items-center open:justify-center"
      aria-labelledby="intake-modal-title"
    >
      <div className="relative w-full max-w-md mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-[#111111] px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image
              src="/brand/voxility-icon.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
              aria-hidden="true"
            />
            <span className="font-bold text-white text-base tracking-tight">Xovera</span>
          </div>
          <button
            onClick={handleClose}
            className="text-white/60 hover:text-white transition-colors p-1"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-6">
          {submitted ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-[#FEF0EB] flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#111111]">You&apos;re on the list.</h3>
              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                We&apos;ll reach out within one business day to book your live demo. No spam — just a real walkthrough of Xovera answering a lead for your gym.
              </p>
              <button
                onClick={handleClose}
                className="mt-6 bg-[#F4501E] text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-[#D94318] transition-colors text-sm"
              >
                Got it
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E]">
                Book your demo
              </p>
              <h2 id="intake-modal-title" className="text-xl font-bold text-[#111111] mt-2 leading-tight">
                See Xovera answer a real lead for your gym — live.
              </h2>
              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                20 minutes. No slides. No pitch. Just a live walkthrough.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-3.5 mt-5">
                {[
                  { label: 'Your name', name: 'name', type: 'text', placeholder: 'Jane Smith' },
                  { label: 'Work email', name: 'email', type: 'email', placeholder: 'jane@yourgym.com' },
                  { label: 'Gym / studio name', name: 'gymName', type: 'text', placeholder: 'Peak Performance Studio' },
                  { label: 'Phone', name: 'phone', type: 'tel', placeholder: '+1 555 000 0000' },
                ].map(field => (
                  <div key={field.name}>
                    <label className="block text-xs text-gray-600 mb-1 font-medium">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.name === 'name' || field.name === 'email'}
                      value={formData[field.name as keyof FormData]}
                      onChange={handleFormChange}
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F4501E] focus:border-transparent transition"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs text-gray-600 mb-1 font-medium">How many leads per month</label>
                  <select
                    name="leadsPerMonth"
                    value={formData.leadsPerMonth}
                    onChange={handleFormChange}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F4501E] focus:border-transparent transition bg-white"
                  >
                    <option value="">Select range</option>
                    <option value="<50">&lt;50</option>
                    <option value="50-200">50–200</option>
                    <option value="200+">200+</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F4501E] text-white font-semibold py-3 rounded-lg hover:bg-[#D94318] transition-colors text-sm mt-1"
                >
                  Book my demo →
                </button>
              </form>
              <p className="text-xs text-gray-400 text-center mt-3">
                Free while in beta · We&apos;ll only follow up about your demo request.
              </p>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
