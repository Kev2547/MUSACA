import React from "react";
import Link from "next/link";
import { HeartPulse, Droplets, Shield, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function DomainSection() {
  const domains = [
    {
      title: "Santé & Nutrition",
      icon: HeartPulse,
      badge: "Assurance Maladie",
      color: "border border-neutral-300",
      description:
        "Rendre les soins de santé financièrement accessibles via l'assurance maladie communautaire, les consultations de proximité et la prévention nutritionnelle.",
      features: [
        "Assurance maladie communautaire & mutuelle",
        "Remboursement effectif des soins aux membres",
        "Dépistage et accompagnement nutritionnel",
        "Cliniques mobiles et santé de proximité",
      ],
      link: "/a-propos#sante",
    },
    {
      title: "Eau, Hygiène & WASH",
      icon: Droplets,
      badge: "Santé Publique",
      color: "border border-neutral-300",
      description:
        "Prévention contre les maladies d'origine hydrique, amélioration des infrastructures sanitaires et sensibilisation à l'hygiène publique.",
      features: [
        "Lutte contre les maladies hydriques",
        "Kits d'assainissement et de purification d'eau",
        "Éducation à l'hygiène communautaire",
        "Prévention IST, VIH/SIDA et épidémies",
      ],
      link: "/a-propos#wash",
    },
    {
      title: "Mobilisation & Protection",
      icon: Shield,
      badge: "Plaidoyer Social",
      color: "border border-neutral-300",
      description:
        "Plaidoyer pour les populations vulnérables, voix des sans-voix auprès de l'État et solidarité communautaire active en Ituri et Nord-Kivu.",
      features: [
        "Plaidoyer et défense des ménages vulnérables",
        "Mobilisation communautaire & gouvernance inclusive",
        "Parité et autonomisation (53% femmes au Comité Exécutif)",
        "Fédération FEMUSI & synergies régionales",
      ],
      link: "/a-propos#protection",
    },
  ];

  return (
    <section id="actions" className="py-20 bg-neutral-50 text-neutral-900 border-b border-neutral-200 rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-neutral-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81] block mb-2">
              Axes Institutionnels
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">
              Nos Domaines d&apos;Intervention
            </h2>
          </div>
          <p className="text-sm text-neutral-600 max-w-md mt-4 md:mt-0 font-medium">
            Actions ciblées et mesurables pour la couverture santé et le développement communautaire en RDC (Ituri et Nord-Kivu).
          </p>
        </div>

        {/* Domains Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {domains.map((domain, index) => {
            const Icon = domain.icon;
            return (
              <Card
                key={index}
                className={`flex flex-col justify-between hover:border-[#0F4C81] hover:shadow-lg transition-all ${domain.color} rounded-none bg-white`}
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="bg-[#0F4C81] text-white p-3 border border-sky-400/30 rounded-none">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="accent">{domain.badge}</Badge>
                  </div>
                  <CardTitle className="text-xl text-neutral-900 pt-2">{domain.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-6 flex-1">
                  <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                    {domain.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-neutral-100">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-800">
                      Actions Clés :
                    </p>
                    <ul className="space-y-1.5 text-xs text-neutral-600">
                      {domain.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 bg-[#0284C7] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <div className="p-6 pt-0 border-t border-neutral-100">
                  <Link
                    href="/a-propos"
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#0F4C81] hover:text-[#0A365C] transition-colors"
                  >
                    <span>Découvrir nos interventions</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
