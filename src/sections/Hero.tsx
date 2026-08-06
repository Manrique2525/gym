"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/common/Container";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { HERO_STATS } from "@/data/stats";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroContent } from "./hero/HeroContent";
import { HeroStats } from "./hero/HeroStats";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (reduced || !section) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(
          ".hero-media",
          { scale: 1.08, opacity: 0.4 },
          { scale: 1, opacity: 1, duration: 2.4, ease: "power2.out" },
          0,
        )
        .fromTo(
          ".hero-badge",
          { opacity: 0, y: 16, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7 },
          0.35,
        )
        .fromTo(
          ".hero-line",
          { yPercent: 118 },
          { yPercent: 0, duration: 0.95, stagger: 0.14 },
          0.55,
        )
        .fromTo(
          ".hero-subtitle",
          { opacity: 0, y: 18, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8 },
          1.05,
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 },
          1.25,
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          1.55,
        );

      gsap.to(".hero-media", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-content", {
        yPercent: -8,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => context.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="bg-background relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <HeroBackground />
      <div className="relative z-10 flex flex-1 flex-col justify-end pt-36 pb-24 md:pb-28">
        <Container className="hero-content">
          <HeroContent />
          <HeroStats stats={HERO_STATS} />
        </Container>
      </div>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="animate-scroll-line bg-brand absolute inset-x-0 top-0 h-4" />
        </span>
      </div>
    </section>
  );
}
