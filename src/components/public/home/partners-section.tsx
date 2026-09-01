"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { Handshake } from "lucide-react";
import { Partner } from "@/types/database";

interface PartnersSectionProps {
  partners: Partner[];
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  const orderedPartners = useMemo(
    () => [...partners].sort((a, b) => (a.display_order || 0) - (b.display_order || 0)),
    [partners]
  );

  if (orderedPartners.length === 0) {
    return null;
  }

  // Duplicate items to ensure infinite seamless horizontal scrolling loop
  const marqueePartners = [...orderedPartners, ...orderedPartners];

  return (
    <section className="py-12 lg:py-16 bg-[#f1f6ee] text-[#172015] border-b border-[#dfe9dc] overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 section-kicker">
              <Handshake className="w-3.5 h-3.5" />
              Synergies
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172015]">
              Nos partenaires
            </h2>
            <p className="text-xs sm:text-sm text-[#566153] leading-relaxed">
              Un réseau d&apos;appuis institutionnels, techniques et humanitaires engagé aux côtés de la MUSACA.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Continuous Auto-Scrolling Marquee with Edge Fade Masks */}
      <div className="relative w-full overflow-hidden mask-marquee py-2">
        <div className="animate-marquee flex items-stretch gap-4 pl-4">
          {marqueePartners.map((partner, index) => (
            <article
              key={`${partner.id}-${index}`}
              className="w-52 sm:w-60 shrink-0 bg-white border border-[#dfe9dc] p-4 flex flex-col justify-between hover:border-[#168238] hover:shadow-md transition-all duration-300 minimal-card group"
            >
              {/* Partner Logo Box (Compact) */}
              <div className="h-16 flex items-center justify-center p-2 bg-[#fbfdf9] border border-[#edf3ea] group-hover:bg-[#edf8e7]/40 transition-colors">
                {partner.logo_url ? (
                  <Image
                    src={partner.logo_url}
                    alt={`Logo ${partner.name}`}
                    width={140}
                    height={50}
                    className="max-h-10 max-w-[130px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-10 h-10 bg-[#edf8e7] border border-[#cfe8c9] flex items-center justify-center font-bold text-[#168238] text-xs">
                    {partner.name.slice(0, 3).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Partner Info (Compact) */}
              <div className="pt-3 mt-2.5 border-t border-[#edf3ea] space-y-1">
                <h3 className="text-xs font-bold text-[#172015] group-hover:text-[#168238] transition-colors truncate">
                  {partner.name}
                </h3>
                {partner.description && (
                  <p className="text-[11px] text-[#566153] leading-snug line-clamp-2">
                    {partner.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
