import type { ContactInfo, Geo, Hours, NavLink, SocialLink } from "@/types";

export const SITE = {
  name: "IronVault",
  legalName: "IronVault Fitness Club S.A. de C.V.",
  tagline: "Entrena. Supera. Transforma.",
  description:
    "IronVault es un gimnasio premium en la Ciudad de México: musculación, cross training, HIIT y entrenamiento personal con coaches certificados, equipamiento de élite y plan de nutrición. Tu primera clase es gratis.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ironvault-fitness.vercel.app",
  locale: "es_MX",
  founded: 2016,
  keywords: [
    "gimnasio",
    "gimnasio cerca de mí",
    "gimnasio premium cdmx",
    "gimnasio en ciudad de méxico",
    "musculación",
    "entrenamiento funcional",
    "cross training",
    "hiit",
    "entrenamiento personal",
    "entrenadores certificados",
    "plan de nutrición",
    "clases grupales",
    "IronVault",
  ],
};

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "El club", href: "#gimnasio" },
  { label: "Entrenamiento", href: "#entrenamiento" },
  { label: "Planes", href: "#planes" },
  { label: "Entrenadores", href: "#entrenadores" },
  { label: "FAQ", href: "#faq" },
];

export const CONTACT: ContactInfo = {
  address: {
    street: "Av. de los Hierros 42",
    city: "Ciudad de México",
    postalCode: "06600",
    country: "México",
  },
  phone: "+52 55 0000 0000",
  email: "hola@ironvault.com",
};

export const HOURS: Hours = [
  { days: "Lunes – Viernes", time: "06:00 – 23:00" },
  { days: "Sábado", time: "08:00 – 22:00" },
  { days: "Domingo", time: "09:00 – 15:00" },
  { days: "Acceso VIP 24/7", time: "Todos los días" },
];

export const SOCIALS: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/ironvault" },
  { label: "YouTube", href: "https://youtube.com/@ironvault" },
  { label: "X", href: "https://x.com/ironvault" },
];

export const GEO: Geo = { latitude: 19.4326, longitude: -99.1332 };
