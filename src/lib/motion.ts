import type { Variants } from "framer-motion";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SMOOTH: [number, number, number, number] = [0.65, 0, 0.35, 1];
export const DURATION = 0.7;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION, ease: EASE_OUT },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DURATION, delay: i * 0.08, ease: EASE_OUT },
  }),
};

export const fadeBlur: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: DURATION, delay: i * 0.08, ease: EASE_OUT },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION, delay: i * 0.08, ease: EASE_OUT },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const wordReveal: Variants = {
  hidden: { y: "110%", rotate: 2 },
  visible: (i: number = 0) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 0.7, delay: i * 0.055, ease: EASE_OUT },
  }),
};

export const viewportOnce = { once: true, margin: "-80px" } as const;
