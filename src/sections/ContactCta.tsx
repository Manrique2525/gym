"use client";

import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CONTACT, HOURS } from "@/config/site";
import { LeadForm } from "./contact/LeadForm";

export function ContactCta() {
  return (
    <Section id="contacto" className="overflow-hidden">
      <div aria-hidden className="bg-glow-brand pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_0%,black,transparent)] opacity-60"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Empieza hoy"
              title={
                <>
                  Tu primera clase <span className="text-gradient">es gratis</span>
                </>
              }
              description="Cuéntanos tu objetivo y te montamos una sesión de prueba con uno de nuestros coaches. Sin compromiso, sin letra pequeña."
            />

            <div className="mt-8 space-y-4">
              <div className="glass flex items-center gap-4 rounded-2xl p-4">
                <span className="bg-brand/15 text-brand flex size-11 shrink-0 items-center justify-center rounded-xl">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-foreground text-sm font-semibold">Estamos aquí</p>
                  <p className="text-muted-foreground text-sm">
                    {CONTACT.address.street}, {CONTACT.address.postalCode} {CONTACT.address.city}
                  </p>
                </div>
              </div>

              <div className="glass flex items-center gap-4 rounded-2xl p-4">
                <span className="bg-brand/15 text-brand flex size-11 shrink-0 items-center justify-center rounded-xl">
                  <Phone className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-foreground text-sm font-semibold">Llámanos</p>
                  <a
                    href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                    className="text-muted-foreground hover:text-brand text-sm transition-colors"
                  >
                    {CONTACT.phone}
                  </a>
                </div>
              </div>

              <div className="glass flex items-center gap-4 rounded-2xl p-4">
                <span className="bg-brand/15 text-brand flex size-11 shrink-0 items-center justify-center rounded-xl">
                  <Mail className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-foreground text-sm font-semibold">Escríbenos</p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-muted-foreground hover:text-brand text-sm transition-colors"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <p className="text-foreground flex items-center gap-2 text-sm font-semibold">
                  <Clock3 className="text-brand size-4" aria-hidden />
                  Horario
                </p>
                <ul className="mt-3 space-y-1.5">
                  {HOURS.map((entry) => (
                    <li
                      key={entry.days}
                      className="text-muted-foreground flex items-center justify-between text-xs"
                    >
                      <span>{entry.days}</span>
                      <span className="text-foreground/80">{entry.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <LeadForm />
        </div>
      </Container>
    </Section>
  );
}
