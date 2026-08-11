"use client";

import Image from "next/image";
import { ArrowRight, Clock3, Users } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { CLASSES } from "@/data/classes";
import { scrollToHash } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import type { ClassItem, Intensity } from "@/types";

const INTENSITY_STYLES: Record<Intensity, string> = {
  Alta: "bg-brand/15 text-brand",
  Media: "bg-amber-400/10 text-amber-300",
  Baja: "bg-emerald-400/10 text-emerald-300",
};

function ClassCard({ item }: { item: ClassItem }) {
  return (
    <article
      data-cursor="hover"
      className="group border-border hover:border-brand/40 relative overflow-hidden rounded-2xl border transition-all duration-500 hover:shadow-[0_24px_70px_-24px_rgba(var(--brand-rgb)/0.4)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={item.image}
          alt={`Clase de ${item.title} en IronVault`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
        <span
          className={cn(
            "absolute top-4 left-4 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur",
            INTENSITY_STYLES[item.intensity],
          )}
        >
          {item.intensity}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/75">
            {item.description}
          </p>
          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/60">
            <span className="flex items-center gap-1.5">
              <Clock3 className="size-3.5" aria-hidden />
              {item.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="size-3.5" aria-hidden />
              {item.capacity} plazas
            </span>
            <span className="w-full">{item.schedule}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToHash("#contacto")}
        className="text-muted-foreground hover:text-brand focus-visible:ring-brand/50 flex w-full items-center justify-between px-5 py-4 text-sm font-medium transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none"
      >
        Reservar plaza
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      </button>
    </article>
  );
}

export function Classes() {
  return (
    <Section id="entrenamiento" className="bg-card/30">
      <Container>
        <SectionHeading
          eyebrow="Clases"
          title={
            <>
              Entrenamientos para <span className="text-gradient">todos los niveles</span>
            </>
          }
          description="Ocho disciplinas con horarios pensados para encajar en tu vida. Plazas limitadas para garantizar técnica y atención."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLASSES.map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <ClassCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
