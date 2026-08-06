"use client";

import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Stars } from "@/components/common/Stars";
import { Carousel } from "@/components/ui/carousel";
import { TESTIMONIALS } from "@/data/testimonials";
import type { Testimonial } from "@/types";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="border-border bg-card flex h-full flex-col rounded-3xl border p-7 md:p-9">
      <Stars rating={testimonial.rating} />
      <blockquote className="text-foreground/90 mt-6 flex-1 text-base leading-relaxed md:text-lg">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-white/5 pt-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="from-brand to-brand-2 font-display flex size-11 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white"
          >
            {testimonial.initials}
          </span>
          <div>
            <p className="text-foreground text-sm font-semibold">{testimonial.name}</p>
            <p className="text-muted-foreground text-xs">{testimonial.role}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-display text-brand text-sm font-bold">{testimonial.resultValue}</p>
          <p className="text-muted-foreground text-[11px]">{testimonial.resultLabel}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const slides = TESTIMONIALS.map((testimonial) => (
    <TestimonialCard key={testimonial.name} testimonial={testimonial} />
  ));

  return (
    <Section id="testimonios" className="bg-card/30 overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Testimonios"
          title={
            <>
              Historias que <span className="text-gradient">inspiran</span>
            </>
          }
          description="Resultados reales de personas reales. La mejor prueba de que el método funciona."
        />
        <Carousel slides={slides} autoplay label="Testimonios de miembros" />
      </Container>
    </Section>
  );
}
