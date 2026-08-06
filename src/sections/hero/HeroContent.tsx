"use client";

import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { scrollToHash } from "@/lib/scroll";

export function HeroContent() {
  return (
    <div className="max-w-3xl">
      <div className="hero-badge mb-7 inline-flex">
        <Badge variant="glow">
          <span className="relative flex size-2" aria-hidden>
            <span className="bg-brand absolute inline-flex size-full animate-ping rounded-full opacity-75" />
            <span className="bg-brand relative inline-flex size-2 rounded-full" />
          </span>
          Est. 2016 · Club Premium
        </Badge>
      </div>

      <h1 className="font-display text-foreground text-[2.75rem] leading-[0.95] font-bold tracking-tight uppercase sm:text-6xl md:text-7xl lg:text-8xl">
        <span className="block overflow-hidden pb-1">
          <span className="hero-line block">
            Entrena. <span className="text-brand">Supera.</span>
          </span>
        </span>
        <span className="block overflow-hidden pb-2">
          <span className="hero-line text-gradient block">Transforma.</span>
        </span>
      </h1>

      <p className="hero-subtitle text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
        Fuerza, disciplina y resultados en un entorno premium. Equipamiento de élite, coaches
        certificados y una comunidad que te empuja más allá de tus límites.
      </p>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <div className="hero-cta">
          <MagneticButton>
            <Button size="lg" onClick={() => scrollToHash("#contacto")}>
              Comienza hoy
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </MagneticButton>
        </div>
        <div className="hero-cta">
          <MagneticButton>
            <Button size="lg" variant="outline" onClick={() => scrollToHash("#planes")}>
              Ver planes
            </Button>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
