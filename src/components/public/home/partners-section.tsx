import React from "react";
import { Handshake } from "lucide-react";
import { Partner } from "@/types/database";

interface PartnersSectionProps {
  partners: Partner[];
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  return (
    <section className="py-16 bg-neutral-100 text-neutral-900 border-b border-neutral-200 rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 pb-4 border-b border-neutral-300">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#0F4C81] text-white rounded-none">
              <Handshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">
                Nos Partenaires & Synergies
              </h3>
              <p className="text-xs text-neutral-500 font-medium">
                Collaborations institutionnelles et techniques pour le développement communautaire.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="p-6 bg-white border border-neutral-300 rounded-none flex flex-col items-center justify-center text-center space-y-2 hover:border-[#0F4C81] transition-colors"
            >
              {partner.logo_url ? (
                <img
                  src={partner.logo_url}
                  alt={partner.name}
                  className="h-12 object-contain filter grayscale hover:grayscale-0 transition-all rounded-none"
                />
              ) : (
                <div className="w-12 h-12 bg-neutral-100 border border-neutral-300 flex items-center justify-center font-bold text-neutral-700 rounded-none text-xs">
                  {partner.name.slice(0, 3).toUpperCase()}
                </div>
              )}
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-900 pt-2">
                {partner.name}
              </span>
              {partner.description && (
                <span className="text-[10px] text-neutral-500 line-clamp-2">
                  {partner.description}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
