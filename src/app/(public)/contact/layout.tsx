import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contactez la MUSACA — Siège Social à Bunia & Beni",
  description:
    "Contactez la Mutuelle de Santé Canaan (MUSACA) : adresses du siège à Bunia (Yambi Yaya), numéros du secrétariat, emails officiels et formulaire de contact direct.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contactez la MUSACA — Mutuelle de Santé Canaan",
    description:
      "Coordonnées officielles, téléphone (+243 814778555) et adresses du siège social de la MUSACA à Bunia.",
    url: "/contact",
    type: "website",
    images: [{ url: "/image1.jpg", width: 1200, height: 630, alt: "Contact MUSACA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — MUSACA",
    description:
      "Prenez contact avec la direction de la Mutuelle de Santé Canaan à Bunia et Beni.",
    images: ["/image1.jpg"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
