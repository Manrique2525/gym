"use client";

import { useRef } from "react";
import { animate } from "animejs";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface FloatingElementProps {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
}

export function FloatingElement({
  children,
  className,
  amplitude = 10,
  duration = 6,
}: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const animation = animate(el, {
      translateY: [0, -amplitude, 0],
      duration: duration * 1000,
      ease: "inOutSine",
      loop: true,
    });

    return () => {
      animation.revert();
    };
  }, [reduced, amplitude, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
