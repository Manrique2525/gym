import { z } from "zod";

export const PLAN_OPTIONS = ["Mensual", "Trimestral", "Anual"] as const;

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Escribe tu nombre completo")
    .max(80, "El nombre no puede superar 80 caracteres"),
  email: z.email("Introduce un email válido").max(120, "Email demasiado largo"),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\-\s\d]{7,20}$/, "Introduce un teléfono válido")
    .or(z.literal(""))
    .optional(),
  plan: z.enum(PLAN_OPTIONS).or(z.literal("")).optional(),
  message: z
    .string()
    .trim()
    .max(500, "El mensaje no puede superar 500 caracteres")
    .or(z.literal(""))
    .optional(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
