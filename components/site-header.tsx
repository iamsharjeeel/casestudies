import Link from "next/link";
import { ConicButton } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="glass-surface fixed inset-x-0 top-0 z-50 border-b border-border/40">
      <div className="container mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-8">
        <a
          href="https://voxility.ai"
          aria-label="Voxility home"
          className="block"
        >
          <img
            src="/brand/voxility-color.svg"
            alt="Voxility"
            width={93}
            height={28}
            className="block select-none"
            style={{ height: 28, width: "auto" }}
            draggable={false}
          />
        </a>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ConicButton href="https://voxility.ai#contact" external>
            Book a Free Call
          </ConicButton>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 py-10">
      <div className="container mx-auto flex max-w-[1320px] flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <Link href="https://voxility.ai" className="inline-block">
            <img
              src="/brand/voxility-color.svg"
              alt="Voxility"
              width={93}
              height={28}
              className="block select-none opacity-80"
              style={{ height: 24, width: "auto" }}
              draggable={false}
            />
          </Link>
          <p className="mt-3 max-w-[40ch] text-sm text-muted-foreground">
            Revenue architecture for appointment-driven service businesses.
          </p>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          © {new Date().getFullYear()} Voxility
        </p>
      </div>
    </footer>
  );
}
