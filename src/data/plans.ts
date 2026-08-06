import type { Plan } from "@/types";

export const PLANS: Plan[] = [
  {
    name: "Mensual",
    period: "Mensual",
    pricePerMonth: 900,
    billedAs: "$900 MXN/mes",
    description: "Para empezar a entrenar sin ataduras.",
    features: [
      "Acceso completo al club",
      "Clases grupales ilimitadas",
      "App de seguimiento",
      "Toalla de gimnasio",
    ],
    cta: "Comenzar mensual",
  },
  {
    name: "Trimestral",
    period: "Trimestral",
    pricePerMonth: 800,
    billedAs: "$2,400 MXN/trimestre",
    description: "Compromiso corto con ahorro real.",
    features: [
      "Todo lo del plan Mensual",
      "1 sesión de valoración al mes",
      "Plan de nutrición básico",
      "Acceso a la app premium",
    ],
    cta: "Comenzar trimestral",
  },
  {
    name: "Anual",
    period: "Anual",
    pricePerMonth: 700,
    billedAs: "$8,400 MXN/año",
    savings: "Ahorra un 22%",
    description: "El mejor valor para transformarte de verdad.",
    features: [
      "Todo lo del plan Trimestral",
      "Plan de nutrición completo",
      "2 sesiones de coaching al mes",
      "Acceso VIP 24/7",
      "Invitado gratis cada mes",
    ],
    highlighted: true,
    cta: "Comenzar anual",
  },
];
