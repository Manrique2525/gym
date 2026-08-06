"use client";

import { useRef } from "react";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsFinePointer } from "@/hooks/useMediaQuery";

interface MouseParallaxProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  rotate?: number;
}

export function MouseParallax({
  children,
  className,
  strength = 8,
  rotate = 1.5,
}: MouseParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useIsFinePointer();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (reduced || !finePointer || !el) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      targetX = ((event.clientX - (rect.left + rect.width / 2)) / rect.width) * strength;
      targetY = ((event.clientY - (rect.top + rect.height / 2)) / rect.height) * strength;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      const rotation = (currentX / strength) * rotate;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${rotation}deg)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reduced, finePointer, strength, rotate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
