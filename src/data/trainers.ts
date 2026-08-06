import { images } from "@/assets/images";
import type { Trainer } from "@/types";

export const TRAINERS: Trainer[] = [
  {
    name: "Carlos Mendoza",
    role: "Head Coach",
    specialty: "CrossFit & Fuerza",
    experience: "12 años de experiencia",
    image: images.trainers[0],
    quote: "La disciplina vence al talento cuando el talento no entrena.",
    socials: [
      { label: "Instagram", href: "https://instagram.com/ironvault" },
      { label: "X", href: "https://x.com/ironvault" },
    ],
  },
  {
    name: "Lucía Ferrer",
    role: "Coach Senior",
    specialty: "Yoga & Movilidad",
    experience: "9 años de experiencia",
    image: images.trainers[3],
    quote: "Un cuerpo fuerte se construye sobre una mente flexible.",
    socials: [
      { label: "Instagram", href: "https://instagram.com/ironvault" },
      { label: "YouTube", href: "https://youtube.com/@ironvault" },
    ],
  },
  {
    name: "Diego Ramos",
    role: "Coach Senior",
    specialty: "HIIT & Boxeo",
    experience: "7 años de experiencia",
    image: images.trainers[1],
    quote: "El boxeo no entrena tu cuerpo, entrena tu carácter.",
    socials: [
      { label: "Instagram", href: "https://instagram.com/ironvault" },
      { label: "X", href: "https://x.com/ironvault" },
    ],
  },
  {
    name: "Sofía Vidal",
    role: "Coach",
    specialty: "Nutrición & Pilates",
    experience: "6 años de experiencia",
    image: images.trainers[2],
    quote: "La mejor dieta es la que disfrutas mientras consigues resultados.",
    socials: [
      { label: "Instagram", href: "https://instagram.com/ironvault" },
      { label: "YouTube", href: "https://youtube.com/@ironvault" },
    ],
  },
];
