import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Términos y condiciones de uso del sitio web de IronVault Fitness Club.",
};

export default function TerminosPage() {
  return (
    <LegalPage
      title="Términos y condiciones"
      updated="1 de enero de 2026"
      sections={[
        {
          heading: "Uso del sitio",
          body: "El contenido de este sitio web es meramente informativo y no constituye una oferta contractual. Las condiciones de las membresías se formalizan en el propio club mediante contrato.",
        },
        {
          heading: "Propiedad intelectual",
          body: "Todos los contenidos, marcas, logotipos y materiales gráficos de IronVault están protegidos por derechos de propiedad intelectual. Queda prohibida su reproducción sin autorización expresa.",
        },
        {
          heading: "Responsabilidad",
          body: "IronVault no se hace responsable de los daños derivados del uso indebido de la información publicada. La práctica de ejercicio conlleva riesgos; recomendamos realizar un chequeo previo con nuestro equipo.",
        },
        {
          heading: "Modificaciones",
          body: "Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios se publicarán en esta página con su fecha de actualización.",
        },
      ]}
    />
  );
}
