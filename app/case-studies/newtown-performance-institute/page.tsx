import { ContentSection } from "@/components/section";
import { CtaSection } from "@/components/cta-section";
import { FeatureList } from "@/components/feature-list";
import { PullQuote } from "@/components/pull-quote";
import { StatGrid } from "@/components/stat-grid";

export { metadata } from "./metadata";

const builtItems = [
  "3 fully built GHL pipelines — NPI Sales, Youth Performance, and Newtown Sports Center — each with stage logic, source tracking, and task automation specific to that program",
  "Meta and Google ad campaigns — built, launched, and actively managed across multiple programs including Adult MMA, Youth MMA, Youth Performance, and facility rentals",
  "Automated follow-up sequences — SMS, email, and task-based workflows triggered at every stage of the pipeline so no lead goes cold",
  "Notification and task systems — so the right team member gets the right alert at the right time, without anything falling through manually",
  "Calendar and booking integration — trial bookings, athlete evaluations, and consultations flowing directly into the pipeline without staff intervention",
  "Full team training — two months of hands-on sessions to get the NPI team confident running the system themselves",
  "Ongoing technical support — continuous help as the system scaled and new programs were added",
];

const scopeStats = [
  { value: "3", label: "Pipelines Built" },
  { value: "2", label: "Businesses Systemised" },
  { value: "4", label: "Ad Programs Running" },
  { value: "1", label: "Month Full Build" },
  { value: "Ongoing", label: "Technical Partnership" },
];

export default function NewtownPerformanceInstituteCaseStudy() {
  return (
    <main>
      <section className="relative isolate overflow-hidden pt-28 md:pt-32">
        <div className="absolute inset-0 -z-30 mesh-bg" aria-hidden="true" />
        <div
          className="absolute inset-0 -z-20 grid-overlay opacity-60"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-24 -z-10 h-[520px] w-[520px] animate-orb-float rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(closest-side, var(--orb-glow-primary), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-40 -z-10 h-[600px] w-[600px] rounded-full opacity-60 animate-orb-float"
          style={{
            background:
              "radial-gradient(closest-side, var(--orb-glow-amber), transparent 70%)",
            filter: "blur(80px)",
            animationDelay: "4s",
          }}
        />

        <div className="container relative mx-auto max-w-[1320px] px-5 pb-20 md:px-8 md:pb-28">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-primary" />
              </span>
              Case Study — Sports &amp; Athletic Performance
            </div>

            <h1
              className="text-balance font-extrabold tracking-tight text-foreground"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5.25rem)",
                lineHeight: 1.02,
                letterSpacing: "-0.04em",
              }}
            >
              From Scattered Systems to a Pipeline That Runs Itself.
            </h1>

            <p className="mt-7 max-w-[58ch] text-balance text-lg leading-relaxed text-muted-foreground md:text-[21px]">
              How Newtown Performance Institute went from multiple disconnected
              tools and minimal ad presence to a fully automated revenue system —
              built, trained, and managed by Voxility.
            </p>
          </div>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <ContentSection title="The Client">
        <p>
          Newtown Performance Institute is the competitive performance arm of
          Newtown Athletic Club — one of the most established athletic
          facilities in the region. Home to world-class coaches, MMA programming
          under Eddie Alvarez&apos;s Underground Kings, youth and adult
          performance tracks, and a growing sports center, NPI isn&apos;t a
          typical gym. It&apos;s a serious operation with serious programs.
        </p>
        <p>
          They came to Voxility through a referral. And what we found was a
          facility that was running strong on the floor but losing ground
          everywhere else.
        </p>
      </ContentSection>

      <div className="letterbox-divider" aria-hidden="true" />

      <ContentSection title="The Problem">
        <p>
          NPI wasn&apos;t starting from zero — they had tools in place. But
          nothing talked to each other. Leads came in from multiple sources and
          fell through the cracks. Follow-up was manual and inconsistent. Ads
          were minimal and unmeasured. There was no central system tracking
          where a prospect was in their journey, no automation moving them
          forward, and no visibility into what was working.
        </p>
        <p>
          The gap between someone showing interest and actually walking through
          the door was costing them — quietly, consistently, across every
          program.
        </p>
      </ContentSection>

      <div className="letterbox-divider" aria-hidden="true" />

      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <div className="mb-5 flex items-center gap-2">
                <span className="inline-block h-px w-6 bg-gradient-to-r from-primary to-transparent" />
              </div>
              <h2
                className="max-w-[22ch] text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
                style={{ lineHeight: 1.04, letterSpacing: "-0.03em" }}
              >
                What We Built
              </h2>
            </div>
            <div className="lg:col-span-7">
              <div className="gradient-border rounded-lg">
                <div className="rounded-lg bg-card p-6 shadow-card md:p-8">
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    Over the course of the first month we audited everything,
                    stripped out what wasn&apos;t working, and built a unified
                    growth infrastructure from the ground up. The second month
                    was dedicated to training their team and dialling in
                    performance.
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    Here&apos;s what the full build included:
                  </p>
                  <FeatureList items={builtItems} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <ContentSection title="The Result">
        <p>
          What started as a single pipeline engagement expanded into a fully
          operational growth system across multiple business units — eventually
          extending to Newtown Athletic Club as a whole.
        </p>
        <p>
          NPI now runs one of the most dialled-in membership pipelines
          we&apos;ve built for a sports facility. Leads are tracked from first
          touch to converted member. Follow-up happens automatically. The team
          spends time coaching, not chasing.
        </p>
        <p>
          The pipeline across NPI Sales, Youth Performance, and Newtown Sports
          Center now holds hundreds of active contacts at various stages — with
          new leads coming in daily from both Meta and Google, and automations
          handling the gap between interest and booking without manual input.
        </p>
      </ContentSection>

      <PullQuote
        quote="Working with Voxility completely changed how we operate. The system they built runs in the background while our team focuses on what they're actually here to do."
        attribution="— Leadership Team, Newtown Performance Institute"
        note="Note to dev: this is a paraphrased sentiment, replace with direct quote once confirmed by client"
      />

      <div className="letterbox-divider" aria-hidden="true" />

      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="mb-5 flex items-center gap-2">
            <span className="inline-block h-px w-6 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <h2
            className="mb-10 max-w-[22ch] text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
            style={{ lineHeight: 1.04, letterSpacing: "-0.03em" }}
          >
            The Scope — At a Glance
          </h2>
          <StatGrid items={scopeStats} />
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <CtaSection
        headline="Your facility deserves a system that matches what you deliver on the floor."
        subtext="We build the infrastructure, run the ads, and train your team — so growth stops depending on who remembered to follow up."
        buttonLabel="Book a Strategy Call"
        buttonHref="https://voxility.ai#contact"
      />
    </main>
  );
}
