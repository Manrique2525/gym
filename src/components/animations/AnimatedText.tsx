"use client";

import { useRef } from "react";
import { splitToWords, revealWords } from "@/animations/text";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

const TAGS = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  p: "p",
  span: "span",
} as const;

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: keyof typeof TAGS;
  stagger?: number;
  delay?: number;
  once?: boolean;
}

export function AnimatedText({
  text,
  className,
  as = "span",
  stagger = 0.045,
  delay = 0,
  once = true,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const Tag = TAGS[as] as React.ElementType;

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) return;

    let handle: { destroy: () => void } | null = null;
    splitToWords(el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          handle = revealWords(el, { stagger, delay });
          if (once) observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      handle?.destroy();
    };
  }, [reduced, stagger, delay, once, text]);

  return (
    <Tag ref={ref} className={cn(className)}>
      {text}
    </Tag>
  );
}
