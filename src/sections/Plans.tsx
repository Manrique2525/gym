"use client";

import { Check, Sparkles } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { PLANS } from "@/data/plans";
import { scrollToHash } from "@/lib/scroll";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Plan } from "@/types";

function PlanCard({ plan }: { plan: Plan }) {
  const featured = Boolean(plan.highlighted);

  return (
    <div
      data-cursor="hover"
      className={cn(
        "relative flex h-full flex-col rounded-3xl border p-7 transition-all duration-500 hover:-translate-y-1.5",
        featured
          ? "border-brand/50 from-brand/10 bg-gradient-to-b to-transparent shadow-[0_24px_90px_-24px_rgba(var(--brand-rgb)/0.55)] lg:scale-[1.03]"
          : "border-border bg-card hover:border-white/25",
      )}
    >
      {featured && (
        <Badge
          variant="glow"
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap"
        >
          <Sparkles className="size-3" aria-hidden />
          Más popular
        </Badge>
      )}

      <h3 className="font-display text-foreground text-xl font-semibold">{plan.name}</h3>
      <p className="text-muted-foreground mt-1.5 text-sm">{plan.description}</p>

      <div className="mt-7 flex items-baseline gap-1.5">
        <span className="font-display text-foreground text-5xl font-bold tabular-nums">
          {formatPrice(plan.pricePerMonth)}
        </span>
        <span className="text-muted-foreground text-sm">/mes</span>
      </div>
      <p className="text-muted-foreground mt-1 text-xs">
        {plan.billedAs}
        {plan.savings && <span className="text-brand ml-2 font-medium">{plan.savings}</span>}
      </p>

      <Separator className="my-6" />

      <ul className="space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="text-foreground/90 flex items-start gap-2.5 text-sm">
            <span className="bg-brand/15 text-brand mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
              <Check className="size-3" aria-hidden />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-1 items-end">
        <Button
          variant={featured ? "default" : "outline"}
          className="w-full"
          onClick={() => scrollToHash("#contacto")}
        >
          {plan.cta}
        </Button>
      </div>
    </div>
  );
}

export function Plans() {
  return (
    <Section id="planes" className="bg-card/30">
      <Container>
        <SectionHeading
          eyebrow="Planes"
          title={
            <>
              Invierte en <span className="text-gradient">ti mismo</span>
            </>
          }
          description="Sin permanencias ni letra pequeña. Elige el ritmo y cancela o pausa cuando quieras con 15 días de aviso."
        />
        <Stagger className="grid gap-8 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan) => (
            <StaggerItem key={plan.name} className="h-full">
              <PlanCard plan={plan} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
