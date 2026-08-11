"use client";

import { useRef } from "react";
import { animate } from "animejs";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export type RevealDirection = "up" | "down" | "left" | "right" | "none" | "scale";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  blur?: boolean;
  once?: boolean;
}

function initialTransform(direction: RevealDirection, distance: number) {
  const state: Record<string, number> = {};
  if (direction === "up") state.translateY = distance;
  if (direction === "down") state.translateY = -distance;
  if (direction === "left") state.translateX = -distance;
  if (direction === "right") state.translateX = distance;
  if (direction === "scale") state.scale = 0.94;
  return state;
}

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 900,
  distance = 30,
  blur = false,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    let animation: ReturnType<typeof animate> | null = null;
    const from = initialTransform(direction, distance);
    el.style.opacity = "0";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const tween: Parameters<typeof animate>[1] = {
            translateX: [from.translateX ?? 0, 0],
            translateY: [from.translateY ?? 0, 0],
            scale: [from.scale ?? 1, 1],
            opacity: [0, 1],
            duration,
            delay,
            ease: "outExpo",
          };
          if (blur) tween.filter = ["blur(10px)", "blur(0px)"];
          animation = animate(el, tween);
          if (once) observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      animation?.revert();
    };
  }, [reduced, direction, delay, duration, distance, blur, once]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

interface PresetProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  blur?: boolean;
  once?: boolean;
}

export function FadeIn({ children, className, delay, duration, once }: PresetProps) {
  return (
    <Reveal className={className} direction="none" delay={delay} duration={duration} once={once}>
      {children}
    </Reveal>
  );
}

export function SlideUp({ children, className, delay, duration, blur, once }: PresetProps) {
  return (
    <Reveal
      className={className}
      direction="up"
      delay={delay}
      duration={duration}
      blur={blur}
      once={once}
    >
      {children}
    </Reveal>
  );
}

export function ScaleIn({ children, className, delay, duration, once }: PresetProps) {
  return (
    <Reveal className={className} direction="scale" delay={delay} duration={duration} once={once}>
      {children}
    </Reveal>
  );
}
