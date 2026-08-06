"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

function Accordion({ ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "group border-border bg-card rounded-2xl border transition-colors duration-300 hover:border-white/20",
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "text-foreground focus-visible:ring-brand/50 flex flex-1 items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none [&[data-state=open]>span>svg]:rotate-45",
          className,
        )}
        {...props}
      >
        {children}
        <span className="border-border group-hover:border-brand/50 group-hover:bg-brand/10 [&[data-state=open]]:bg-brand/10 flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300">
          <Plus className="text-muted-foreground group-hover:text-brand size-4 transition-transform duration-300" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="text-muted-foreground data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden text-sm"
      {...props}
    >
      <div className={cn("px-5 pt-0 pb-5", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
