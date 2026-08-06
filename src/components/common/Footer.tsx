"use client";

import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, HOURS, NAV_LINKS, SITE, SOCIALS } from "@/config/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";
import { Separator } from "@/components/ui/separator";
import { scrollToHash } from "@/lib/scroll";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-black/40">
      <Container className="py-16 md:py-20">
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

        <Separator className="my-10" />

        <div className="text-muted-foreground flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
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
    </footer>
  );
}
