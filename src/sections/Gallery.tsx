"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { animate } from "animejs";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GALLERY } from "@/data/gallery";
import { cn } from "@/lib/cn";

const ASPECTS = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/4]"];

function KeyedFade({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const animation = animate(el, {
      opacity: [0, 1],
      scale: [0.98, 1],
      duration: 350,
      ease: "outExpo",
    });
    return () => {
      animation.revert();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const previous = () =>
    setActive((current) =>
      current === null ? null : (current - 1 + GALLERY.length) % GALLERY.length,
    );
  const next = () =>
    setActive((current) => (current === null ? null : (current + 1) % GALLERY.length));

  return (
    <Section id="galeria">
      <Container>
        <SectionHeading
          eyebrow="Galería"
          title={
            <>
              El club por dentro, <span className="text-gradient">sin filtros</span>
            </>
          }
          description="Instalaciones, equipamiento y energía. Haz clic en cualquier imagen para verla en grande."
        />

        <Stagger className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {GALLERY.map((item, index) => (
            <StaggerItem key={item.caption} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(index)}
                data-cursor="hover"
                className="group border-border focus-visible:ring-brand/50 relative block w-full overflow-hidden rounded-2xl border focus-visible:ring-2 focus-visible:outline-none"
                aria-label={`Ver ${item.caption} en grande`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className={cn(
                    "w-full object-cover transition-transform duration-700 group-hover:scale-110",
                    ASPECTS[index % ASPECTS.length],
                  )}
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="p-5 text-left">
                    <p className="font-display text-base font-semibold text-white">
                      {item.caption}
                    </p>
                    <p className="text-xs text-white/70">{item.category}</p>
                  </div>
                </div>
                <span className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden />
                </span>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>

      <Dialog open={active !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent className="max-w-4xl border-white/10 bg-black/90 p-4 sm:p-6">
          {active !== null && (
            <>
              <DialogTitle className="sr-only">{GALLERY[active].caption}</DialogTitle>
              <DialogDescription className="sr-only">{GALLERY[active].alt}</DialogDescription>
              <KeyedFade key={active}>
                <Image
                  src={GALLERY[active].src}
                  alt={GALLERY[active].alt}
                  width={1200}
                  height={900}
                  className="max-h-[75svh] w-full rounded-xl object-contain"
                  sizes="90vw"
                />
              </KeyedFade>
              <div className="flex items-center justify-between gap-4 pt-3">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {GALLERY[active].caption}
                  </p>
                  <p className="text-muted-foreground text-xs">{GALLERY[active].category}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={previous}
                    aria-label="Imagen anterior"
                    className="hover:border-brand/50 hover:text-brand flex size-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors"
                  >
                    <ChevronLeft className="size-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Imagen siguiente"
                    className="hover:border-brand/50 hover:text-brand flex size-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors"
                  >
                    <ChevronRight className="size-5" aria-hidden />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
