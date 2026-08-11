import type { Stat } from "@/types";

export const HERO_STATS: Stat[] = [
  { prefix: "+", value: 500, label: "Miembros activos", target: 96 },
  { value: 20, label: "Entrenadores", target: 88 },
  { value: 10, suffix: " años", label: "De experiencia", target: 100 },
  { value: 24, suffix: "/7", label: "Acceso al club", target: 90 },
];

export const DASHBOARD_STATS: Stat[] = [
  { prefix: "+", value: 500, label: "Miembros activos", target: 92 },
  { value: 20, label: "Entrenadores", target: 100 },
  { value: 10, label: "Años forjando", target: 84 },
  { value: 24, suffix: "/7", label: "Entrenamiento", target: 96 },
];
