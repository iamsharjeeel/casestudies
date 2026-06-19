import { ConicButton } from "@/components/ui/button";

type CtaSectionProps = {
  eyebrow?: string;
  headline: string;
  headlineAccent?: string;
  subtext: string;
  buttonLabel: string;
  buttonHref: string;
};

export function CtaSection({
  eyebrow,
  headline,
  headlineAccent,
  subtext,
  buttonLabel,
  buttonHref,
}: CtaSectionProps) {
  return (
    <section id="contact" className="relative w-full py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-[400px] bg-gradient-subtle opacity-60" aria-hidden="true" />
      <div className="container relative mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="mx-auto max-w-[760px] text-center">
          {eyebrow ? (
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-3 py-1.5 backdrop-blur-md">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-glow">
                {eyebrow}
              </span>
            </div>
          ) : null}
          <h2
            className="text-balance font-semibold tracking-tight text-foreground"
            style={{
              fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
            }}
          >
            {headline}
            {headlineAccent ? (
              <>
                <br />
                <span className="text-gradient">{headlineAccent}</span>
              </>
            ) : null}
          </h2>
          <p className="mx-auto mt-6 max-w-[58ch] text-balance text-lg leading-relaxed text-muted-foreground">
            {subtext}
          </p>
          <div className="mt-10 flex justify-center">
            <ConicButton href={buttonHref} size="lg" external>
              {buttonLabel}
            </ConicButton>
          </div>
        </div>
      </div>
    </section>
  );
}
