"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { Button, ConicButton } from "@/components/ui/button";

type ScopeStat = {
  value: number | "Ongoing";
  label: string;
};

const scopeStats: ScopeStat[] = [
  { value: 3, label: "Pipelines Deployed" },
  { value: 2, label: "Business Units Systemized" },
  { value: 4, label: "Ad Programs Live" },
  { value: 1, label: "Month to Full Deployment" },
  { value: "Ongoing", label: "Active Partnership" },
];

const builtItems = [
  "Three full GHL pipelines for NPI Sales, Youth Performance, and Newtown Sports Center with stage-level routing and source tracking.",
  "Meta and Google campaign architecture across Adult MMA, Youth MMA, Youth Performance, and rental offers.",
  "Automated SMS, email, and task follow-up triggered by lifecycle stage, so no contact stalls between inquiry and booking.",
  "Role-based notifications so coaches, sales staff, and front desk teams receive the right action at the right time.",
  "Calendar and booking flows wired directly into pipeline stages for trials, evaluations, and consultations.",
  "Two months of team training with live SOP walkthroughs and accountability checkpoints.",
  "Ongoing technical support while adding programs, offers, and campaign variants.",
];

const quoteDevNote =
  "Note to dev: this is a paraphrased sentiment and should be replaced with a direct signed quote when available.";

const HeroParticleField = dynamic(
  () =>
    import("@/components/three/hero-particle-field").then(
      (mod) => mod.HeroParticleField,
    ),
  { ssr: false },
);

const CtaAmbientWave = dynamic(
  () =>
    import("@/components/three/cta-ambient-wave").then(
      (mod) => mod.CtaAmbientWave,
    ),
  { ssr: false },
);

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setPrefersReducedMotion(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return prefersReducedMotion;
}

function useInView<T extends HTMLElement>(
  threshold = 0.2,
  rootMargin = "0px",
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, rootMargin, threshold]);

  return { ref, inView };
}

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  translateY?: number;
  scaleFrom?: number;
  blurFrom?: number;
  threshold?: number;
};

function Reveal({
  children,
  className = "",
  delayMs = 0,
  translateY = 18,
  scaleFrom = 1,
  blurFrom = 0,
  threshold = 0.2,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>(threshold);
  const show = prefersReducedMotion || inView;

  return (
    <div
      ref={ref}
      className={className}
      style={
        prefersReducedMotion
          ? undefined
          : {
              opacity: show ? 1 : 0,
              transform: show
                ? "translateY(0px) scale(1)"
                : `translateY(${translateY}px) scale(${scaleFrom})`,
              filter: show ? "blur(0px)" : `blur(${blurFrom}px)`,
              transition:
                "opacity var(--transition-smooth), transform var(--transition-smooth), filter var(--transition-smooth)",
              transitionDelay: `${delayMs}ms`,
              willChange: "opacity, transform, filter",
            }
      }
    >
      {children}
    </div>
  );
}

function AnimatedHeroHeadline({ text }: { text: string }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    if (prefersReducedMotion) {
      setReady(true);
      return;
    }

    const rafId = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <h1
      className="max-w-[18ch] font-extrabold tracking-tight text-foreground"
      style={{
        fontSize: "clamp(2.45rem, 6vw, 5.1rem)",
        lineHeight: 1.03,
        letterSpacing: "-0.04em",
      }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block pr-[0.24em]"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: ready ? 1 : 0,
                  transform: ready ? "translateY(0px)" : "translateY(16px)",
                  transition:
                    "opacity var(--transition-smooth), transform var(--transition-smooth)",
                  transitionDelay: `${index * 70}ms`,
                }
          }
        >
          {word}
        </span>
      ))}
    </h1>
  );
}

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <Reveal>
      <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        <span className="inline-block h-px w-6 bg-gradient-to-r from-primary to-transparent" />
        {eyebrow}
      </div>
      <h2
        className="max-w-[22ch] text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
        style={{ lineHeight: 1.04, letterSpacing: "-0.03em" }}
      >
        {title}
      </h2>
    </Reveal>
  );
}

function HeroPipelineVisual() {
  return (
    <div className="gradient-border mx-auto w-full max-w-[600px] rounded-[0.875rem]">
      <div className="relative aspect-[6/5] rounded-[0.875rem] border border-border/70 bg-card p-6 shadow-card md:p-7">
        <div className="mb-5 flex items-center justify-between border-b border-border/70 pb-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Revenue System Dashboard
          </div>
          <div className="font-mono text-[11px] text-primary">Live</div>
        </div>

        <div className="grid h-[calc(100%-3.2rem)] grid-cols-4 gap-3 text-left">
          {[
            "New Lead",
            "Working Lead",
            "Trial Booked",
            "Converted",
          ].map((stage, index) => (
            <div
              key={stage}
              className="rounded-md border border-border/70 bg-background/80 p-2.5"
            >
              <div className="mb-2 border-b border-border/60 pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {stage}
              </div>
              <div className="space-y-2">
                {[1, 2, 3].slice(0, 3 - (index > 1 ? 1 : 0)).map((item) => (
                  <div
                    key={`${stage}-${item}`}
                    className="rounded-sm border border-border/60 bg-card px-2 py-1.5"
                  >
                    <div className="font-mono text-[10px] text-primary">
                      {`NPI-${index + 1}${item}4`}
                    </div>
                    <div className="mt-1 text-[10px] text-muted-foreground">
                      Source tracked
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ClientLockupCard() {
  return (
    <div className="gradient-border rounded-[0.875rem]">
      <div className="rounded-[0.875rem] border border-border/70 bg-card p-8 shadow-card">
        <div className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Partner Facility
        </div>
        <div className="rounded-[0.875rem] border border-border/70 bg-background/80 p-8 text-left">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            NPI / NAC
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
            Newtown Performance Institute
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Performance division of Newtown Athletic Club with adult and youth
            programming across MMA, strength, and sport-specific development.
          </p>
        </div>
      </div>
    </div>
  );
}

function PipelineBoardMockup() {
  const columns = [
    { title: "New Lead", cards: ["Meta - Adult MMA", "Google - Youth Speed"] },
    {
      title: "Working Lead",
      cards: ["Consult Booked", "Follow-up Sequence Active"],
    },
    { title: "Trial Booked", cards: ["Friday 6:30 PM", "Saturday 10:00 AM"] },
    { title: "Converted", cards: ["Membership Started", "Onboarding Sent"] },
  ];

  return (
    <div className="gradient-border rounded-[0.875rem]">
      <div className="rounded-[0.875rem] border border-border/70 bg-card p-5 shadow-card md:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            GHL Pipeline Board
          </div>
          <div className="font-mono text-[11px] text-primary">Synced</div>
        </div>
        <div className="min-w-full max-w-none">
          <div className="grid w-full [grid-template-columns:repeat(4,minmax(160px,1fr))] gap-3">
          {columns.map((column) => (
            <div
              key={column.title}
              className="min-w-[160px] shrink-0 rounded-[0.875rem] border border-border/70 bg-background/75 p-3"
            >
              <div className="mb-3 whitespace-normal break-normal font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {column.title}
              </div>
              <div className="space-y-2">
                {column.cards.map((card) => (
                  <div
                    key={card}
                    className="min-w-[140px] rounded-[0.875rem] border border-[#e5e7eb] bg-white p-3 text-[11px] text-slate-700 whitespace-normal break-normal shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:cursor-pointer hover:scale-[1.02] hover:-translate-y-1 hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.12)]"
                  >
                    <span className="whitespace-normal break-normal">{card}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultDashboard() {
  const stats = [
    { label: "Total Contacts", value: "486" },
    { label: "Meta Leads", value: "214" },
    { label: "Google Leads", value: "151" },
    { label: "Free Trials", value: "79" },
    { label: "Converted Members", value: "42" },
  ];

  return (
    <div className="gradient-border rounded-[0.875rem]">
      <div className="rounded-[0.875rem] border border-border/70 bg-card p-5 shadow-card md:p-6">
        <div className="mb-5 border-b border-border/70 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Performance Dashboard
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-md border border-border/70 bg-background/80 p-3"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {stat.label}
              </div>
              <div className="mt-2 font-mono text-[1.55rem] font-semibold leading-none text-primary">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnimatedStatValue({
  value,
  shouldAnimate,
}: {
  value: ScopeStat["value"];
  shouldAnimate: boolean;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(
    typeof value === "number" ? "0" : "",
  );

  useEffect(() => {
    if (!shouldAnimate) {
      return;
    }

    if (typeof value === "number") {
      if (prefersReducedMotion) {
        setDisplayValue(String(value));
        return;
      }

      const durationMs = 900;
      const startTime = performance.now();

      let rafId = 0;
      const tick = (time: number) => {
        const progress = Math.min((time - startTime) / durationMs, 1);
        const current = Math.round(progress * value);
        setDisplayValue(String(current));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    let index = 0;
    setDisplayValue("");
    const intervalId = window.setInterval(() => {
      index += 1;
      setDisplayValue(value.slice(0, index));
      if (index >= value.length) {
        window.clearInterval(intervalId);
      }
    }, 85);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, shouldAnimate, value]);

  return <>{displayValue}</>;
}

function ScopeAtGlance() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>(0.3, "0px 0px -10% 0px");
  const show = prefersReducedMotion || inView;

  return (
    <section className="w-full py-20 md:py-24">
      <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
        <SectionHeader eyebrow="ENGAGEMENT SCOPE" title="The Scope — At a Glance" />
        <div
          ref={ref}
          className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5"
        >
          {scopeStats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-[0.875rem] border border-border/70 bg-card p-5 shadow-card"
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: show ? 1 : 0,
                      transform: show ? "translateY(0px)" : "translateY(14px)",
                      transition:
                        "opacity var(--transition-smooth), transform var(--transition-smooth)",
                      transitionDelay: `${index * 80}ms`,
                    }
              }
            >
              <div
                className="heat-text font-mono text-2xl font-semibold tracking-tight md:text-[30px]"
                style={{ fontVariantNumeric: "tabular-nums", lineHeight: 1 }}
              >
                <AnimatedStatValue value={stat.value} shouldAnimate={show} />
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuiltList() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLUListElement>(0.25);
  const show = prefersReducedMotion || inView;

  return (
    <ul ref={ref} className="mt-6 space-y-2.5 border-t border-border/50 pt-5">
      {builtItems.map((item, index) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-[13px] text-foreground/85"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: show ? 1 : 0,
                  transform: show ? "translateY(0px)" : "translateY(10px)",
                  transition:
                    "opacity var(--transition-fast), transform var(--transition-smooth)",
                  transitionDelay: `${index * 80}ms`,
                }
          }
        >
          <ArrowRight
            className="mt-1 h-3.5 w-3.5 shrink-0 text-primary"
            strokeWidth={2.25}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FinalCtaSection() {
  return (
    <section id="contact" className="relative isolate w-full overflow-hidden py-20 md:py-28">
      <div
        className="absolute inset-0 -z-20"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 88%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 88%, transparent 100%)",
        }}
      >
        <CtaAmbientWave />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-6 -z-10 h-[420px] w-[420px] animate-orb-float rounded-full opacity-65"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--primary) / 0.36), transparent 70%)",
          filter: "blur(64px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-24 -z-10 h-[460px] w-[460px] animate-orb-float rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--primary) / 0.3), transparent 72%)",
          filter: "blur(72px)",
          animationDelay: "3s",
        }}
      />

      <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="max-w-[840px]">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span className="inline-block h-px w-6 bg-gradient-to-r from-primary to-transparent" />
            NEXT MOVE
          </div>
          <Reveal blurFrom={12} translateY={14}>
            <h2
              className="max-w-[20ch] text-4xl font-semibold tracking-tight text-foreground md:text-[4rem]"
              style={{ lineHeight: 1.02, letterSpacing: "-0.035em" }}
            >
              Ready to stop guessing and start converting?
            </h2>
          </Reveal>
          <Reveal delayMs={80}>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
              We build the exact revenue architecture you just read about —
              pipelines, automation, paid acquisition, and team training.
              Done-for-you, deployed in weeks, not months.
            </p>
          </Reveal>
          <Reveal delayMs={120}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="https://voxility.ai#contact" external size="lg">
                Book a Free 20-Min Call →
              </Button>
              <a
                href="#vsl-video"
                className="relative inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-tight transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 whitespace-nowrap select-none h-14 px-10 text-lg border border-primary text-primary hover:bg-primary/10"
              >
                See How It Works ↓
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              We only take 3 new clients per month. Spots fill fast.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function NewtownCaseStudyPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden pt-28 md:pt-32">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: -15,
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
          }}
        >
          <HeroParticleField />
        </div>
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
              "radial-gradient(closest-side, hsl(var(--primary) / 0.36), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-40 -z-10 h-[600px] w-[600px] rounded-full opacity-55 animate-orb-float"
          style={{
            background:
              "radial-gradient(closest-side, hsl(var(--primary) / 0.3), transparent 72%)",
            filter: "blur(80px)",
            animationDelay: "4s",
          }}
        />

        <div className="w-full" style={{ background: "#0a0a0b" }}>
          <div className="container mx-auto max-w-[1320px] px-5 py-10 text-center md:px-8 md:py-14">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
              Watch Before You Read
            </p>
            <div className="mx-auto w-full max-w-[860px]">
              <div className="relative" style={{ paddingBottom: "56.25%" }}>
                {/* TODO: insert VSL video URL here */}
                <iframe
                  id="vsl-video"
                  src=""
                  title="VSL Video"
                  className="absolute inset-0 h-full w-full rounded-[0.875rem]"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[0.875rem] bg-black/60">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-glow">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="white"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              3-minute breakdown of exactly how we did it.
            </p>
          </div>
        </div>

        <div className="letterbox-divider" aria-hidden="true" />

        <div className="container relative mx-auto max-w-[1320px] px-5 pb-20 pt-10 md:px-8 md:pb-24 md:pt-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                <span className="inline-block h-px w-6 bg-gradient-to-r from-primary to-transparent" />
                CASE STUDY / SPORTS PERFORMANCE
              </div>
              <AnimatedHeroHeadline text="We turned a leaking funnel into a membership machine. Here's every system we built." />
              <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-muted-foreground md:text-[21px]">
                NPI had leads. They didn&apos;t have a system. Voxility fixed
                the architecture — pipelines, paid ads, follow-up, booking —
                and deployed it in 4 weeks.
              </p>
              <div className="mt-8">
                <ConicButton href="https://voxility.ai#contact" external>
                  See If We Can Do This For You →
                </ConicButton>
                <p className="mt-3 text-sm text-muted-foreground">
                  Free 20-min strategy call. No pitch decks.
                </p>
              </div>
            </div>
            <Reveal className="lg:col-span-5" delayMs={220} threshold={0.1}>
              <HeroPipelineVisual />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <SectionHeader eyebrow="CLIENT CONTEXT" title="The Client" />
            </div>
            <Reveal className="space-y-5 text-[15px] leading-relaxed text-muted-foreground lg:col-span-4">
              <p>
                Newtown Performance Institute is the performance division of
                Newtown Athletic Club, one of the most established athletic
                facilities in the region.
              </p>
              <p>
                Their programming spans youth and adult development, high-level
                MMA, and sport-specific coaching. Operationally, this was not a
                startup problem — it was a scale problem.
              </p>
            </Reveal>
            <Reveal className="lg:col-span-4" delayMs={90}>
              <ClientLockupCard />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <SectionHeader eyebrow="REVENUE FRICTION" title="The Problem" />
            </div>
            <Reveal className="space-y-5 text-[15px] leading-relaxed text-muted-foreground lg:col-span-7">
              <p>
                Leads were entering from multiple channels, but systems were
                disconnected. Attribution was unclear, follow-up depended on
                manual effort, and next actions varied by staff member.
              </p>
              <p>
                The business had demand. What it lacked was a coordinated
                architecture to move prospects from inquiry to trial to membership
                without operational drag.
              </p>
              <div className="rounded-[0.875rem] border border-border/70 bg-card p-5 shadow-card">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  Core Gaps Identified
                </div>
                <ul className="mt-3 space-y-2 text-[13px] text-foreground/85">
                  <li>• No unified lifecycle view across business lines.</li>
                  <li>• Inconsistent follow-up timing and ownership.</li>
                  <li>• Paid traffic running without closed-loop reporting.</li>
                </ul>
              </div>
              <div className="grid grid-cols-1 overflow-hidden rounded-[0.875rem] border border-border/70 shadow-card sm:grid-cols-2">
                <div className="bg-card p-5">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Before Voxility
                  </div>
                  <ul className="space-y-2 text-[13px] text-foreground/80">
                    <li>• Leads falling through the cracks</li>
                    <li>• Staff chasing contacts manually</li>
                    <li>• Paid ads running blind</li>
                    <li>• No idea what&apos;s working</li>
                  </ul>
                </div>
                <div className="bg-card/60 p-5 sm:border-l sm:border-border/70">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                    After Voxility
                  </div>
                  <ul className="space-y-2 text-[13px] text-foreground/80">
                    <li>• Every lead tracked by source and stage</li>
                    <li>• Automated follow-up from inquiry to trial</li>
                    <li>• Attribution tied to bookings and revenue</li>
                    <li>• Full team visibility in one dashboard</li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <ScopeAtGlance />

      <div className="letterbox-divider" aria-hidden="true" />

      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <SectionHeader eyebrow="SYSTEM BUILDOUT" title="What We Built" />
            </div>
            <div className="space-y-6 lg:col-span-8">
              <Reveal className="rounded-[0.875rem] border border-border/70 bg-card p-6 shadow-card">
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  We restructured the entire journey across paid acquisition,
                  lead qualification, booking, and conversion. Buildout started
                  with architecture and automation, then moved into team enablement
                  and ongoing optimization.
                </p>
                <BuiltList />
              </Reveal>
              <div className="grid gap-6">
                <Reveal>
                  <PipelineBoardMockup />
                </Reveal>
                <Reveal delayMs={80}>
                  <div className="rounded-[0.875rem] border border-border/70 bg-card p-5 shadow-card md:p-6">
                    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      Delivery Cadence
                    </div>
                    <ol className="space-y-3 text-[13px] text-foreground/90">
                      <li>
                        <span className="font-mono text-primary">Week 1:</span>{" "}
                        Audit, offer alignment, funnel architecture.
                      </li>
                      <li>
                        <span className="font-mono text-primary">Week 2:</span>{" "}
                        Pipeline implementation and stage automation.
                      </li>
                      <li>
                        <span className="font-mono text-primary">Week 3:</span>{" "}
                        Meta/Google campaign launch and tracking QA.
                      </li>
                      <li>
                        <span className="font-mono text-primary">Week 4:</span>{" "}
                        Team training, SOP handoff, and optimization loop.
                      </li>
                    </ol>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <SectionHeader eyebrow="OUTCOME" title="The Result" />
            </div>
            <div className="space-y-6 lg:col-span-7">
              <Reveal className="space-y-5 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  The engagement expanded from one pipeline into a full revenue
                  architecture used across multiple units inside the broader
                  Newtown operation.
                </p>
                <p>
                  Lead handling is now stage-based and measurable, follow-up runs
                  automatically, and the team can focus on delivery instead of
                  manual lead chasing.
                </p>
                <p>
                  With daily demand from Meta and Google flowing into one
                  structured system, trial bookings and membership conversations
                  now move with far less friction.
                </p>
              </Reveal>
              <Reveal delayMs={90}>
                <ResultDashboard />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full pb-14 md:pb-18">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <Reveal>
            <div className="rounded-[0.875rem] border border-border/70 bg-card p-6 shadow-card md:p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Your Funnel
              </div>
              <h3
                className="mt-3 text-2xl font-semibold tracking-tight text-foreground"
                style={{ letterSpacing: "-0.02em" }}
              >
                Your funnel has the same gaps NPI had.
              </h3>
              <p className="mt-3 max-w-[66ch] text-[15px] leading-relaxed text-muted-foreground">
                Most gyms, studios, and performance facilities we talk to have
                one thing in common: leads are coming in, but conversion is
                inconsistent. The problem is never the offer. It&apos;s always
                the system. We&apos;ll audit your current setup in 20 minutes
                and tell you exactly what to fix.
              </p>
              <div className="mt-5">
                <Button href="https://voxility.ai#contact" external>
                  Book a Free Funnel Audit →
                </Button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                20 minutes. No sales deck. Just a clear diagnosis.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
          <Reveal scaleFrom={0.97} translateY={10}>
            <div className="gradient-border rounded-[0.875rem] shadow-[0_8px_40px_rgba(0,0,0,0.18)]">
              <figure className="rounded-[0.875rem] bg-card p-8 shadow-card md:p-12">
                <div className="flex items-start gap-5">
                  <div
                    className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border/70 bg-background/70 font-mono text-xs uppercase tracking-[0.14em] text-primary"
                    aria-hidden="true"
                  >
                    NPI
                  </div>
                  <div>
                    <blockquote className="max-w-[42ch] text-xl leading-relaxed text-foreground/90 md:text-2xl">
                      &ldquo;Voxility gave us one system our staff can trust. We
                      now know exactly where each lead is, what happens next, and
                      who owns the next action.&rdquo;
                    </blockquote>
                    <figcaption className="mt-7 border-t border-border/50 pt-5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground italic">
                      Leadership Team, Newtown Performance Institute
                    </figcaption>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: `<!-- ${quoteDevNote} -->` }}
                />
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="letterbox-divider" aria-hidden="true" />

      <FinalCtaSection />
    </main>
  );
}
