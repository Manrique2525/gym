"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsFinePointer } from "@/hooks/useMediaQuery";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useIsFinePointer();

  useEffect(() => {
    if (!finePointer || reduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf = 0;
    let hovering = false;

    const onMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      hovering = Boolean(target?.closest("a, button, [data-cursor='hover']"));
      ring.style.scale = hovering ? "1.55" : "1";
      ring.style.borderColor = hovering ? "rgb(225 29 72 / 0.65)" : "rgb(255 255 255 / 0.25)";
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
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [finePointer, reduced]);

  if (!finePointer) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="bg-brand pointer-events-none fixed top-0 left-0 z-[9999] hidden size-1.5 rounded-full motion-reduce:hidden md:block"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden size-10 rounded-full border motion-reduce:hidden md:block"
        style={{
          borderColor: "rgb(255 255 255 / 0.25)",
          transition: "scale 0.2s ease, border-color 0.2s ease",
        }}
      />
    </>
  );
}
