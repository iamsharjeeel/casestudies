import { ArrowRight } from "lucide-react";

type FeatureListProps = {
  items: string[];
};

export function FeatureList({ items }: FeatureListProps) {
  return (
    <ul className="mt-6 space-y-2.5 border-t border-border/50 pt-5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-[13px] text-foreground/85"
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
