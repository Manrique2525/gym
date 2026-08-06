import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Cuerpo de solicitud inválido." },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Revisa los datos enviados." }, { status: 400 });
  }

  // TODO(backend): persistir el lead en CRM/BD cuando exista el servicio.
  console.info("[lead]", JSON.stringify(parsed.data));

  return NextResponse.json({ ok: true, message: "Solicitud recibida correctamente." });
}
