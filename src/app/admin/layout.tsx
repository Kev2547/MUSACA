import type { Metadata } from "next";
import AdminLayoutClient from "@/components/admin/admin-layout-client";

export const metadata: Metadata = {
  title: "Espace Administration — MUSACA",
  description: "Espace de gestion administrative réservé aux utilisateurs autorisés de la Mutuelle de Santé Canaan.",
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

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
