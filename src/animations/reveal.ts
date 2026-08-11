import { animate } from "animejs";
import { prefersReducedMotion } from "./index";

export type RevealDirection = "up" | "down" | "left" | "right" | "none" | "scale";

export interface RevealElementOptions {
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  blur?: boolean;
}

const EMPTY: Record<string, number | string> = {};

function hiddenState(direction: RevealDirection, distance: number, blur: boolean) {
  const state: Record<string, number | string> = { opacity: 0 };
  if (direction === "up") state.translateY = distance;
  if (direction === "down") state.translateY = -distance;
  if (direction === "left") state.translateX = -distance;
  if (direction === "right") state.translateX = distance;
  if (direction === "scale") state.scale = 0.94;
  if (blur) state.filter = "blur(10px)";
  return state;
}

function visibleState(blur: boolean) {
  return {
    opacity: 1,
    translateX: 0,
    translateY: 0,
    scale: 1,
    filter: blur ? "blur(0px)" : EMPTY,
  };
}

export interface RevealHandle {
  destroy: () => void;
}

/**
 * Observes `[data-reveal]` elements inside `root` and plays an anime.js
 * entrance when each one enters the viewport.
 */
export function createScrollReveal(root: HTMLElement): RevealHandle {
  const elements = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (elements.length === 0 || prefersReducedMotion()) {
    return { destroy: () => {} };
  }

  const animations: ReturnType<typeof animate>[] = [];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement;
        if (!entry.isIntersecting) return;

        const direction = (el.dataset.reveal as RevealDirection) ?? "up";
        const delay = Number(el.dataset.revealDelay ?? 0);
        const duration = Number(el.dataset.revealDuration ?? 850);
        const blur = el.dataset.revealBlur === "true";

        const animation = animate(el, {
          ...hiddenState(direction, 30, blur),
          ...visibleState(blur),
          duration,
          delay,
          ease: "outExpo",
        });
        animations.push(animation);
        observer.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );

  elements.forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });

  return {
    destroy() {
      observer.disconnect();
      animations.forEach((animation) => animation.revert());
    },
  };
}

/**
 * Plays a one-shot reveal for a single element (used by <Reveal />).
 */
export function revealElement(el: HTMLElement, options: RevealElementOptions = {}) {
  const { direction = "up", distance = 30, duration = 900, delay = 0, blur = false } = options;

  if (prefersReducedMotion()) return { destroy: () => {} };

  const animation = animate(el, {
    ...hiddenState(direction, distance, blur),
    ...visibleState(blur),
    duration,
    delay,
    ease: "outExpo",
  });

  return {
    destroy() {
      animation.revert();
    },
  };
}
