"use client";

import { useEffect, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    setTimeout(() => scrollToHash(href), wasOpen ? 220 : 0);
  };

  const goToContact = () => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    setTimeout(() => scrollToHash("#contacto"), wasOpen ? 220 : 0);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || menuOpen
          ? "bg-background/85 border-b border-white/5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between md:h-20">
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

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="bg-background/95 overflow-hidden border-t border-white/5 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => goTo(event, link.href)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index + 0.05, duration: 0.35 }}
                  className="text-foreground flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-white/5"
                >
                  {link.label}
                  <ArrowRight className="text-muted-foreground size-4" aria-hidden />
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.35 }}
                className="mt-4"
              >
                <Button className="w-full" onClick={goToContact}>
                  Comienza hoy
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
