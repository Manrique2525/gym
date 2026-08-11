"use client";

import Image from "next/image";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SocialIcon } from "@/components/common/SocialIcon";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { TRAINERS } from "@/data/trainers";
import type { Trainer } from "@/types";

function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <article
      data-cursor="hover"
      className="group border-border bg-card hover:border-brand/40 relative overflow-hidden rounded-2xl border transition-all duration-500 hover:shadow-[0_24px_70px_-24px_rgba(var(--brand-rgb)/0.4)]"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={trainer.image}
          alt={`${trainer.name}, ${trainer.role} de IronVault`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />

        <div className="absolute top-4 left-4 flex flex-col items-start gap-1.5">
          <span className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            {trainer.specialty}
          </span>
          <span className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] text-white/70 backdrop-blur">
            {trainer.experience}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-display text-xl font-bold text-white">{trainer.name}</p>
          <p className="text-brand text-sm font-medium">{trainer.role}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/70 italic">“{trainer.quote}”</p>
          <div className="mt-3 flex gap-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            {trainer.socials.map((social) => (
              <SocialIcon
                key={social.label}
                label={social.label}
                href={social.href}
                className="size-9 border-white/20"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Trainers() {
  return (
    <Section id="entrenadores">
      <Container>
        <SectionHeading
          eyebrow="Equipo"
          title={
            <>
              Conoce a tus <span className="text-gradient">coaches</span>
            </>
          }
          description="Profesionales certificados que diseñan cada sesión para exprimir tu potencial sin dejarte en el camino."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer) => (
            <StaggerItem key={trainer.name} className="h-full">
              <TrainerCard trainer={trainer} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
