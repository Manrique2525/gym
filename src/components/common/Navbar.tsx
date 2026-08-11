"use client";

import { useEffect, type MouseEvent as ReactMouseEvent } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/config/site";
import { getLenis, scrollToHash } from "@/lib/scroll";
import { useScrolled } from "@/hooks/useScrolled";
import { useUIStore } from "@/store/useUIStore";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const scrolled = useScrolled(24);
  const { menuOpen, setMenuOpen } = useUIStore();

  useEffect(() => {
    const lenis = getLenis();
    if (menuOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const goTo = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const wasOpen = menuOpen;
    setMenuOpen(false);
    setTimeout(() => scrollToHash(href), wasOpen ? 260 : 0);
  };

  const goToContact = () => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    setTimeout(() => scrollToHash("#contacto"), wasOpen ? 260 : 0);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || menuOpen
          ? "glass-strong shadow-[0_12px_50px_-20px_rgba(0,0,0,0.8)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between transition-all duration-500",
          scrolled ? "h-14 md:h-16" : "h-16 md:h-20",
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => goTo(event, link.href)}
              className="group text-muted-foreground hover:text-foreground focus-visible:ring-brand/50 relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none"
            >
              {link.label}
              <span
                className="bg-brand absolute inset-x-3.5 -bottom-px h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden
              />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MagneticButton>
            <Button size="sm" onClick={goToContact}>
              Comienza hoy
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Button>
          </MagneticButton>
        </div>

        <button
          type="button"
          className="border-border text-foreground hover:border-brand/50 hover:bg-brand/10 flex size-10 items-center justify-center rounded-full border transition-colors lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {menuOpen ? (
            <X className="size-5" aria-hidden />
          ) : (
            <Menu className="size-5" aria-hidden />
          )}
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={cn(
          "bg-background/95 overflow-hidden border-t border-white/5 backdrop-blur-xl transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden",
          menuOpen ? "grid grid-rows-[1fr]" : "grid grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <Container className="flex flex-col gap-1 py-6">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => goTo(event, link.href)}
                className="text-foreground flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-white/5"
                style={{
                  opacity: menuOpen ? 1 : 0,
                  transition: `opacity 0.4s ease ${menuOpen ? 0.1 + index * 0.05 : 0}s, transform 0.4s ease ${menuOpen ? 0.1 + index * 0.05 : 0}s`,
                  transform: menuOpen ? "translateX(0)" : "translateX(-12px)",
                }}
              >
                <span>{link.label}</span>
                <ArrowRight className="text-muted-foreground size-4" aria-hidden />
              </a>
            ))}
            <div
              className="mt-4"
              style={{
                opacity: menuOpen ? 1 : 0,
                transition: `opacity 0.4s ease ${menuOpen ? 0.4 : 0}s`,
              }}
            >
              <Button className="w-full" onClick={goToContact}>
                Comienza hoy
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
