import { Dumbbell, Flame, GraduationCap, Layers, Salad, Users } from "lucide-react";
import type { Benefit } from "@/types";

export const BENEFITS: Benefit[] = [
  {
    title: "Entrenadores certificados",
    description:
      "Técnica y planificación guiada por profesionales con más de 8 años de experiencia en rendimiento deportivo.",
    icon: GraduationCap,
  },
  {
    title: "Equipamiento profesional",
    description:
      "Free weights, máquinas de última generación y zonas específicas para cada objetivo.",
    icon: Dumbbell,
  },
  {
    title: "Plan de nutrición",
    description:
      "Asesoramiento nutricional personalizado para que tu entrenamiento tenga resultados.",
    icon: Salad,
  },
  {
    title: "Cross Training",
    description:
      "Workouts de alta intensidad que combinan fuerza, cardio y movilidad en cada sesión.",
    icon: Flame,
  },
  {
    title: "Zona funcional",
    description:
      "Kettlebells, TRX, battle ropes y cajas. Un espacio versátil para entrenar de verdad.",
    icon: Layers,
  },
  {
    title: "Clases grupales",
    description:
      "HIIT, Yoga, Spinning y más. La energía colectiva te empuja más allá de tus límites.",
    icon: Users,
  },
];
