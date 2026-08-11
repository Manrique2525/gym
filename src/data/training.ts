import { Activity, Dumbbell, Flame, HeartPulse, Layers, UserCheck } from "lucide-react";
import { images } from "@/assets/images";
import type { TrainingArea } from "@/types";

export const TRAINING_AREAS: TrainingArea[] = [
  {
    name: "Musculación",
    tagline: "Fuerza estructurada",
    description:
      "Programas de hipertrofia y fuerza con tracking individual y periodización. Free weights, racks y máquinas de última generación.",
    image: images.classes.fuerza,
    icon: Dumbbell,
    intensity: "Media",
    focus: "Hipertrofia · Fuerza",
    equipment: ["Barras olímpicas", "Racks", "Máquinas selectorizadas"],
  },
  {
    name: "Cross Training",
    tagline: "WODs diarios",
    description:
      "Entrenamiento funcional de alta intensidad con WODs que combinan fuerza, cardio y técnica en cada sesión.",
    image: images.classes.crossfit,
    icon: Flame,
    intensity: "Alta",
    focus: "Capacidad atlética",
    equipment: ["Anillas", "Kettlebells", "Cuerdas"],
  },
  {
    name: "Cardio",
    tagline: "Motor de larga duración",
    description:
      "Zonas de remo, ciclo y aire con sesiones colectivas que disparan tu capacidad aeróbica y queman grasa.",
    image: images.classes.spinning,
    icon: HeartPulse,
    intensity: "Media",
    focus: "Resistencia cardiovascular",
    equipment: ["Bicicletas", "Remos", "Cintas"],
  },
  {
    name: "Funcional",
    tagline: "Movimiento real",
    description:
      "Entrenamiento global con el peso del cuerpo y accesorios versátiles para moverte mejor en la vida real.",
    image: images.classes.funcional,
    icon: Layers,
    intensity: "Alta",
    focus: "Movilidad y potencia",
    equipment: ["TRX", "Battle ropes", "Cajas"],
  },
  {
    name: "Entrenamiento Personal",
    tagline: "1 coach · 1 plan",
    description:
      "Sesiones 1:1 con un coach que diseña cada repetición alrededor de tu objetivo, tu lesión y tu agenda.",
    image: images.gallery[3],
    icon: UserCheck,
    intensity: "Media",
    focus: "Resultados medibles",
    equipment: ["Valoración inicial", "Plan escrito", "Seguimiento semanal"],
  },
  {
    name: "HIIT",
    tagline: "Máxima intensidad",
    description:
      "Intervalos de esfuerzo al límite con recuperación corta. Quema grasa y gana fondo en sesiones de 45 minutos.",
    image: images.classes.hiit,
    icon: Activity,
    intensity: "Alta",
    focus: "Acondicionamiento",
    equipment: ["Metrónomo", "RAMP", "Pulsómetro"],
  },
];
