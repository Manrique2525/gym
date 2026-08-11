"use client";

import { cn } from "@/lib/cn";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden border-y border-white/5 bg-black/40 py-5 md:py-6",
        className,
      )}
    >
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r to-transparent" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l to-transparent" />
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap will-change-transform">
        {doubled.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="font-display text-foreground/85 text-xl font-bold tracking-tight uppercase md:text-2xl">
              {item}
            </span>
            <span className="text-brand font-mono text-[11px] tabular-nums">
              {String((index % items.length) + 1).padStart(2, "0")}
            </span>
            <span className="bg-brand/70 size-1.5 rounded-full" />
          </span>
        ))}
      </div>
    </div>
  );
}
