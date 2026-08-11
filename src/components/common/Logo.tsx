import { cn } from "@/lib/cn";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <a
      href="#inicio"
      className={cn(
        "group focus-visible:ring-brand/50 inline-flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:outline-none",
        className,
      )}
      aria-label="IronVault, volver al inicio"
    >
      <span className="border-brand/50 bg-brand/10 relative flex size-9 items-center justify-center overflow-hidden rounded-lg border transition-colors duration-300">
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="text-brand size-5 transition-transform duration-300 group-hover:scale-110"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="square"
        >
          <path d="M6.5 6.5v11M9.5 9v6M14.5 9v6M17.5 6.5v11" />
          <path d="M3 8.5h1.5M3 15.5h1.5M19.5 8.5H21M19.5 15.5H21" />
        </svg>
        <span
          aria-hidden
          className="from-brand/60 absolute -right-3 -bottom-3 size-6 rounded-full bg-gradient-to-tr to-transparent opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
        />
      </span>
      <span className="font-display text-foreground text-lg leading-none font-bold tracking-tight uppercase">
        Iron<span className="text-brand">Vault</span>
      </span>
    </a>
  );
}
