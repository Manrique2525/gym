import type { LeadPayload } from "@/types";

export interface SubmitLeadResult {
  ok: boolean;
  message?: string;
  error?: string;
}

export async function submitLead(payload: LeadPayload): Promise<SubmitLeadResult> {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as { ok: boolean; message?: string };

    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error: data.message ?? "No pudimos enviar tu solicitud. Inténtalo de nuevo.",
      };
    }

    return { ok: true, message: data.message };
  } catch {
    return { ok: false, error: "No pudimos enviar tu solicitud. Inténtalo de nuevo." };
  }
}
