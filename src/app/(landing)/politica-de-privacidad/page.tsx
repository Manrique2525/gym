import type { Metadata } from "next";
import { LegalPage } from "@/components/common/LegalPage";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad de IronVault Fitness Club: qué datos recogemos y cómo los usamos.",
};

export default function PoliticaDePrivacidadPage() {
  return (
    <LegalPage
      title="Política de privacidad"
      updated="1 de enero de 2026"
      sections={[
        {
          heading: "Responsable del tratamiento",
          body: "IronVault Fitness Club S.A. de C.V. es la responsable del tratamiento de los datos personales facilitados a través de este sitio web, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).",
        },
        {
          heading: "Datos que recogemos",
          body: "Recogemos los datos que nos facilitas voluntariamente a través del formulario de contacto: nombre, email, teléfono opcional, plan de interés y mensaje. También tratamos datos técnicos de navegación de forma anónima con fines estadísticos.",
        },
        {
          heading: "Finalidad y legitimación",
          body: "Tus datos se utilizan para gestionar tu solicitud de clase de prueba, atender tus consultas y, si lo autorizas, enviarte información comercial. La base legal es tu consentimiento expreso.",
        },
        {
          heading: "Conservación y derechos",
          body: "Conservamos tus datos únicamente durante el tiempo necesario para la finalidad descrita. Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (derechos ARCO) escribiendo a hola@ironvault.com.",
        },
        {
          heading: "Cookies",
          body: "Este sitio únicamente utiliza cookies técnicas imprescindibles para su funcionamiento. No empleamos cookies de publicidad ni de seguimiento de terceros.",
        },
      ]}
    />
  );
}
