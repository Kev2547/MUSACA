import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://musaca.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MUSACA — Mutuelle de Santé Canaan | Assurance Maladie & Santé Communautaire en RDC",
    template: "%s | MUSACA",
  },
  description:
    "Site officiel de la Mutuelle de Santé Canaan (MUSACA) à Bunia et Beni (RDC). Assurance maladie communautaire, santé publique, eau potable (WASH) et protection sociale en Ituri et Nord-Kivu.",
  keywords: [
    "MUSACA",
    "Mutuelle de Santé Canaan",
    "Assurance Maladie RDC",
    "Santé Bunia",
    "Santé Beni",
    "WASH Ituri",
    "Mutuelle de Santé RDC",
    "Protection sociale Bunia",
    "Couverture santé RDC",
  ],
  authors: [{ name: "Mutuelle de Santé Canaan (MUSACA)", url: siteUrl }],
  creator: "Mutuelle de Santé Canaan",
  publisher: "Mutuelle de Santé Canaan",
  verification: {
    google: "1ngpqpNhlslzf0r2DuCKDQ7UunP3IzBjGT9dQrfREJ4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
    shortcut: ["/logo.jpg"],
    apple: ["/logo.jpg"],
  },
  openGraph: {
    title: "MUSACA — Mutuelle de Santé Canaan | RDC",
    description:
      "Organisation pionnière d'assurance maladie communautaire, de santé publique, WASH et de protection sociale en Ituri et Nord-Kivu.",
    url: siteUrl,
    siteName: "MUSACA",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo.jpg",
        width: 800,
        height: 800,
        alt: "Logo officiel MUSACA - Mutuelle de Santé Canaan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MUSACA — Mutuelle de Santé Canaan",
    description:
      "Assurance maladie communautaire, santé publique et programmes WASH à Bunia et Beni en RDC.",
    images: ["/logo.jpg"],
  },
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mutuelle de Santé Canaan",
  alternateName: "MUSACA",
  url: siteUrl,
  logo: `${siteUrl}/logo.jpg`,
  foundingDate: "2008-04-02",
  description:
    "Organisation à but non lucratif œuvrant dans la couverture santé communautaire, l'assainissement WASH et la protection sociale en République Démocratique du Congo.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "N°1437 Av. de l'OUA, Q. YAMBI YAYA",
    addressLocality: "Bunia",
    addressRegion: "Ituri",
    addressCountry: "CD",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+243814778555",
      contactType: "customer service",
      availableLanguage: ["French"],
    },
  ],
  email: "mutuellemusaca@gmail.com",
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MUSACA",
  alternateName: "Mutuelle de Santé Canaan",
  url: siteUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="bg-[#fbfdf9] text-[#172015] antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

