import { animate, createTimeline, stagger, utils, onScroll } from "animejs";

export const EASE_OUT = "outExpo";
export const EASE_FAST = "outCubic";
export const EASE_SMOOTH = "inOutQuart";
export const EASE_SPRING = "outElastic(1, 0.6)";

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function isFinePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
}

export { animate, createTimeline, stagger, utils, onScroll };
export type { JSAnimation, Timeline, Scope } from "animejs";
