import { Globe } from "lucide-react";
import { cn } from "@/lib/cn";
import { InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from "./icons";

const ICONS = {
  Instagram: InstagramIcon,
  Youtube: YoutubeIcon,
  X: XIcon,
  Linkedin: LinkedinIcon,
} as const;

interface SocialIconProps {
  label: string;
  href: string;
  className?: string;
}

export function SocialIcon({ label, href, className }: SocialIconProps) {
  const Icon = ICONS[label as keyof typeof ICONS] ?? Globe;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "border-border text-muted-foreground hover:border-brand/60 hover:text-brand focus-visible:ring-brand/50 inline-flex size-10 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_22px_-8px_rgba(var(--brand-rgb)/0.65)] focus-visible:ring-2 focus-visible:outline-none",
        className,
      )}
    >
      <Icon className="size-4" />
    </a>
  );
}
