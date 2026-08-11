import type { MemberResult } from "@/types";

export const MEMBER_RESULTS: MemberResult[] = [
  {
    name: "Marta Ruiz",
    initials: "MR",
    role: "Miembro desde 2022",
    period: "12 meses",
    quote:
      "Llegué sin saber ni hacer una dominada. Hoy entreno 5 días a la semana con un plan que creció conmigo.",
    metrics: [
      { label: "Peso corporal", before: 78, after: 66, unit: "kg", positiveIsUp: false },
      { label: "Grasa corporal", before: 28, after: 19, unit: "%", positiveIsUp: false },
      { label: "Press banca", before: 40, after: 62, unit: "kg", positiveIsUp: true },
    ],
  },
  {
    name: "Javier Ortega",
    initials: "JO",
    role: "Miembro desde 2021",
    period: "14 meses",
    quote:
      "El equipamiento es brutal y la técnica que me corrigieron cambió por completo mi levantamiento.",
    metrics: [
      { label: "Peso muerto", before: 120, after: 148, unit: "kg", positiveIsUp: true },
      { label: "Sentadilla", before: 90, after: 115, unit: "kg", positiveIsUp: true },
      { label: "Sesiones / semana", before: 2, after: 4, unit: "d", positiveIsUp: true },
    ],
  },
  {
    name: "Laura Campos",
    initials: "LC",
    role: "Miembro desde 2023",
    period: "9 meses",
    quote:
      "Las clases de HIIT y la zona funcional me cambiaron la energía. En tres meses mi rendimiento subió como nunca.",
    metrics: [
      { label: "Mejora en WOD", before: 0, after: 40, unit: "%", positiveIsUp: true },
      { label: "Cintura", before: 82, after: 74, unit: "cm", positiveIsUp: false },
      { label: "Consistencia", before: 1, after: 4, unit: "d/sem", positiveIsUp: true },
    ],
  },
];
