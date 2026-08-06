"use client";

import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/data/faqs";

export function Faq() {
  return (
    <Section id="faq">
      <Container size="narrow">
        <SectionHeading
          eyebrow="FAQ"
          title="Resolvemos tus dudas"
          description="Todo lo que necesitas saber antes de unirte a IronVault. ¿Algo más? Escríbenos desde el formulario."
        />
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
