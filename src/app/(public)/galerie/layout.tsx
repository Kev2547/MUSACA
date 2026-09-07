import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie Photos & Médiathèque Institutionnelle",
  description:
    "Explorez la galerie d'images et la médiathèque de la Mutuelle de Santé Canaan (MUSACA) : actions de terrain, réunions communautaires, distributions WASH et gouvernance.",
  alternates: {
    canonical: "/galerie",
  },
  openGraph: {
    title: "Galerie Photos — MUSACA Mutuelle de Santé Canaan",
    description:
      "Médiathèque officielle et images de terrain des activités de la MUSACA en Ituri et Nord-Kivu.",
    url: "/galerie",
    type: "website",
    images: [{ url: "/logo.jpg", width: 800, height: 800, alt: "Galerie MUSACA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galerie Photos — MUSACA",
    description:
      "Images et reportages photos des activités terrain de la MUSACA.",
    images: ["/logo.jpg"],
  },
};

export default function GalerieLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
