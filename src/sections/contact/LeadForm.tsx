"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { leadSchema, PLAN_OPTIONS, type LeadFormValues } from "@/lib/validations";
import { submitLead } from "@/services/leadService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/cn";

type Status = "idle" | "error";

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", email: "", phone: "", plan: "", message: "" },
  });

  const onSubmit = async (values: LeadFormValues) => {
    setStatus("idle");
    const result = await submitLead(values);
    if (result.ok) {
      setSubmitted(true);
      reset();
    } else {
      setStatus("error");
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="border-brand/30 bg-card/80 flex flex-col items-center justify-center gap-4 rounded-3xl border p-10 text-center backdrop-blur"
      >
        <span className="bg-brand/15 text-brand flex size-16 items-center justify-center rounded-full">
          <CheckCircle2 className="size-8" aria-hidden />
        </span>
        <h3 className="font-display text-foreground text-2xl font-bold">¡Solicitud enviada!</h3>
        <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
          Nuestro equipo te contactará en menos de 24 horas para coordinar tu clase de prueba
          gratuita.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          Enviar otra solicitud
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      aria-label="Formulario de contacto"
      onSubmit={handleSubmit(onSubmit)}
      className="border-border bg-card/80 rounded-3xl border p-6 backdrop-blur md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2 sm:col-span-1">
          <Label htmlFor="name">Nombre completo</Label>
          <Input
            id="name"
            placeholder="Ana García"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" className="text-destructive text-xs">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="ana@email.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="text-destructive text-xs">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">
            Teléfono <span className="text-muted-foreground font-normal">(opcional)</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+52 55 0000 0000"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" className="text-destructive text-xs">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="plan">
            Plan de interés <span className="text-muted-foreground font-normal">(opcional)</span>
          </Label>
          <div className="relative">
            <select
              id="plan"
              className={cn(
                "border-input bg-background/60 text-foreground focus-visible:border-brand/60 focus-visible:ring-brand/30 flex h-11 w-full appearance-none rounded-xl border px-4 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none",
              )}
              {...register("plan")}
            >
              <option value="">Sin preferencia</option>
              {PLAN_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="text-muted-foreground pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
              aria-hidden
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="message">
            Cuéntanos tu objetivo{" "}
            <span className="text-muted-foreground font-normal">(opcional)</span>
          </Label>
          <Textarea
            id="message"
            placeholder="Quiero ganar fuerza y bajar mi % de grasa corporal..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message && (
            <p id="message-error" className="text-destructive text-xs">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Enviando solicitud…
              </>
            ) : (
              <>
                Solicitar clase gratis
                <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </Button>
        </div>

        {status === "error" && (
          <p role="alert" className="text-destructive text-sm sm:col-span-2">
            No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos a hola@ironvault.com.
          </p>
        )}

        <p className="text-muted-foreground text-center text-xs sm:col-span-2">
          Al enviar aceptas nuestra política de privacidad. Nunca compartiremos tus datos.
        </p>
      </div>
    </form>
  );
}
