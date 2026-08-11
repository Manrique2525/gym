"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsFinePointer } from "@/hooks/useMediaQuery";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useIsFinePointer();

  useEffect(() => {
    if (!finePointer || reduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf = 0;
    let visible = false;

    const onMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const viewTarget = target?.closest('[data-cursor="view"]');
      const interactive = Boolean(
        target?.closest(
          'a, button, [role="button"], input, select, textarea, [data-cursor="hover"]',
        ),
      );

      if (viewTarget) {
        ring.style.scale = "2.4";
        ring.style.borderColor = "rgb(200 243 29 / 0.9)";
        ring.style.background = "rgb(200 243 29 / 0.12)";
        label.style.opacity = "1";
        label.style.transform = "scale(1)";
        dot.style.scale = "0";
      } else if (interactive) {
        ring.style.scale = "1.8";
        ring.style.borderColor = "rgb(200 243 29 / 0.7)";
        ring.style.background = "rgb(200 243 29 / 0.08)";
        label.style.opacity = "0";
        label.style.transform = "scale(0.5)";
        dot.style.scale = "1";
      } else {
        ring.style.scale = "1";
        ring.style.borderColor = "rgb(255 255 255 / 0.3)";
        ring.style.background = "transparent";
        label.style.opacity = "0";
        label.style.transform = "scale(0.5)";
        dot.style.scale = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      ring.style.transform = `translate3d(${ringX - 20}px, ${ringY - 20}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [finePointer, reduced]);

  if (!finePointer) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="bg-brand pointer-events-none fixed top-0 left-0 z-[9999] hidden size-1.5 rounded-full opacity-0 motion-reduce:hidden md:block"
        style={{ transition: "opacity 0.2s ease, scale 0.2s ease" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden size-10 items-center justify-center rounded-full border opacity-0 motion-reduce:hidden md:flex"
        style={{
          borderColor: "rgb(255 255 255 / 0.3)",
          background: "transparent",
          transition:
            "scale 0.25s ease, border-color 0.25s ease, background 0.25s ease, opacity 0.2s ease",
        }}
      >
        <span
          ref={labelRef}
          className="font-display text-brand text-[10px] font-bold tracking-[0.18em] uppercase"
          style={{
            opacity: 0,
            transform: "scale(0.5)",
            transition: "opacity 0.2s ease, transform 0.25s ease",
          }}
        >
          View
        </span>
      </div>
    </>
  );
}
