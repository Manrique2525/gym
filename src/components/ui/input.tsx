import { cn } from "@/lib/cn";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "border-input bg-background/60 text-foreground placeholder:text-muted-foreground/70 focus-visible:border-brand/60 focus-visible:ring-brand/30 flex h-11 w-full rounded-xl border px-4 text-sm shadow-sm transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
