'use client'

const ROW1 = ['Mindbody', 'ABC Fitness', 'Club Automation', 'Zen Planner', 'Glofox', 'GoHighLevel', 'Wodify', 'Trainierize', 'Clubworx', 'Gymdesk']
const ROW2 = ['Gymdesk', 'Clubworx', 'Trainierize', 'Wodify', 'GoHighLevel', 'Glofox', 'Zen Planner', 'Club Automation', 'ABC Fitness', 'Mindbody']

export default function Positioning() {
  return (
    <section className="py-24 overflow-hidden bg-white">
      <div className="text-center px-6">
        <p className="text-[11px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--orange)' }}>
          WORKS WITH YOUR GYM STACK
        </p>
        <h2
          className="font-bold text-center max-w-3xl mx-auto mt-4"
          style={{ fontSize: 'clamp(1.8rem,3vw,2.8rem)', color: 'var(--text)' }}
        >
          We don&apos;t replace your gym software. We run your growth on top of it.
        </h2>
        <p className="max-w-xl mx-auto mt-4 text-[15px]" style={{ color: 'var(--muted)' }}>
          Xovera layers on top of MindBody, ABC Fitness, Club Automation, GHL — running lead acquisition, qualification, and follow-up without touching your ops.
        </p>
      </div>

      <div className="mt-16 relative">
        {/* Fade edges */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{ background: 'linear-gradient(to right, white, transparent)' }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
          style={{ background: 'linear-gradient(to left, white, transparent)' }}
        />

        {/* Row 1 — scrolls left */}
        <div className="overflow-hidden mb-4">
          <div className="flex marquee-left" style={{ width: 'max-content' }}>
            {[...ROW1, ...ROW1].map((name, i) => (
              <span
                key={i}
                className="px-8 whitespace-nowrap font-semibold text-sm opacity-40 hover:opacity-100 transition-opacity cursor-default"
                style={{ color: 'var(--muted)' }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div className="overflow-hidden">
          <div className="flex marquee-right" style={{ width: 'max-content' }}>
            {[...ROW2, ...ROW2].map((name, i) => (
              <span
                key={i}
                className="px-8 whitespace-nowrap font-semibold text-sm opacity-40 hover:opacity-100 transition-opacity cursor-default"
                style={{ color: 'var(--muted)' }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
