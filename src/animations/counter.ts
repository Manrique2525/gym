import { animate } from "animejs";

export interface CounterHandle {
  destroy: () => void;
}

/**
 * Animates a numeric value (0 → value) using anime.js with a locale-aware
 * formatting modifier. Returns a handle with `destroy`.
 */
export function createCounter(
  el: HTMLElement,
  value: number,
  options: {
    prefix?: string;
    suffix?: string;
    decimals?: number;
    duration?: number;
    delay?: number;
  } = {},
): CounterHandle {
  const { prefix = "", suffix = "", decimals = 0, duration = 1800, delay = 0 } = options;

  const format = (n: number) => `${prefix}${n.toFixed(decimals).replace(".", ",")}${suffix}`;

  const object = { n: 0 };
  el.textContent = format(0);

  const animation = animate(object, {
    n: value,
    duration,
    delay,
    ease: "outExpo",
    onUpdate: () => {
      el.textContent = format(object.n);
    },
  });

  return {
    destroy() {
      animation.revert();
    },
  };
}

export function formatValue(value: number, decimals = 0): string {
  return value.toFixed(decimals).replace(".", ",");
}
