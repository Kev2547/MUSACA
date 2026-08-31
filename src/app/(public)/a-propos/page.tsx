import React from "react";
import {
  ShieldCheck,
  Target,
  HeartPulse,
  Droplets,
  Users,
  Building,
  CheckCircle2,
  AlertTriangle,
  Award,
  FileText,
  UserCheck,
  History,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_DIRIGEANTS } from "@/lib/data/mock-data";

export default function AProposPage() {
  const leadership = MOCK_DIRIGEANTS;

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
    <div className="bg-white text-neutral-900 min-h-screen pb-20 rounded-none">
      {/* Header Banner */}
      <div className="bg-neutral-950 text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b-4 border-[#0F4C81] relative overflow-hidden rounded-none">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image1.jpg" alt="À Propos MUSACA" className="w-full h-full object-cover rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white drop-shadow-md">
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
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
                Genèse & Ancrage (2 Avril 2008)
              </span>
              <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900">
                Une Réponse Communautaire aux Soins
              </h2>
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">
              Créée le <strong>2 avril 2008</strong> sous l&apos;initiative du <strong>Centre Médical Évangélique de Nyankunde (CME-NY)</strong>, en partenariat avec la Zone de Santé de Bunia et la communauté locale, la MUSACA répond au défi majeur de l&apos;inaccessibilité financière aux soins de qualité en République Démocratique du Congo.
            </p>
            <p className="text-sm text-neutral-700 leading-relaxed">
              Au fil de son extension, la MUSACA a impulsé la création des mutuelles de Nyankunde et Rwampara, tout en coordonnant la <strong>Fédération des Mutuelles de Santé de l&apos;Ituri (FEMUSI)</strong>.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-neutral-300 bg-neutral-950 p-8 text-white space-y-6 rounded-none">
              <div className="flex items-center space-x-3 text-sky-400 border-b border-neutral-800 pb-4">
                <Target className="w-6 h-6" />
                <h3 className="text-lg font-bold uppercase tracking-wider">Mission Principale</h3>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Promouvoir l&apos;accessibilité financière aux soins de santé de qualité pour toutes les couches de la population en RDC par la mutualisation solidaire.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 bg-neutral-900 border border-neutral-800 text-center rounded-none">
                  <span className="text-xs font-extrabold uppercase text-sky-400 block">Ituri & Nord-Kivu</span>
                  <span className="text-[10px] text-neutral-400">Bunia & Beni</span>
                </div>
                <div className="p-3 bg-neutral-900 border border-neutral-800 text-center rounded-none">
                  <span className="text-xs font-extrabold uppercase text-sky-400 block">Depuis 2008</span>
                  <span className="text-[10px] text-neutral-400">17+ Ans d&apos;engagement</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Mission & Objectifs Strategiques (Cards without border-l) */}
        <div className="space-y-10 border-b border-neutral-200 pb-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
              Objectifs Majeurs
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900">
              Nos Piliers d&apos;Action en RDC
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border border-neutral-300 rounded-none bg-white hover:border-[#0F4C81] transition-colors">
              <CardHeader className="space-y-2">
                <HeartPulse className="w-6 h-6 text-[#0F4C81]" />
                <CardTitle className="text-base">Assurance Maladie</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Implanter un mécanisme pérenne de couverture santé et de caisse d&apos;assistance mutuelle communautaire.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-neutral-300 rounded-none bg-white hover:border-[#0F4C81] transition-colors">
              <CardHeader className="space-y-2">
                <Droplets className="w-6 h-6 text-[#0F4C81]" />
                <CardTitle className="text-base">Prévention & WASH</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Renforcer les capacités contre les maladies hydriques, la malnutrition, les IST et le VIH/SIDA.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-neutral-300 rounded-none bg-white hover:border-[#0F4C81] transition-colors">
              <CardHeader className="space-y-2">
                <Users className="w-6 h-6 text-[#0F4C81]" />
                <CardTitle className="text-base">Plaidoyer & Voix</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Défendre auprès de l&apos;État et des bailleurs l&apos;accès prioritaire des ménages vulnérables aux soins.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-neutral-300 rounded-none bg-white hover:border-[#0F4C81] transition-colors">
              <CardHeader className="space-y-2">
                <Award className="w-6 h-6 text-[#0F4C81]" />
                <CardTitle className="text-base">Gouvernance Paritaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Garantir une gestion inclusive avec 53% de femmes au niveau du Comité Exécutif opérationnel.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 3. Direction & Leadership */}
        <div className="space-y-10 border-b border-neutral-200 pb-16">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
              Organes Dirigeants
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900">
              Direction & Gouvernance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadership.map((item, idx) => (
              <div
                key={idx}
                className="border border-neutral-300 bg-white p-8 rounded-none text-center space-y-5 hover:border-[#0F4C81] transition-colors flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="relative w-36 h-36 mx-auto">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-36 h-36 rounded-full object-cover object-center border-4 border-[#0F4C81] shadow-md"
                    />
                  </div>

                  <div>
                    <Badge variant="accent" className="mb-2 inline-block">{item.highlight}</Badge>
                    <h3 className="text-xl font-extrabold uppercase tracking-tight text-neutral-900">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-[#0F4C81] uppercase tracking-wider mt-1">
                      {item.role}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Organes & Parité Section (Cards without border-l) */}
          <div className="pt-8">
            <h3 className="text-lg font-black uppercase tracking-tight text-neutral-900 mb-6">
              Organes de Gestion & Parité Hommes / Femmes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {governance.map((gov, idx) => (
                <div key={idx} className="p-6 bg-neutral-50 border border-neutral-300 rounded-none space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-base font-bold uppercase text-neutral-900">{gov.title}</h4>
                    <Badge variant="primary">{gov.members}</Badge>
                  </div>
                  <p className="text-xs font-semibold text-neutral-700">{gov.split}</p>
                  <p className="text-[11px] text-neutral-500 uppercase font-bold tracking-wider">{gov.badge}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Partenariats Historiques (Timeline) */}
        <div className="space-y-10 border-b border-neutral-200 pb-16">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
              Historique des Appuis
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900">
              Partenariats Historiques (2010 - 2025)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {timelinePartners.map((item, idx) => (
              <div key={idx} className="p-6 border border-neutral-300 bg-white rounded-none space-y-3 hover:border-[#0F4C81] transition-colors">
                <span className="text-xs font-black uppercase tracking-widest text-sky-600 bg-sky-50 border border-sky-200 px-3 py-1 inline-block rounded-none">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight text-neutral-900">{item.partner}</h3>
                <p className="text-xs text-neutral-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Forces et Défis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-neutral-200 pb-16">
          <div className="border border-neutral-300 bg-emerald-50/40 p-8 rounded-none space-y-6">
            <div className="flex items-center space-x-3 text-emerald-900 border-b border-emerald-200 pb-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              <h3 className="text-xl font-black uppercase tracking-tight">Forces Clés de la MUSACA</h3>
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

          <div className="border border-neutral-300 bg-amber-50/40 p-8 rounded-none space-y-6">
            <div className="flex items-center space-x-3 text-amber-950 border-b border-amber-200 pb-4">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
              <h3 className="text-xl font-black uppercase tracking-tight">Défis Majeurs</h3>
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
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
              Ancrage Institutionnel & Technique
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900">
              Réseaux & Synergies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-950 text-white border border-neutral-800 rounded-none space-y-3">
              <h3 className="text-base font-bold uppercase text-sky-400">Centre Médical Évangélique (CME-NY)</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Accompagnement et suivi administratif continu des activités depuis l&apos;origine.
              </p>
            </div>

            <div className="p-6 bg-neutral-950 text-white border border-neutral-800 rounded-none space-y-3">
              <h3 className="text-base font-bold uppercase text-sky-400">AJEDEC</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Collaboration sur le développement communautaire et la mobilisation active des jeunes.
              </p>
            </div>

            <div className="p-6 bg-neutral-950 text-white border border-neutral-800 rounded-none space-y-3">
              <h3 className="text-base font-bold uppercase text-sky-400">PPSSP</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Partenariat technique en coaching, monitoring, formations et échanges d&apos;expériences.
              </p>
            </div>
          </div>
        </div>

        {/* 7. Cadre Administratif & Légal (Tableau) */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
              Enregistrements & Conformité Legal RDC
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900">
              Cadre Administratif ASBL
            </h2>
          </div>

          <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-950 text-white border-b border-neutral-800 uppercase font-black tracking-wider">
                <tr>
                  <th className="p-4 w-1/3">Indicateur Administratif</th>
                  <th className="p-4">Détails de Conformité en RDC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 font-medium">
                {legalInfo.map((item, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50">
                    <td className="p-4 font-bold text-neutral-900 uppercase tracking-wider">{item.label}</td>
                    <td className="p-4 text-neutral-700 font-mono">{item.detail}</td>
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
