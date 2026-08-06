import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Aviso legal de IronVault Fitness Club.",
};

export default function AvisoLegalPage() {
  return (
    <LegalPage
      title="Aviso legal"
      updated="1 de enero de 2026"
      sections={[
        {
          heading: "Identificación",
          body: "En cumplimiento de la Ley Federal de Protección al Consumidor, se informa de que el titular de este sitio web es IronVault Fitness Club S.A. de C.V., con domicilio en Av. de los Hierros 42, 06600 Ciudad de México, México, y RFC IVC-000000000.",
        },
        {
          heading: "Contacto",
          body: "Puedes contactar con nosotros a través del email hola@ironvault.com o del teléfono +52 55 0000 0000.",
        },
        {
          heading: "Exención de responsabilidad",
          body: "Este sitio proporciona información general sobre los servicios del club. IronVault no garantiza la ausencia de errores ni la disponibilidad ininterrumpida del sitio, si bien realiza esfuerzos razonables para mantenerlo operativo.",
        },
      ]}
    />
  );
}
