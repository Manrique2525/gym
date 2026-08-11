import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CONTACT, GEO, SITE } from "@/config/site";
import { FAQS } from "@/data/faqs";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { JsonLd } from "@/components/common/JsonLd";
import {
  buildBreadcrumbLd,
  buildFaqLd,
  buildHealthClubLd,
  buildOrganizationLd,
  buildWebsiteLd,
} from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  title: {
    default: `${SITE.name} — Gym Premium en CDMX | ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: SITE.keywords,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    locale: SITE.locale,
    title: `${SITE.name} — Gym Premium en CDMX`,
    description: SITE.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 800,
        alt: "IronVault Fitness Club",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Gym Premium en CDMX`,
    description: SITE.description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08080a",
};

const jsonLd = [
  buildHealthClubLd({
    name: SITE.legalName,
    url: SITE.url,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: CONTACT.address,
    geo: GEO,
    description: SITE.description,
    foundingDate: `${SITE.founded}`,
  }),
  buildWebsiteLd({ url: SITE.url, name: SITE.name, description: SITE.description }),
  buildOrganizationLd({ url: SITE.url, name: SITE.name, logo: `${SITE.url}/icon.svg` }),
  buildBreadcrumbLd({ url: SITE.url, name: "IronVault Fitness Club" }),
  buildFaqLd(FAQS),
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <a
          href="#contenido"
          className="focus:bg-brand sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Saltar al contenido
        </a>
        {jsonLd.map((data, index) => (
          <JsonLd key={index} data={data} />
        ))}
        <AnimationProvider>
          <CustomCursor />
          {children}
        </AnimationProvider>
      </body>
    </html>
  );
}
