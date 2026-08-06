"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Parallax } from "@/components/animations/Parallax";
import { FloatingElement } from "@/components/animations/FloatingElement";
import { FadeIn, SlideUp } from "@/components/animations/Reveal";
import { images } from "@/assets/images";
import { scrollToHash } from "@/lib/scroll";

const PILLARS = [
  "Valoración inicial y plan personalizado",
  "Coaching individual de fuerza",
  "Comunidad que no te deja rendirte",
];

export function About() {
  return (
    <Section id="nosotros" className="overflow-hidden">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <FadeIn className="relative">
            <Parallax
              speed={5}
              className="relative overflow-hidden rounded-3xl border border-white/10"
            >
              <Image
                src={images.about}
                alt="Deportista entrenando en la sala de fuerza de IronVault"
                className="aspect-[4/5] w-full object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </Parallax>
            <FloatingElement
              amplitude={9}
              duration={7}
              className="absolute -right-4 bottom-10 hidden w-44 md:block lg:-right-10"
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <Image
                  src={images.about2}
                  alt="Detalle de la zona funcional del gimnasio"
                  className="aspect-[4/3] w-full object-cover"
                  sizes="180px"
                />
              </div>
            </FloatingElement>
            <FloatingElement
              amplitude={6}
              duration={8}
              className="glass absolute top-8 -left-2 hidden rounded-2xl px-5 py-4 lg:block"
            >
              <p className="font-display text-brand text-3xl font-bold">12+</p>
              <p className="text-muted-foreground text-xs">años forjando campeones</p>
            </FloatingElement>
          </FadeIn>

          <div>
            <FadeIn>
              <Badge variant="glow">Nuestra filosofía</Badge>
            </FadeIn>
            <SlideUp delay={0.05}>
              <h2 className="font-display text-foreground mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Forjamos cuerpos <span className="text-gradient">y carácter</span>
              </h2>
            </SlideUp>
            <FadeIn delay={0.15}>
              <p className="text-muted-foreground mt-5 text-base leading-relaxed">
                En IronVault no vendemos máquinas, construimos personas. Cada plan de entrenamiento
                se diseña alrededor de tu objetivo, tu cuerpo y tu vida. Nuestro equipo te acompaña
                paso a paso, con técnica, nutrición y el empujón que necesitas para seguir.
              </p>
            </FadeIn>
            <ul className="mt-8 space-y-3">
              {PILLARS.map((pillar, index) => (
                <SlideUp key={pillar} delay={0.2 + index * 0.08}>
                  <li className="text-foreground/90 flex items-start gap-3 text-sm">
                    <span className="bg-brand/15 text-brand mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
                      <Check className="size-3" aria-hidden />
                    </span>
                    {pillar}
                  </li>
                </SlideUp>
              ))}
            </ul>
            <FadeIn delay={0.4}>
              <Button size="lg" className="mt-9" onClick={() => scrollToHash("#planes")}>
                Descubre tu plan
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </FadeIn>
          </div>
        </div>
      </Container>
    </Section>
  );
}
