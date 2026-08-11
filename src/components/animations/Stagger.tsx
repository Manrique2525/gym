"use client";

import { useRef } from "react";
import { animate, stagger } from "animejs";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delay?: number;
}

export function Stagger({ children, className, staggerDelay = 70, delay = 80 }: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-stagger-item]"));
    if (items.length === 0) return;

    let animation: ReturnType<typeof animate> | null = null;
    items.forEach((item) => {
      item.style.opacity = "0";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animation = animate(items, {
            translateY: [26, 0],
            scale: [0.98, 1],
            opacity: [0, 1],
            duration: 750,
            delay: stagger(staggerDelay, { start: delay }),
            ease: "outExpo",
          });
          observer.disconnect();
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      animation?.revert();
    };
  }, [reduced, staggerDelay, delay]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-stagger-item className={cn(className)}>
      {children}
    </div>
  );
}
