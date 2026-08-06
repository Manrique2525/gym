import type { FAQPage, HealthClub, Organization, WebSite, BreadcrumbList } from "schema-dts";

export type JsonLd = HealthClub | Organization | WebSite | BreadcrumbList | FAQPage;

export function buildHealthClubLd(params: {
  name: string;
  url: string;
  telephone: string;
  email: string;
  address: { street: string; city: string; postalCode: string; country: string };
  geo: { latitude: number; longitude: number };
  description: string;
  foundingDate: string;
}): HealthClub {
  return {
    "@type": "HealthClub",
    "@id": `${params.url}/#healthclub`,
    name: params.name,
    url: params.url,
    telephone: params.telephone,
    email: params.email,
    description: params.description,
    foundingDate: params.foundingDate,
    address: {
      "@type": "PostalAddress",
      streetAddress: params.address.street,
      addressLocality: params.address.city,
      postalCode: params.address.postalCode,
      addressCountry: params.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: params.geo.latitude,
      longitude: params.geo.longitude,
    },
    openingHours: ["Mo-Fr 06:00-23:00", "Sa 08:00-22:00", "Su 09:00-15:00"],
    priceRange: "$$$",
    sameAs: [],
  };
}

export function buildWebsiteLd(params: {
  url: string;
  name: string;
  description: string;
}): WebSite {
  return {
    "@type": "WebSite",
    "@id": `${params.url}/#website`,
    url: params.url,
    name: params.name,
    description: params.description,
  };
}

export function buildOrganizationLd(params: {
  url: string;
  name: string;
  logo: string;
}): Organization {
  return {
    "@type": "Organization",
    "@id": `${params.url}/#organization`,
    name: params.name,
    url: params.url,
    logo: params.logo,
  };
}

export function buildBreadcrumbLd(params: { url: string; name: string }): BreadcrumbList {
  return {
    "@type": "BreadcrumbList",
    "@id": `${params.url}/#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: params.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: params.name,
      },
    ],
  };
}

export function buildFaqLd(items: { question: string; answer: string }[]): FAQPage {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
