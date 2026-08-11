import { Badge } from "@/components/ui/badge";
import { SlideUp, FadeIn } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={cn("mb-12 flex flex-col gap-5 md:mb-16", alignment, className)}>
      {eyebrow && (
        <FadeIn>
          <Badge variant="glow">
            <span aria-hidden className="bg-brand animate-blink size-1.5 rounded-full" />
            {eyebrow}
          </Badge>
        </FadeIn>
      )}
      <SlideUp delay={0.05} blur>
        <h2 className="font-display text-foreground max-w-3xl text-3xl font-bold tracking-tight uppercase sm:text-4xl md:text-5xl lg:text-6xl">
          {title}
        </h2>
      </SlideUp>
      {description && (
        <FadeIn delay={0.15}>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed md:text-lg">
            {description}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
