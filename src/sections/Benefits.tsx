import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/ui/card";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { BENEFITS } from "@/data/benefits";
import type { Benefit } from "@/types";

function BenefitCard({ benefit }: { benefit: Benefit }) {
  const Icon = benefit.icon;
  return (
    <Card className="group hover:border-brand/40 relative h-full overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_70px_-24px_rgba(var(--brand-rgb)/0.4)]">
      <div
        aria-hidden
        className="bg-brand/10 absolute -top-16 -right-16 size-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative">
        <div className="bg-brand/10 text-brand group-hover:bg-brand mb-5 inline-flex size-12 items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:text-white group-hover:shadow-[0_0_28px_-4px_rgba(var(--brand-rgb)/0.85)]">
          <Icon className="size-6" aria-hidden />
        </div>
        <h3 className="font-display text-foreground text-lg font-semibold">{benefit.title}</h3>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{benefit.description}</p>
      </div>
    </Card>
  );
}

export function Benefits() {
  return (
    <Section id="beneficios" className="bg-card/30">
      <Container>
        <SectionHeading
          eyebrow="Por qué IronVault"
          title={
            <>
              Más que un gimnasio. <span className="text-gradient">Un estándar.</span>
            </>
          }
          description="Cada detalle está diseñado para que entrenes mejor, más seguro y con más motivación. Esto es lo que te espera al cruzar la puerta."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <StaggerItem key={benefit.title} className="h-full">
              <BenefitCard benefit={benefit} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
