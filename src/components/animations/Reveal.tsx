"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  blur?: boolean;
  scale?: boolean;
  once?: boolean;
}

function getHidden(direction: RevealDirection, distance: number, blur: boolean, scale: boolean) {
  const offset: { x?: number; y?: number } = {};
  if (direction === "up") offset.y = distance;
  if (direction === "down") offset.y = -distance;
  if (direction === "left") offset.x = distance;
  if (direction === "right") offset.x = -distance;
  return {
    opacity: 0,
    ...offset,
    filter: blur ? "blur(8px)" : "blur(0px)",
    scale: scale ? 0.96 : 1,
  };
}

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.7,
  distance = 28,
  blur = false,
  scale = false,
  once = true,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={getHidden(direction, distance, blur, scale)}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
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

export function ScaleIn({ children, className, delay, duration, blur, once }: PresetProps) {
  return (
    <Reveal
      className={className}
      direction="none"
      delay={delay}
      duration={duration}
      blur={blur}
      scale
      once={once}
    >
      {children}
    </Reveal>
  );
}

export type { RevealProps };
