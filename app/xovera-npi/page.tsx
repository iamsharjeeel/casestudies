'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import HeroVideo from './components/HeroVideo'
import StatsBar from './components/StatsBar'
import PhoneChat from './components/PhoneChat'
import ResultsStats from './components/ResultsStats'
import FAQAccordion from './components/FAQAccordion'
import IntakeModal from './components/IntakeModal'

// ─── SVG icon helpers ────────────────────────────────────────────────────────

function IconLightning() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function IconGear() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.41 2 2 0 0 1 3.62 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.07 6.07l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.72 16.92z" />
    </svg>
  )
}

function IconPipeline() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 3h5v5" /><path d="M8 3H3v5" /><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" /><path d="m15 9 6-6" />
    </svg>
  )
}

function IconBot() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="10" x="3" y="11" rx="2" /><circle cx="12" cy="5" r="2" /><path d="M12 7v4" /><line x1="8" x2="8" y1="16" y2="16" /><line x1="16" x2="16" y1="16" y2="16" />
    </svg>
  )
}

function IconCalendar() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  )
}

function IconChart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4501E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" x2="18" y1="20" y2="10" /><line x1="12" x2="12" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="14" /><line x1="2" x2="22" y1="20" y2="20" />
    </svg>
  )
}

function OrangeChip({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-9 h-9 rounded-xl bg-[#FEF0EB] flex items-center justify-center shrink-0">
      {icon}
    </div>
  )
}

// ─── Main page component ──────────────────────────────────────────────────────

export default function XoveraNpiPage() {
  const [announcementVisible, setAnnouncementVisible] = useState(true)
  const [ctaModalOpen, setCtaModalOpen] = useState(false)

  // Refs for hero entrance animation
  const heroEyebrowRef = useRef<HTMLParagraphElement>(null)
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null)
  const heroSubtextRef = useRef<HTMLParagraphElement>(null)
  const heroCTAsRef = useRef<HTMLDivElement>(null)
  const heroTrustRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Hero entrance animation
    if (!reducedMotion) {
      const heroEls = [
        heroEyebrowRef.current,
        heroHeadlineRef.current,
        heroSubtextRef.current,
        heroCTAsRef.current,
        heroTrustRef.current,
      ].filter(Boolean)

      gsap.fromTo(
        heroEls,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out', delay: 0.2 }
      )
    }

    // Section reveals use IntersectionObserver rather than scroll-position math:
    // it fires based on actual viewport geometry, so it can't get stuck showing
    // permanently-empty sections the way scroll-offset triggers can (e.g. when a
    // page is captured/rendered without dispatching real incremental scroll events).
    document.querySelectorAll<HTMLElement>('[data-gsap-group]').forEach(group => {
      group.querySelectorAll<HTMLElement>('[data-gsap-card]').forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.12}s`
      })
    })

    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const target = entry.target as HTMLElement
          if (target.hasAttribute('data-gsap-group')) {
            target.querySelectorAll('[data-gsap-card]').forEach(card => card.classList.add('is-visible'))
          } else {
            target.classList.add('is-visible')
          }
          revealObserver.unobserve(target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    )

    document
      .querySelectorAll<HTMLElement>('[data-gsap="fade-up"], [data-gsap-group]')
      .forEach(el => revealObserver.observe(el))

    // Belt-and-braces: some environments never fire a real intersection (e.g.
    // full-page screenshot tools that render beyond the viewport without ever
    // resizing/scrolling it). Force everything visible shortly after mount so
    // content can never remain permanently hidden — a generous window still
    // leaves plenty of room for the natural scroll-in reveal above.
    const forceRevealTimeout = window.setTimeout(() => {
      document
        .querySelectorAll('[data-gsap="fade-up"], [data-gsap-card]')
        .forEach(el => el.classList.add('is-visible'))
      revealObserver.disconnect()
    }, 2500)

    return () => {
      revealObserver.disconnect()
      window.clearTimeout(forceRevealTimeout)
    }
  }, [])

  // Logo list for marquee
  const logos = [
    'Mindbody', 'ABC Fitness', 'Club Automation', 'Zen Planner',
    'Glofox', 'GoHighLevel', 'Wodify', 'Trainerize', 'Clubworx', 'Gymdesk',
  ]

  return (
    <div className="min-h-screen text-[#111111] bg-white overflow-x-hidden">

      {/* ── SECTION 0: Announcement Bar ─────────────────────────────────── */}
      {announcementVisible && (
        <div className="relative bg-[#F4501E] text-white text-center text-sm py-2 px-10">
          <span>★ New — NPI case study: 486 leads booked in 4 weeks. ·{' '}</span>
          <a href="#results" className="underline font-medium hover:no-underline">
            Read the story →
          </a>
          <button
            onClick={() => setAnnouncementVisible(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
            aria-label="Dismiss announcement"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      {/* ── SECTION 1: Nav ──────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 h-16 flex items-center">
        <nav className="max-w-7xl mx-auto w-full px-4 md:px-8 flex items-center justify-between gap-6">
          {/* Logo */}
          <a href="/xovera-npi" className="flex items-center gap-2 shrink-0">
            <img src="/brand/voxility-icon.svg" alt="" aria-hidden="true" className="w-5 h-5" draggable={false} />
            <span className="font-bold text-[#111111] text-lg tracking-tight">Xovera</span>
          </a>

          {/* Right actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setCtaModalOpen(true)}
              className="bg-[#F4501E] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#D94318] transition-colors"
            >
              Get started
            </button>
          </div>
        </nav>
      </header>

      {/* ── SECTION 2: Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
        <HeroVideo />
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
          <p
            ref={heroEyebrowRef}
            className="text-xs font-semibold tracking-widest uppercase text-[#F4501E] mb-4"
            style={{ opacity: 0 }}
          >
            GYM &amp; FITNESS STUDIO · CASE STUDY
          </p>
          <h1
            ref={heroHeadlineRef}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight"
            style={{ opacity: 0 }}
          >
            We turned a leaking funnel into a{' '}
            <br className="hidden md:block" />
            <span className="text-[#F4501E]">paying</span> machine —{' '}
            <br className="hidden md:block" />
            automatically.
          </h1>
          <p
            ref={heroSubtextRef}
            className="text-white/70 text-lg max-w-xl mx-auto mt-6 leading-relaxed"
            style={{ opacity: 0 }}
          >
            NPI had leads. They didn&apos;t have a system. Xovera fixed the architecture — pipelines, paid ads, follow-up, booking — and deployed it in 4 weeks.
          </p>
          <div
            ref={heroCTAsRef}
            className="flex flex-wrap gap-4 justify-center mt-10"
            style={{ opacity: 0 }}
          >
            <a
              href="#what-we-built"
              className="bg-[#F4501E] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#D94318] transition-colors"
            >
              See How We Did It →
            </a>
            <button
              onClick={() => setCtaModalOpen(true)}
              className="border border-white/30 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Book a Free Call
            </button>
          </div>
          <p
            ref={heroTrustRef}
            className="text-white/40 text-sm mt-6"
            style={{ opacity: 0 }}
          >
            No new software to learn · Deployed in days · Live in Australia &amp; US
          </p>
        </div>
      </section>

      {/* ── SECTION 3: Scope Stats Bar ──────────────────────────────────── */}
      <StatsBar />

      {/* ── SECTION 4: Social Proof / Logo Carousel ─────────────────────── */}
      <section className="bg-white py-20 text-center">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E]" data-gsap="fade-up">
          WORKS WITH YOUR GYM STACK
        </p>
        <h2 className="text-3xl font-bold text-black mt-4 max-w-2xl mx-auto" data-gsap="fade-up">
          We don&apos;t replace your gym software. We run your growth on top of it.
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto mt-4 leading-relaxed" data-gsap="fade-up">
          Xovera layers on top of your existing platforms — MindBody, ABC Fitness, Club Automation, GHL — to run lead acquisition, qualification, and follow-up without touching your ops.
        </p>

        {/* Logo marquee */}
        <div className="mt-12 overflow-hidden space-y-3" aria-hidden="true">
          {/* Row 1 — forward */}
          <div className="relative flex">
            <div className="flex gap-12 items-center xnpi-marquee whitespace-nowrap">
              {[...logos, ...logos].map((logo, i) => (
                <span key={i} className="text-gray-400 font-semibold text-sm hover:text-gray-700 transition-colors cursor-default opacity-60 hover:opacity-100">
                  {logo}
                </span>
              ))}
            </div>
          </div>
          {/* Row 2 — reverse */}
          <div className="relative flex">
            <div className="flex gap-12 items-center xnpi-marquee-reverse whitespace-nowrap">
              {[...logos, ...logos].reverse().map((logo, i) => (
                <span key={i} className="text-gray-400 font-semibold text-sm hover:text-gray-700 transition-colors cursor-default opacity-60 hover:opacity-100">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Three Value Props ────────────────────────────────── */}
      <section className="bg-[#F7F7F5] py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#111111]" data-gsap="fade-up">
            Three ways Xovera grew NPI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12" data-gsap-group>
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100" data-gsap-card>
              <OrangeChip icon={<IconLightning />} />
              <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E] mt-4">SPEED TO LEAD</p>
              <h3 className="text-xl font-bold text-[#111111] mt-2">Reply in seconds, not hours</h3>
              <p className="text-gray-500 mt-3 leading-relaxed text-sm">
                Every inquiry NPI received — form, ad, DM, or call — got an instant response. Xovera qualified the lead and booked a tour before the front desk saw the notification.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100" data-gsap-card>
              <OrangeChip icon={<IconGear />} />
              <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E] mt-4">FULL AUTOMATION</p>
              <h3 className="text-xl font-bold text-[#111111] mt-2">Turn every ad click into a booked session</h3>
              <p className="text-gray-500 mt-3 leading-relaxed text-sm">
                Every Meta and Google click flowed straight into NPI&apos;s pipeline. Leads were engaged, qualified, and booked — with outcome tracked back to each campaign, not just cost-per-click.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100" data-gsap-card>
              <OrangeChip icon={<IconPhone />} />
              <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E] mt-4">VOICE AI AGENTS</p>
              <h3 className="text-xl font-bold text-[#111111] mt-2">An AI receptionist that never misses a call</h3>
              <p className="text-gray-500 mt-3 leading-relaxed text-sm">
                A natural, human-sounding voice agent answered NPI&apos;s calls 24/7 — handled &quot;how much is membership?&quot;, booked tours, and routed real issues to staff. At 9pm on a Sunday, no call goes unanswered.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: Dark Demo / "See It In Action" ───────────────────── */}
      <section className="bg-[#111111] py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E]" data-gsap="fade-up">
                SEE IT IN ACTION
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4 leading-tight" data-gsap="fade-up">
                A missed inquiry at 9pm.{' '}
                <br />
                <span className="text-[#F4501E]">A booked tour by 9:01.</span>
              </h2>
              <p className="text-white/60 mt-4 max-w-sm leading-relaxed" data-gsap="fade-up">
                While NPI&apos;s front desk was closed, Xovera texted back in seconds, answered the questions, and booked the tour straight into the calendar. No lead left on read.
              </p>

              {/* Micro-stats */}
              <div className="flex gap-8 mt-8" data-gsap="fade-up">
                {[
                  { value: '<60s', label: 'Avg. reply time' },
                  { value: '3.2×', label: 'More tours booked' },
                  { value: '0', label: 'Leads left to voicemail' },
                ].map(s => (
                  <div key={s.label}>
                    <p className="text-2xl font-extrabold text-[#F4501E]">{s.value}</p>
                    <p className="text-white/50 text-xs mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setCtaModalOpen(true)}
                className="inline-block mt-8 bg-[#F4501E] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#D94318] transition-colors"
              >
                See How to Answer a Lead Live →
              </button>
            </div>

            {/* Right — phone mockup + Three.js canvas */}
            <PhoneChat />
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Problem vs Fix ───────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-center text-xs font-semibold tracking-widest uppercase text-[#F4501E]" data-gsap="fade-up">
            FROM NPI, YOUR CALL
          </p>
          <h2 className="text-3xl font-bold text-center text-[#111111] mt-4" data-gsap="fade-up">
            The gaps NPI had — and how we closed them
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12" data-gsap-group>
            {/* Before card */}
            <div className="bg-[#F7F7F5] rounded-2xl p-8" data-gsap-card>
              <span className="inline-block bg-gray-200 text-gray-500 text-xs font-medium rounded-full px-3 py-1">
                BEFORE XOVERA
              </span>
              <h3 className="text-xl font-bold text-[#111111] mt-5 mb-4">What NPI was dealing with</h3>
              <ul className="space-y-3">
                {[
                  'Leads coming from multiple channels with no central follow-up',
                  'Staff manually chasing inquiries, dropping the ball after 48 hours',
                  'Ad spend with no tracking back to actual revenue',
                  'No system for qualifying, nurturing, or rebooking leads',
                  'Relied on front desk availability — gone at 5pm',
                ].map(item => (
                  <li key={item} className="flex gap-3 text-gray-700 text-sm">
                    <span className="text-[#F4501E] shrink-0 font-bold">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* After card */}
            <div className="bg-[#111111] rounded-2xl p-8" data-gsap-card>
              <span className="inline-block bg-[#F4501E] text-white text-xs font-semibold rounded-full px-3 py-1">
                AFTER XOVERA
              </span>
              <h3 className="text-xl font-bold text-white mt-5 mb-4">What we built and activated</h3>
              <ul className="space-y-3">
                {[
                  'Centralised all lead sources into one GHL pipeline',
                  'AI follow-up responds in under 60 seconds, 24/7',
                  'Full Meta Conversions API attribution — cost per booked tour tracked',
                  '8 automation sequences across qualify, nurture, rebook',
                  'Voice AI answers calls after hours, books directly into calendar',
                ].map(item => (
                  <li key={item} className="flex gap-3 text-white/70 text-sm">
                    <span className="text-[#F4501E] shrink-0 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 8: What We Built ────────────────────────────────────── */}
      <section id="what-we-built" className="bg-[#F7F7F5] py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E]" data-gsap="fade-up">
            SYSTEM OVERVIEW
          </p>
          <h2 className="text-3xl font-bold text-[#111111] mt-4" data-gsap="fade-up">
            Everything we built for NPI
          </h2>
          <p className="text-gray-500 mt-3 text-base" data-gsap="fade-up">
            One platform. Every touchpoint. Deployed in 4 weeks.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12" data-gsap-group>
            {[
              {
                num: '1',
                icon: <IconPipeline />,
                title: 'Connect your tools',
                body: "Linked NPI's CRM, calendar, Meta, and Google Ads in one place. No developer required.",
              },
              {
                num: '2',
                icon: <IconBot />,
                title: 'Xovera engages every lead',
                body: 'Answers DMs, inbound calls, and ad clicks instantly. Qualifies, books, or routes in under 60 seconds.',
              },
              {
                num: '3',
                icon: <IconCalendar />,
                title: 'Tours and trials get booked',
                body: "The AI answers membership questions, optimises for bookings, and logs directly into NPI's CRM.",
              },
              {
                num: '4',
                icon: <IconChart />,
                title: 'You see members, not clicks',
                body: 'Every interaction is tracked back to a booked member — so you know exactly which ads and channels fill your floor.',
              },
            ].map(card => (
              <div key={card.num} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-left" data-gsap-card>
                <div className="flex items-center gap-3 mb-4">
                  <OrangeChip icon={card.icon} />
                  <span className="text-sm font-bold text-[#F4501E]">{card.num}</span>
                </div>
                <h3 className="font-bold text-[#111111] text-base">{card.title}</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: Results ──────────────────────────────────────────── */}
      <section id="results" className="bg-[#111111] py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E]" data-gsap="fade-up">
            THE RESULT
          </p>
          <h2 className="text-4xl font-extrabold text-white mt-4" data-gsap="fade-up">
            486 leads. 214 booked. 4 weeks.
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mt-4 leading-relaxed" data-gsap="fade-up">
            The engagement spike that put NPI into a full-capacity problem. Going from chasing leads to managing overflow.
          </p>
          <ResultsStats />
        </div>
      </section>

      {/* ── SECTION 10: CTA ──────────────────────────────────────────────── */}
      <section
        className="bg-[#111111] py-24"
        style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(244,80,30,0.08) 0%, transparent 60%), #111111' }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
            {/* Left — 3/5 */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#F4501E]" data-gsap="fade-up">
                BOOK YOUR DEMO
              </p>
              <h2 className="text-4xl font-extrabold text-white mt-4 leading-tight" data-gsap="fade-up">
                Your gym has the same gaps NPI had.
              </h2>
              <p className="text-white/60 mt-4 leading-relaxed" data-gsap="fade-up">
                In 20 minutes we&apos;ll show you Xovera answering a real lead for your gym — texting, qualifying, and booking a tour live. No slides. No pitch.
              </p>
              <ul className="mt-6 space-y-2" data-gsap="fade-up">
                {[
                  'Free while in beta — no card required',
                  'Live in an afternoon, no new software to learn',
                  'Running across Australia and the US',
                ].map(item => (
                  <li key={item} className="flex gap-3 text-white/70 text-sm">
                    <span className="text-[#F4501E] shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — 2/5 */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center" data-gsap="fade-up">
                <img
                  src="/brand/voxility-icon.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-9 h-9 mx-auto"
                  draggable={false}
                />
                <h3 className="text-lg font-bold text-[#111111] mt-4">
                  See it live in 20 minutes
                </h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                  Tell us a little about your gym and we&apos;ll book a time to walk through Xovera on a real lead.
                </p>
                <button
                  onClick={() => setCtaModalOpen(true)}
                  className="w-full bg-[#F4501E] text-white font-semibold py-3 rounded-lg hover:bg-[#D94318] transition-colors text-sm mt-6"
                >
                  Book my demo →
                </button>
                <p className="text-xs text-gray-400 text-center mt-3">
                  We&apos;ll only follow up about your demo request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: Testimonial ─────────────────────────────────────── */}
      <section className="bg-[#F7F7F5] py-20">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100">
            <div className="text-6xl text-[#F4501E] leading-none mb-4 font-serif">&ldquo;</div>
            <blockquote className="text-xl font-medium text-gray-900 leading-relaxed">
              Xovera gave us one system our staff can trust. We now know exactly where each lead is, what happens next, and who owns the next action.
            </blockquote>
            <div className="flex items-center gap-4 mt-6">
              <div className="w-10 h-10 rounded-full bg-[#F4501E] flex items-center justify-center text-white font-bold text-sm shrink-0">
                TN
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111111]">Taylor</p>
                <p className="text-sm text-gray-500">Head of Performance, Newtown Performance Institute</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 12: FAQ ─────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#111111]" data-gsap="fade-up">
            Gym owner questions
          </h2>
          <FAQAccordion />
        </div>
      </section>

      {/* ── SECTION 13: Footer ──────────────────────────────────────────── */}
      <footer className="bg-white border-t border-gray-100 py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/brand/voxility-icon.svg" alt="" aria-hidden="true" className="w-4 h-4" draggable={false} />
            <span className="font-bold text-[#111111] text-sm tracking-tight">Xovera</span>
          </div>
          <p className="text-xs text-gray-400">
            © 2025 Xovera. All rights reserved.
          </p>
        </div>
      </footer>

      <IntakeModal open={ctaModalOpen} onClose={() => setCtaModalOpen(false)} />
    </div>
  )
}
