import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fil d'Actualités & Publications Officielles",
  description:
    "Suivez les dernières actualités, rapports de terrain, communiqués officiels et activités de la Mutuelle de Santé Canaan (MUSACA) à Bunia et Beni en RDC.",
  alternates: {
    canonical: "/actualites",
  },
  openGraph: {
    title: "Fil d'Actualités — MUSACA Mutuelle de Santé Canaan",
    description:
      "Articles, rapports d'intervention et nouvelles officielles de la MUSACA en Ituri et Nord-Kivu.",
    url: "/actualites",
    type: "website",
    images: [{ url: "/image2.jpg", width: 1200, height: 630, alt: "Actualités MUSACA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Actualités — MUSACA",
    description:
      "Toutes les actualités officielles et informations de la Mutuelle de Santé Canaan.",
    images: ["/image2.jpg"],
  },
};

export default function ActualitesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
