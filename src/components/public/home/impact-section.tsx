import React from "react";
import { Activity, ShieldCheck, Droplet, Users } from "lucide-react";

export function ImpactSection() {
  const impacts = [
    {
      icon: Activity,
      label: "Années d'Engagement",
      value: "17+ Ans (Depuis 2008)",
      description: "Créée le 2 avril 2008 avec le Centre Médical Évangélique de Nyankunde",
    },
    {
      icon: Users,
      label: "Gouvernance Inclusive",
      value: "53% Représentation Féminine",
      description: "8 femmes sur 15 membres au niveau du Comité Exécutif opérationnel",
    },
    {
      icon: Droplet,
      label: "Territoire d'Action",
      value: "Ituri & Nord-Kivu",
      description: "Antennes actives à Bunia et Beni avec coordination FEMUSI",
    },
    {
      icon: ShieldCheck,
      label: "Couverture Santé",
      value: "Assurance Maladie",
      description: "Remboursement effectif des soins et caisse d'assistance mutuelle",
    },
  ];

  return (
    <section className="py-20 bg-neutral-950 text-white rounded-none border-b-4 border-[#0F4C81] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block">
            Impact & Engagement Institutionnel
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Modèle Pionnier de Mutualité en RDC
          </h2>
          <p className="text-sm text-neutral-400 font-medium leading-relaxed">
            Grâce à la synergie entre les antennes de Bunia et Beni, la MUSACA soutient des milliers de familles face aux risques financiers liés à la maladie.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 bg-neutral-900 border border-neutral-800 rounded-none space-y-4 flex flex-col justify-between hover:border-sky-500 transition-colors"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-[#0F4C81] border border-sky-400/30 flex items-center justify-center text-white rounded-none">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400 block">
                    {item.label}
                  </span>
                  <p className="text-xl font-black uppercase tracking-tight text-white leading-snug">
                    {item.value}
                  </p>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed border-t border-neutral-800 pt-4">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
