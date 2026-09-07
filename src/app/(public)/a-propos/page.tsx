import React from "react";
import type { Metadata } from "next";
import {
  Target,
  HeartPulse,
  Droplets,
  Users,
  User,
  CheckCircle2,
  AlertTriangle,
  Award,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_DIRIGEANTS } from "@/lib/data/mock-data";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "À Propos de la MUSACA — Histoire, Gouvernance & Mission",
  description:
    "Découvrez la Mutuelle de Santé Canaan (MUSACA) créée en 2008 à Bunia : gouvernance paritaire (53% de femmes), organes dirigeants, mission et historique d'intervention en RDC.",
  alternates: {
    canonical: "/a-propos",
  },
  openGraph: {
    title: "À Propos de la MUSACA — Mutuelle de Santé Canaan",
    description:
      "Gouvernance paritaire, 17+ ans d'engagement et ancrage communautaire en Ituri et Nord-Kivu.",
    url: "/a-propos",
    type: "website",
    images: [{ url: "/image1.jpg", width: 1200, height: 630, alt: "À propos de la MUSACA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "À Propos de la MUSACA — Mutuelle de Santé Canaan",
    description:
      "Histoire, organes dirigeants et engagement communautaire de la MUSACA en RDC.",
    images: ["/image1.jpg"],
  },
};

export const revalidate = 0;


export default async function AProposPage() {
  let leadership = MOCK_DIRIGEANTS;

  try {
    const { data } = await supabase
      .from("dirigeants")
      .select("*")
      .order("order_index", { ascending: true });

    if (data && data.length > 0) {
      leadership = data as any;
    }
  } catch (error) {
    console.error("Error fetching dirigeants:", error);
  }

  const governance = [
    {
      title: "Comité Exécutif",
      members: "15 membres",
      split: "8 Femmes (53%) • 7 Hommes (47%)",
      badge: "53% Représentation Féminine",
      color: "border border-neutral-300",
    },
    {
      title: "Conseil d'Administration",
      members: "5 membres",
      split: "2 Femmes (40%) • 3 Hommes (60%)",
      badge: "Gouvernance Stratégique",
      color: "border border-neutral-300",
    },
    {
      title: "Comité de Surveillance",
      members: "3 membres",
      split: "1 Femme (33%) • 2 Hommes (67%)",
      badge: "Contrôle & Redevabilité",
      color: "border border-neutral-300",
    },
  ];

  const timelinePartners = [
    { year: "2010", partner: "TEAR HOLLAND", detail: "Premiers appuis institutionnels" },
    { year: "2011 - 2023", partner: "EUPFASS PO", detail: "Partenariat stratégique de santé" },
    { year: "2014", partner: "DIFAEM", detail: "Institut Médical Allemand" },
    { year: "2019+", partner: "USAID / SLR", detail: "Appui continu & santé locale" },
    { year: "2022 - 2025", partner: "Fonds Humanitaires & UNICEF", detail: "Réponse d'urgence humanitaire" },
    { year: "2025", partner: "Pain pour le Monde", detail: "Résilience & santé locale" },
  ];

  const forces = [
    "Siège social propre appartenant à la Mutuelle.",
    "Équipe proactive et intégration systématique du genre.",
    "Remboursement effectif des soins aux membres.",
    "Bonne collaboration avec les autorités provinciales et appropriation communautaire croissante.",
  ];

  const defis = [
    "Non-renouvellement sporadique des cotisations des membres.",
    "Non-respect des tarifs préférentiels par certains prestataires.",
    "Absence de structure sanitaire propre à la Mutuelle.",
    "Contexte d'insécurité régionale et instabilité monétaire.",
  ];

  const legalInfo = [
    { label: "Forme Juridique", detail: "Association Sans But Lucratif (ASBL) à but non lucratif" },
    { label: "Enregistrement Provincial", detail: "Arrêté provincial N° 01/JAPM/0102/CAB/PROGOUV/P.I/2018" },
    { label: "Enregistrement National", detail: "N° JUST./SG/20/1319/2020 (Accusé F.92/37922)" },
    { label: "Agrément Sectoriel", detail: "N° 22/METPS/SGPS/DIV.PRO/IT/011/2023" },
    { label: "Clause de Dissolution", detail: "Réglementée aux Articles 27 & 28 (Chapitre VI des statuts)" },
  ];

  return (
    <div className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      <div className="bg-[#102017] text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image1.jpg" alt="À Propos MUSACA" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/88 via-[#102017]/58 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
              À Propos de la MUSACA
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed drop-shadow-sm">
              Créée le 2 avril 2008, la MUSACA est un acteur clé de l&apos;assurance maladie communautaire et de la santé publique dans l&apos;Ituri et le Nord-Kivu.
            </p>
          </div>
        </div>
      </div>

      {/* Main Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* 1. Origine & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-neutral-200 pb-16">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="section-kicker">
                Genèse & Ancrage (2 Avril 2008)
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#172015]">
                Une Réponse Communautaire aux Soins
              </h2>
            </div>
            <p className="text-sm text-[#566153] leading-relaxed">
              Créée le <strong>2 avril 2008</strong> sous l&apos;initiative du <strong>Centre Médical Évangélique de Nyankunde (CME-NY)</strong>, en partenariat avec la Zone de Santé de Bunia et la communauté locale, la MUSACA répond au défi majeur de l&apos;inaccessibilité financière aux soins de qualité en République Démocratique du Congo.
            </p>
            <p className="text-sm text-[#566153] leading-relaxed">
              Au fil de son extension, la MUSACA a impulsé la création des mutuelles de Nyankunde et Rwampara, tout en coordonnant la <strong>Fédération des Mutuelles de Santé de l&apos;Ituri (FEMUSI)</strong>.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-white/12 brand-panel p-8 text-white space-y-6">
              <div className="flex items-center space-x-3 text-[#f2d64b] border-b border-white/12 pb-4">
                <Target className="w-6 h-6" />
                <h3 className="text-lg font-bold tracking-wider">Mission Principale</h3>
              </div>
              <p className="text-xs text-white/72 leading-relaxed">
                Promouvoir l&apos;accessibilité financière aux soins de santé de qualité pour toutes les couches de la population en RDC par la mutualisation solidaire.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 bg-white/8 border border-white/12 text-center">
                  <span className="text-xs font-extrabold uppercase text-[#f2d64b] block">Ituri & Nord-Kivu</span>
                  <span className="text-[10px] text-white/55">Bunia & Beni</span>
                </div>
                <div className="p-3 bg-white/8 border border-white/12 text-center">
                  <span className="text-xs font-extrabold uppercase text-[#f2d64b] block">Depuis 2008</span>
                  <span className="text-[10px] text-white/55">17+ Ans d&apos;engagement</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Mission & Objectifs Strategiques (Cards without border-l) */}
        <div className="space-y-10 border-b border-neutral-200 pb-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="section-kicker">
              Objectifs Majeurs
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#172015]">
              Nos Piliers d&apos;Action en RDC
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border border-[#dfe9dc] bg-white hover:border-[#168238] transition-colors minimal-card">
              <CardHeader className="space-y-2">
                <HeartPulse className="w-6 h-6 text-[#168238]" />
                <CardTitle className="text-base">Assurance Maladie</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-[#566153] leading-relaxed">
                  Implanter un mécanisme pérenne de couverture santé et de caisse d&apos;assistance mutuelle communautaire.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-[#dfe9dc] bg-white hover:border-[#168238] transition-colors minimal-card">
              <CardHeader className="space-y-2">
                <Droplets className="w-6 h-6 text-[#168238]" />
                <CardTitle className="text-base">Prévention & WASH</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-[#566153] leading-relaxed">
                  Renforcer les capacités contre les maladies hydriques, la malnutrition, les IST et le VIH/SIDA.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-[#dfe9dc] bg-white hover:border-[#168238] transition-colors minimal-card">
              <CardHeader className="space-y-2">
                <Users className="w-6 h-6 text-[#168238]" />
                <CardTitle className="text-base">Plaidoyer & Voix</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-[#566153] leading-relaxed">
                  Défendre auprès de l&apos;État et des bailleurs l&apos;accès prioritaire des ménages vulnérables aux soins.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-[#dfe9dc] bg-white hover:border-[#168238] transition-colors minimal-card">
              <CardHeader className="space-y-2">
                <Award className="w-6 h-6 text-[#168238]" />
                <CardTitle className="text-base">Gouvernance Paritaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-[#566153] leading-relaxed">
                  Garantir une gestion inclusive avec 53% de femmes au niveau du Comité Exécutif opérationnel.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 3. Direction & Leadership */}
        <div className="space-y-10 border-b border-neutral-200 pb-16">
          <div className="space-y-2">
            <span className="section-kicker">
              Organes Dirigeants
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#172015]">
              Direction & Gouvernance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadership.map((item, idx) => (
              <div
                key={idx}
                className="border border-[#dfe9dc] bg-white p-8 text-center space-y-5 hover:border-[#168238] transition-colors flex flex-col justify-between minimal-card"
              >
                <div className="space-y-4">
                  <div className="relative w-36 h-36 mx-auto">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-36 h-36 rounded-full object-cover object-center border-4 border-[#168238] shadow-md"
                      />
                    ) : (
                      <div className="w-36 h-36 rounded-full bg-[#102017] text-[#f2d64b] border-4 border-[#168238] shadow-md flex items-center justify-center">
                        <User className="w-16 h-16 text-[#f2d64b]" />
                      </div>
                    )}
                  </div>

                  <div>
                    <Badge variant="accent" className="mb-2 inline-block">{item.highlight}</Badge>
                    <h3 className="text-xl font-extrabold tracking-tight text-[#172015]">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-[#168238] uppercase tracking-wider mt-1">
                      {item.role}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#566153] leading-relaxed border-t border-[#edf3ea] pt-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Organes & Parité Section (Cards without border-l) */}
          <div className="pt-8">
            <h3 className="text-lg font-extrabold tracking-tight text-[#172015] mb-6">
              Organes de Gestion & Parité Hommes / Femmes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {governance.map((gov, idx) => (
                <div key={idx} className="p-6 bg-white border border-[#dfe9dc] space-y-3 minimal-card">
                  <div className="flex justify-between items-center">
                    <h4 className="text-base font-bold text-[#172015]">{gov.title}</h4>
                    <Badge variant="primary">{gov.members}</Badge>
                  </div>
                  <p className="text-xs font-semibold text-[#566153]">{gov.split}</p>
                  <p className="text-[11px] text-[#168238] uppercase font-bold tracking-wider">{gov.badge}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Partenariats Historiques (Timeline) */}
        <div className="space-y-10 border-b border-neutral-200 pb-16">
          <div className="space-y-2">
            <span className="section-kicker">
              Historique des Appuis
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#172015]">
              Partenariats Historiques (2010 - 2025)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {timelinePartners.map((item, idx) => (
              <div key={idx} className="p-6 border border-[#dfe9dc] bg-white space-y-3 hover:border-[#168238] transition-colors minimal-card">
                <span className="text-xs font-black uppercase tracking-widest text-[#168238] bg-[#edf8e7] border border-[#cfe8c9] px-3 py-1 inline-block">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold tracking-tight text-[#172015]">{item.partner}</h3>
                <p className="text-xs text-[#566153]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Forces et Défis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-neutral-200 pb-16">
          <div className="border border-[#cfe8c9] bg-[#edf8e7] p-8 space-y-6 minimal-card">
            <div className="flex items-center space-x-3 text-emerald-900 border-b border-emerald-200 pb-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              <h3 className="text-xl font-extrabold tracking-tight">Forces clés de la MUSACA</h3>
            </div>
            <ul className="space-y-3 text-xs text-neutral-800 font-medium">
              {forces.map((f, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-emerald-600 mt-1 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#f0dda1] bg-[#fff8c9]/45 p-8 space-y-6 minimal-card">
            <div className="flex items-center space-x-3 text-amber-950 border-b border-amber-200 pb-4">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
              <h3 className="text-xl font-extrabold tracking-tight">Défis majeurs</h3>
            </div>
            <ul className="space-y-3 text-xs text-neutral-800 font-medium">
              {defis.map((d, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-amber-600 mt-1 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 6. Réseaux & Synergies */}
        <div className="space-y-8 border-b border-neutral-200 pb-16">
          <div className="space-y-2">
            <span className="section-kicker">
              Ancrage Institutionnel & Technique
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#172015]">
              Réseaux & Synergies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 brand-panel border border-white/12 space-y-3">
              <h3 className="text-base font-bold text-[#f2d64b]">Centre Médical Évangélique (CME-NY)</h3>
              <p className="text-xs text-white/72 leading-relaxed">
                Accompagnement et suivi administratif continu des activités depuis l&apos;origine.
              </p>
            </div>

            <div className="p-6 brand-panel border border-white/12 space-y-3">
              <h3 className="text-base font-bold text-[#f2d64b]">AJEDEC</h3>
              <p className="text-xs text-white/72 leading-relaxed">
                Collaboration sur le développement communautaire et la mobilisation active des jeunes.
              </p>
            </div>

            <div className="p-6 brand-panel border border-white/12 space-y-3">
              <h3 className="text-base font-bold text-[#f2d64b]">PPSSP</h3>
              <p className="text-xs text-white/72 leading-relaxed">
                Partenariat technique en coaching, monitoring, formations et échanges d&apos;expériences.
              </p>
            </div>
          </div>
        </div>

        {/* 7. Cadre Administratif & Légal (Tableau) */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="section-kicker">
              Enregistrements & Conformité Legal RDC
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#172015]">
              Cadre Administratif ASBL
            </h2>
          </div>

          <div className="border border-[#dfe9dc] bg-white overflow-x-auto minimal-card">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#102017] text-white border-b border-[#203a29] uppercase font-black tracking-wider">
                <tr>
                  <th className="p-4 w-1/3">Indicateur Administratif</th>
                  <th className="p-4">Détails de Conformité en RDC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 font-medium">
                {legalInfo.map((item, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50">
                    <td className="p-4 font-bold text-[#172015] uppercase tracking-wider">{item.label}</td>
                    <td className="p-4 text-[#566153] font-mono">{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
