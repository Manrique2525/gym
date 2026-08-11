"use client";

import { useRef } from "react";
import { animate } from "animejs";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { formatValue } from "@/animations/counter";

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1800,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const render = (n: number) => {
      el.textContent = `${prefix}${formatValue(n, decimals)}${suffix}`;
    };

    if (reduced) {
      render(value);
      return;
    }

    let animation: ReturnType<typeof animate> | null = null;
    const object = { n: 0 };
    render(0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animation = animate(object, {
            n: value,
            duration,
            ease: "outExpo",
            onUpdate: () => render(object.n),
          });
          observer.disconnect();
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      animation?.revert();
    };
  }, [value, prefix, suffix, decimals, duration, reduced]);

  return <span ref={ref} className={className} />;
}
