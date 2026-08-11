import { animate, stagger } from "animejs";
import { prefersReducedMotion } from "./index";

export interface TextRevealHandle {
  destroy: () => void;
}

/**
 * Splits the text content of `el` into word-by-word inline-blocks so they
 * can be animated individually. Words keep natural spacing.
 */
export function splitToWords(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.textContent = "";
  el.setAttribute("aria-label", text.trim());

  const words = text.split(/\s+/).filter(Boolean);
  const inners: HTMLElement[] = [];

  words.forEach((word, index) => {
    const mask = document.createElement("span");
    mask.className = "inline-block overflow-hidden align-bottom -mb-[0.12em] pb-[0.12em]";

    const inner = document.createElement("span");
    inner.className = "wt-inner inline-block will-change-transform";
    inner.textContent = index < words.length - 1 ? `${word}\u00A0` : word;
    inner.style.opacity = "0";

    mask.appendChild(inner);
    el.appendChild(mask);
    inners.push(inner);
  });

  return inners;
}

/**
 * Animates all `.wt-inner` targets inside `root` (or a single element)
 * sliding them up into place with a stagger. Meant for headings.
 */
export function revealWords(
  root: HTMLElement,
  options: { duration?: number; stagger?: number; delay?: number; blur?: boolean } = {},
): TextRevealHandle {
  const { duration = 850, stagger: step = 0.04, delay = 0, blur = false } = options;

  if (prefersReducedMotion()) return { destroy: () => {} };

  const targets = Array.from(root.querySelectorAll<HTMLElement>(".wt-inner"));
  if (targets.length === 0) return { destroy: () => {} };

  const tween: Parameters<typeof animate>[1] = {
    translateY: ["115%", "0%"],
    rotate: [1.2, 0],
    opacity: [0, 1],
    duration,
    delay: stagger(step * 1000, { start: delay }),
    ease: "outExpo",
  };
  if (blur) tween.filter = ["blur(10px)", "blur(0px)"];

  const animation = animate(targets, tween);

  return {
    destroy() {
      animation.revert();
    },
  };
}
