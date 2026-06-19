import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const buttonBase =
  "relative inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-tight transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap select-none";

const variants = {
  primary: `${buttonBase} bg-gradient-primary text-primary-foreground shadow-primary hover:scale-[1.02] hover:shadow-glow`,
  secondary: `${buttonBase} bg-card/60 backdrop-blur-sm border border-border/60 text-foreground hover:bg-card hover:border-border`,
} as const;

const sizes = {
  default: "h-10 px-5 text-sm",
  lg: "h-14 px-10 text-lg",
} as const;

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  className = "",
  external = false,
}: ButtonProps) {
  const classes = `${variants[variant]} ${sizes[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function ConicButton({
  href,
  children,
  size = "default",
  className = "",
  external = false,
}: Omit<ButtonProps, "variant">) {
  return (
    <div className="conic-border inline-flex rounded-md">
      <Button
        href={href}
        size={size}
        className={className}
        external={external}
      >
        {children}
      </Button>
    </div>
  );
}
