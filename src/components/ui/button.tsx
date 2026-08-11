import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide uppercase outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default:
          "bg-brand text-brand-foreground shadow-[0_0_0_1px_rgba(var(--brand-rgb)/0.4),0_10px_34px_-10px_rgba(var(--brand-rgb)/0.65)] hover:shadow-[0_0_0_1px_rgba(var(--brand-rgb)/0.75),0_16px_50px_-12px_rgba(var(--brand-rgb)/0.9)] hover:brightness-110",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-[0_0_28px_-10px_rgba(255,255,255,0.3)]",
        outline:
          "border border-border bg-transparent text-foreground hover:border-brand/50 hover:bg-brand/5 hover:text-brand hover:shadow-[0_0_30px_-12px_rgba(var(--brand-rgb)/0.5)]",
        ghost: "text-foreground hover:bg-white/5 hover:text-brand",
        link: "text-foreground underline-offset-4 hover:text-brand hover:underline",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-5 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
