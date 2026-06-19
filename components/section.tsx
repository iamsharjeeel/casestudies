type SectionEyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionEyebrow({ children, className = "" }: SectionEyebrowProps) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground ${className}`}
    >
      <span className="inline-block h-px w-6 bg-gradient-to-r from-primary to-transparent" />
      {children}
    </div>
  );
}

type ContentSectionProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function ContentSection({
  title,
  children,
  className = "",
}: ContentSectionProps) {
  return (
    <section className={`w-full py-20 md:py-28 ${className}`}>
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
              {title}
            </h2>
          </div>
          <div className="space-y-6 text-[15px] leading-relaxed text-muted-foreground lg:col-span-7">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
