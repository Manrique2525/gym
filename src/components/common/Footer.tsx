"use client";

import { useState } from "react";
import { ArrowRight, Check, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, HOURS, NAV_LINKS, SITE, SOCIALS } from "@/config/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { scrollToHash } from "@/lib/scroll";

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-black/50">
      <div
        aria-hidden
        className="bg-brand/10 pointer-events-none absolute -top-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full blur-[120px]"
      />
      <Container className="relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="text-muted-foreground mt-5 max-w-xs text-sm leading-relaxed">
              Un gimnasio premium de alta intensidad donde forjas disciplina, fuerza y resultados.
              Tu primera clase es gratis.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((social) => (
                <SocialIcon key={social.label} label={social.label} href={social.href} />
              ))}
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Navegación de pie de página">
            <h3 className="font-display text-foreground text-sm font-semibold tracking-wider uppercase">
              Navegación
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToHash(link.href);
                    }}
                    className="text-muted-foreground hover:text-brand text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="font-display text-foreground text-sm font-semibold tracking-wider uppercase">
              Contacto
            </h3>
            <ul className="text-muted-foreground mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand mt-0.5 size-4 shrink-0" aria-hidden />
                <span>
                  {CONTACT.address.street}, {CONTACT.address.postalCode} {CONTACT.address.city}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="hover:text-brand flex items-center gap-3 transition-colors duration-200"
                >
                  <Phone className="text-brand size-4 shrink-0" aria-hidden />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-brand flex items-center gap-3 transition-colors duration-200"
                >
                  <Mail className="text-brand size-4 shrink-0" aria-hidden />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-foreground text-sm font-semibold tracking-wider uppercase">
              Horario
            </h3>
            <ul className="mt-5 space-y-3">
              {HOURS.map((entry) => (
                <li
                  key={entry.days}
                  className="text-muted-foreground flex items-start justify-between gap-4 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <Clock3 className="text-brand size-3.5" aria-hidden />
                    {entry.days}
                  </span>
                  <span className="text-foreground/80">{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-border/40 mt-12 rounded-2xl border p-6 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-foreground text-xl font-bold uppercase">
                Noticias y rutinas semanales
              </h3>
              <p className="text-muted-foreground mt-1 text-sm">
                Trucos de rendimiento y retos exclusivos, directo a tu inbox. Sin spam.
              </p>
            </div>
            {subscribed ? (
              <p className="text-brand flex items-center gap-2 text-sm font-medium">
                <Check className="size-4" aria-hidden /> ¡Listo! Revisa tu bandeja de entrada.
              </p>
            ) : (
              <form
                onSubmit={subscribe}
                className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Tu correo electrónico
                </label>
                <Input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="flex-1"
                />
                <Button type="submit">
                  Suscribirme
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="text-muted-foreground mt-10 flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
          <p>
            © {year} {SITE.legalName}. Todos los derechos reservados.
          </p>
          <ul className="flex gap-6">
            <li>
              <a
                href="/politica-de-privacidad"
                className="hover:text-foreground transition-colors duration-200"
              >
                Política de privacidad
              </a>
            </li>
            <li>
              <a href="/terminos" className="hover:text-foreground transition-colors duration-200">
                Términos
              </a>
            </li>
            <li>
              <a
                href="/aviso-legal"
                className="hover:text-foreground transition-colors duration-200"
              >
                Aviso legal
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <p
        aria-hidden
        className="font-display text-muted-foreground/5 pointer-events-none -mb-8 text-center text-[22vw] leading-none font-black tracking-tight uppercase select-none md:-mb-16"
      >
        {SITE.name}
      </p>
    </footer>
  );
}
