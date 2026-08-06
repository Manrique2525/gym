"use client";

import { Zap } from "lucide-react";
import { cn } from "@/lib/cn";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div
      className={cn("bg-card/40 relative overflow-hidden border-y border-white/5 py-5", className)}
      aria-hidden
    >
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r to-transparent" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l to-transparent" />
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display text-muted-foreground flex items-center gap-10 text-sm font-semibold tracking-[0.25em] uppercase"
          >
            {item}
            <Zap className="text-brand/70 size-3.5" />
          </span>
        ))}
      </div>
    </div>
  );
}
