import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

interface StarsProps {
  rating: number;
  className?: string;
}

export function Stars({ rating, className }: StarsProps) {
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`Valoración ${rating} de 5`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            "size-4",
            index < Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/40",
          )}
        />
      ))}
    </div>
  );
}
