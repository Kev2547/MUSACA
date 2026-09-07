import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion Espace Administration — MUSACA",
  description: "Page de connexion réservée aux membres autorisés de la Mutuelle de Santé Canaan.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
