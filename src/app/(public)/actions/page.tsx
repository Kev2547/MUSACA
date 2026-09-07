import React from "react";
import type { Metadata } from "next";
import { DomainSection } from "@/components/public/home/domain-section";

export const metadata: Metadata = {
  title: "Nos Actions — Santé, Eau Potable & Protection Sociale",
  description:
    "Explorez les 3 axes majeurs d'action de la MUSACA en RDC : la caisse d'assistance mutuelle (santé), la prévention WASH & nutrition, et la protection sociale des plus vulnérables.",
  alternates: {
    canonical: "/actions",
  },
  openGraph: {
    title: "Nos Actions — MUSACA Mutuelle de Santé Canaan",
    description:
      "Couverture maladie communautaire, lutte contre les maladies hydriques (WASH) et soutien social en RDC.",
    url: "/actions",
    type: "website",
    images: [{ url: "/logo.jpg", width: 800, height: 800, alt: "Actions MUSACA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Actions — MUSACA",
    description:
      "Soigner, prévenir et protéger : les piliers d'intervention de la Mutuelle de Santé Canaan.",
    images: ["/logo.jpg"],
  },
};


export default function ActionsPage() {
  return (
    <div className="bg-[#fbfdf9] text-[#172015] min-h-screen">
      <div className="bg-[#102017] text-white pt-36 sm:pt-44 pb-20 sm:pb-24 border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f2d64b]">
              Nos actions
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Soigner, prévenir, protéger.
            </h1>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              Un parcours clair pour comprendre les trois axes d&apos;intervention de la MUSACA.
            </p>
          </div>
        </div>
      </div>

      <DomainSection />
    </div>
  );
}
