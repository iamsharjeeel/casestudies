type StatItem = {
  value: string;
  label: string;
};

type StatGridProps = {
  items: StatItem[];
};

export function StatGrid({ items }: StatGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-md border border-border/50 bg-card p-5 shadow-card"
        >
          <div
            className="heat-text text-2xl font-semibold tracking-tight md:text-[30px]"
            style={{ fontVariantNumeric: "tabular-nums", lineHeight: 1 }}
          >
            {item.value}
          </div>
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
