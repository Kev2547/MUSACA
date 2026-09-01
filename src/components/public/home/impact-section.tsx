import React from "react";
import { Activity, ShieldCheck, MapPin, Users, CheckCircle2 } from "lucide-react";

export function ImpactSection() {
  const impacts = [
    {
      icon: Activity,
      label: "Pérennité & Expérience",
      badge: "Depuis le 02/04/2008",
      value: "17+ Ans",
      description: "D'action ininterrompue au service de l'accessibilité financière aux soins de santé.",
      badgeBg: "bg-[#edf8e7]",
      badgeText: "text-[#168238]",
    },
    {
      icon: Users,
      label: "Gouvernance Inclusive",
      badge: "Parité au directoire",
      value: "53%",
      description: "De représentation féminine au sein du Comité Exécutif (8 femmes sur 15 membres).",
      badgeBg: "bg-[#fef3c7]",
      badgeText: "text-[#b45309]",
    },
    {
      icon: MapPin,
      label: "Couverture Régionale",
      badge: "Ituri & Nord-Kivu",
      value: "2 Provinces",
      description: "Déploiement stratégique avec antennes opérationnelles à Bunia et Beni.",
      badgeBg: "bg-[#e0f2fe]",
      badgeText: "text-[#0369a1]",
    },
    {
      icon: ShieldCheck,
      label: "Modèle Mutualiste",
      badge: "Solidarité garantie",
      value: "100%",
      description: "Remboursement effectif des soins auprès des formations sanitaires conventionnées.",
      badgeBg: "bg-[#edf8e7]",
      badgeText: "text-[#168238]",
    },
  ];

  const highlights = [
    "Prise en charge immédiate via le tiers-payant conventionné",
    "Coordination provinciale au sein de la FEMUSI",
    "Appui institutionnel de bailleurs humanitaires et techniques",
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#fbfdf9] text-[#172015] border-b border-[#dfe9dc] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2">
            <span className="section-kicker block">Impact & Pérennité</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#172015] leading-tight">
              Des résultats concrets, <br className="hidden sm:inline" />
              <span className="text-[#168238]">mesurables et transparents.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#566153] max-w-md leading-relaxed">
            Depuis plus de 17 ans, la MUSACA transforme la solidarité communautaire en sécurité sanitaire tangible pour chaque famille.
          </p>
        </div>

        {/* 4 Impact Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {impacts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white border border-[#dfe9dc] p-6 flex flex-col justify-between hover:border-[#168238] hover:shadow-lg transition-all duration-300 minimal-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-11 h-11 bg-[#edf8e7] border border-[#cfe8c9] flex items-center justify-center text-[#168238] group-hover:bg-[#168238] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 ${item.badgeBg} ${item.badgeText}`}>
                      {item.badge}
                    </span>
                  </div>

                  <div className="space-y-1 mb-3">
                    <div className="text-3xl sm:text-4xl font-black tracking-tight text-[#172015] group-hover:text-[#168238] transition-colors">
                      {item.value}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#168238]">
                      {item.label}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#566153] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Assurance Ribbon */}
        <div className="mt-8 p-4 sm:p-5 bg-[#f1f6ee] border border-[#dfe9dc] flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs sm:text-sm font-bold text-[#172015]">
            Engagements garantis par les statuts et conventions de la mutuelle
          </span>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-medium text-[#44503f]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#168238] shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
