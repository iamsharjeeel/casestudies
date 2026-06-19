type PullQuoteProps = {
  quote: string;
  attribution: string;
  note?: string;
};

export function PullQuote({ quote, attribution, note }: PullQuoteProps) {
  return (
    <section className="w-full py-20 md:py-28">
      <div className="container mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="gradient-border rounded-lg shadow-glow-soft">
          <figure className="rounded-lg bg-card p-8 shadow-card md:p-12">
            <blockquote className="text-balance text-xl leading-relaxed text-foreground/90 md:text-2xl">
              &ldquo;{quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-t border-border/50 pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <div className="text-foreground/80">{attribution}</div>
              {note ? (
                <div className="mt-2 normal-case tracking-normal text-muted-foreground/80">
                  {note}
                </div>
              ) : null}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
