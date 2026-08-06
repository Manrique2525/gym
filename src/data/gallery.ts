import { images } from "@/assets/images";
import type { GalleryItem } from "@/types";

export const GALLERY: GalleryItem[] = [
  {
    src: images.gallery[0],
    alt: "Rack de mancuernas en la zona de pesas libres de IronVault",
    caption: "Zona de pesas libres",
    category: "Equipamiento",
  },
  {
    src: images.gallery[1],
    alt: "Sala de máquinas profesionales alineadas en el gimnasio",
    caption: "Sala de fuerza",
    category: "Instalaciones",
  },
  {
    src: images.gallery[2],
    alt: "Atleta realizando peso muerto con barra olímpica",
    caption: "Peso muerto",
    category: "Entrenamiento",
  },
  {
    src: images.gallery[3],
    alt: "Deportista entrenando con poleas de alta tensión",
    caption: "Trabajo de tensión",
    category: "Entrenamiento",
  },
  {
    src: images.gallery[4],
    alt: "Pareja de atletas en una sesión de entrenamiento funcional",
    caption: "Comunidad",
    category: "Comunidad",
  },
  {
    src: images.gallery[5],
    alt: "Remo en máquina durante una sesión de cardio",
    caption: "Zona de cardio",
    category: "Instalaciones",
  },
  {
    src: images.gallery[6],
    alt: "Kettlebell en la zona de entrenamiento funcional",
    caption: "Kettlebells",
    category: "Equipamiento",
  },
  {
    src: images.gallery[7],
    alt: "Máquina de poleas de última generación en IronVault",
    caption: "Máquinas de última generación",
    category: "Equipamiento",
  },
];
