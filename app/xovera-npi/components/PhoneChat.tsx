'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Message {
  type: 'received' | 'sent' | 'system' | 'pill'
  text: string
  time?: string
}

const MESSAGES: Message[] = [
  { type: 'received', text: "Hi, saw your ad — how much is membership? 😊", time: "9:01 PM" },
  { type: 'sent', text: "Hey! Thanks for reaching out 👋 Plans start at $89/mo. Want to book a free trial?" },
  { type: 'received', text: "Yeah, tomorrow evening could work." },
  { type: 'sent', text: "Perfect — I've got Thu 6:30pm open. Want me to lock it in?" },
  { type: 'received', text: "Yes please 🙌" },
  { type: 'system', text: "Booked! You'll get a reminder text. See you Thursday. 🎉" },
  { type: 'pill', text: "✓ Tour booked · synced to CRM" },
]

export default function PhoneChat() {
  const containerRef = useRef<HTMLDivElement>(null)
  const msgRefs = useRef<(HTMLDivElement | null)[]>([])
  const phoneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!prefersReducedMotion) {
      msgRefs.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 0, y: 8 })
      })

      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 60%',
        once: true,
        onEnter: () => {
          gsap.to(msgRefs.current.filter(Boolean), {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.4,
            ease: 'power2.out',
            onComplete: () => {
              if (phoneRef.current) {
                gsap.to(phoneRef.current, {
                  y: -12,
                  duration: 3,
                  ease: 'sine.inOut',
                  yoyo: true,
                  repeat: -1,
                })
              }
            },
          })
        },
      })

      return () => st.kill()
    }
  }, [])

  return (
    <div ref={containerRef} className="relative flex justify-center items-center py-16">
      {/* Glow behind phone */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background: 'var(--orange)',
          opacity: 0.06,
          filter: 'blur(100px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Phone frame */}
      <div
        ref={phoneRef}
        className="relative z-10"
        style={{
          width: 300,
          background: '#0D0D0D',
          borderRadius: 40,
          border: '1px solid rgba(255,255,255,0.1)',
          overflow: 'hidden',
          boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
        }}
      >
        {/* Status bar */}
        <div className="flex justify-between px-6 pt-3 pb-2 text-[10px]" style={{ color: 'rgba(255,255,255,0.4)' }}>
          <span>9:00 PM</span>
          <span>●● ▮</span>
        </div>

        {/* Contact bar */}
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
        >
          <div
            className="w-8 h-8 rounded-full flex-center text-white text-[11px] font-bold flex-shrink-0"
            style={{ background: 'var(--orange)' }}
          >
            X
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-semibold">Xovera AI</div>
            <div className="text-green-400 text-[11px]">Online</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 4.11a2 2 0 0 1 2-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>

        {/* Messages */}
        <div className="px-4 py-4 space-y-3 flex flex-col justify-end" style={{ minHeight: 360 }}>
          {MESSAGES.map((msg, i) => (
            <div
              key={i}
              ref={(el) => { msgRefs.current[i] = el }}
            >
              {msg.type === 'received' && (
                <div>
                  <div
                    className="rounded-2xl px-3.5 py-2.5 text-[13px] max-w-[80%]"
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.8)',
                      borderRadius: '1rem',
                      borderTopLeftRadius: '4px',
                    }}
                  >
                    {msg.text}
                  </div>
                  {msg.time && (
                    <div className="text-[10px] mt-1" style={{ color: 'rgba(255,255,255,0.25)' }}>{msg.time}</div>
                  )}
                </div>
              )}
              {msg.type === 'sent' && (
                <div className="flex justify-end">
                  <div
                    className="px-3.5 py-2.5 text-[13px] max-w-[80%] text-white"
                    style={{
                      background: 'var(--orange)',
                      borderRadius: '1rem',
                      borderTopRightRadius: '4px',
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              )}
              {msg.type === 'system' && (
                <div className="text-center text-[12px] font-medium" style={{ color: 'var(--orange)' }}>
                  {msg.text}
                </div>
              )}
              {msg.type === 'pill' && (
                <div className="flex justify-center">
                  <span
                    className="flex items-center gap-1.5 text-[11px] rounded-full px-3 py-1 font-medium text-green-400"
                    style={{ background: 'rgba(34,197,94,0.15)' }}
                  >
                    {msg.text}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input bar */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          <div
            className="flex-1 rounded-full px-4 py-2 text-[13px]"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.25)' }}
          >
            Message...
          </div>
          <div
            className="w-8 h-8 rounded-full flex-center flex-shrink-0"
            style={{ background: 'var(--orange)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
