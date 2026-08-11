"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/animations";
import { cn } from "@/lib/cn";

interface ParticleFieldProps {
  className?: string;
  max?: number;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  color: string;
  alpha: number;
}

const COLORS = ["200, 243, 29", "34, 211, 238", "255, 255, 255"];

/**
 * Subtle canvas particle field. Disabled on touch devices, hidden elements
 * and `prefers-reduced-motion`.
 */
export function ParticleField({ className, max = 34 }: ParticleFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;
    let running = true;

    const createParticle = (): Particle => {
      const size = Math.min(canvas.clientWidth, canvas.clientHeight);
      return {
        x: Math.random() * size,
        y: Math.random() * size,
        r: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.5 + 0.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.4 + 0.12,
      };
    };

    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const size = Math.min(canvas.clientWidth, canvas.clientHeight);
      const count = Math.floor((size * size) / 18000);
      particles = Array.from({ length: Math.min(max, Math.max(12, count)) }, createParticle);
    };

    const tick = () => {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.phase += 0.008 * p.speed;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
        if (p.y < -4) p.y = h + 4;
        if (p.y > h + 4) p.y = -4;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha * twinkle})`;
        ctx.shadowColor = `rgba(${p.color}, 0.7)`;
        ctx.shadowBlur = 6;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        running = visible;
        if (visible && !raf) tick();
      },
      { threshold: 0 },
    );
    observer.observe(canvas);
    tick();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [max]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
