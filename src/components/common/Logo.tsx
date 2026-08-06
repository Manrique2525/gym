import { Dumbbell } from "lucide-react";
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
      <span className="bg-brand flex size-9 items-center justify-center rounded-xl shadow-[0_0_24px_-6px_rgba(225,29,72,0.7)] transition-transform duration-300 group-hover:scale-105">
        <Dumbbell className="size-5 text-white" aria-hidden />
      </span>
      <span className="font-display text-foreground text-lg font-bold tracking-tight">
        Iron<span className="text-brand">Vault</span>
      </span>
    </a>
  );
}
