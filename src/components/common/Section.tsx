import { cn } from "@/lib/cn";

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("relative scroll-mt-20 py-20 md:py-28", className)}>
      {children}
    </section>
  );
}
