import type { Plan } from "@/types";

export const PLANS: Plan[] = [
  {
    name: "Básico",
    period: "Mensual",
    pricePerMonth: 690,
    billedAs: "$690 MXN/mes",
    description: "Acceso total al club para entrenar a tu ritmo.",
    features: [
      "Acceso completo al club",
      "Sala de musculación y cardio",
      "Zona funcional en horario abierto",
      "App de seguimiento",
      "Toalla de gimnasio",
    ],
    cta: "QUIERO ENTRENAR",
  },
  {
    name: "Pro",
    period: "Trimestral",
    pricePerMonth: 790,
    billedAs: "$2,370 MXN/trimestre",
    savings: "Ahorra 15%",
    description: "Clases ilimitadas + plan de nutrición para acelerar resultados.",
    features: [
      "Todo lo del plan Básico",
      "Clases grupales ilimitadas",
      "Cross Training, HIIT, Box y más",
      "Plan de nutrición básico",
      "1 valoración mensual con coach",
      "Acceso a la app premium",
    ],
    highlighted: true,
    cta: "QUIERO ENTRENAR",
  },
  {
    name: "Premium",
    period: "Anual",
    pricePerMonth: 920,
    billedAs: "$11,040 MXN/año",
    savings: "El plan definitivo",
    description: "La experiencia completa con coaching personal y acceso 24/7.",
    features: [
      "Todo lo del plan Pro",
      "2 sesiones de coaching personal al mes",
      "Plan de nutrición completo",
      "Acceso VIP 24/7",
      "Invitado gratis cada mes",
      "Recuperación: movilidad y sauna",
    ],
    cta: "QUIERO ENTRENAR",
  },
];
