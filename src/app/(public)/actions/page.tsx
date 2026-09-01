import React from "react";
import { DomainSection } from "@/components/public/home/domain-section";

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
