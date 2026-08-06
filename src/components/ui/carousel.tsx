"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface CarouselProps {
  slides: React.ReactNode[];
  className?: string;
  showControls?: boolean;
  showDots?: boolean;
  autoplay?: boolean;
  autoplayInterval?: number;
  label?: string;
}

export function Carousel({
  slides,
  className,
  showControls = true,
  showDots = true,
  autoplay = false,
  autoplayInterval = 5000,
  label = "Carrusel de contenidos",
}: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !autoplay) return;
    const id = setInterval(() => {
      if (emblaApi.canScrollNext()) emblaApi.scrollNext();
    }, autoplayInterval);
    return () => clearInterval(id);
  }, [emblaApi, autoplay, autoplayInterval]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className={cn("relative", className)}>
      <div
        ref={emblaRef}
        className="overflow-hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
      >
        <div className="flex">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="min-w-0 flex-[0_0_100%] px-3 sm:flex-[0_0_85%] lg:flex-[0_0_60%]"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${slides.length}`}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {showControls && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={scrollPrev}
            aria-label="Diapositiva anterior"
            className="border-border text-foreground hover:border-brand/60 hover:bg-brand/10 hover:text-brand focus-visible:ring-brand/50 flex size-11 items-center justify-center rounded-full border transition-all duration-300 focus-visible:ring-2 focus-visible:outline-none"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Diapositiva siguiente"
            className="border-border text-foreground hover:border-brand/60 hover:bg-brand/10 hover:text-brand focus-visible:ring-brand/50 flex size-11 items-center justify-center rounded-full border transition-all duration-300 focus-visible:ring-2 focus-visible:outline-none"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      )}

      {showDots && (
        <div
          className="mt-6 flex justify-center gap-2"
          role="tablist"
          aria-label="Seleccionar diapositiva"
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              role="tab"
              aria-selected={index === selectedIndex}
              aria-label={`Ir a la diapositiva ${index + 1}`}
              className={cn(
                "focus-visible:ring-brand/50 h-1.5 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:outline-none",
                index === selectedIndex ? "bg-brand w-6" : "w-1.5 bg-white/20 hover:bg-white/40",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
