"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HeartPulse,
  Droplets,
  Shield,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";

interface DomainItem {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  shortDescription: string;
  fullDescription: string[];
  keyActions: string[];
  statHighlight: string;
  statLabel: string;
  link: string;
}

export function DomainSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDomain, setSelectedDomain] = useState<DomainItem | null>(null);

  const domains: DomainItem[] = [
    {
      id: "soigner",
      stepNumber: "01",
      title: "Soigner",
      subtitle: "Santé, nutrition & couverture médicale",
      category: "Santé Communautaire",
      icon: HeartPulse,
      image: "/image2.jpg",
      shortDescription:
        "Faciliter l'accès aux soins de santé de qualité pour chaque famille grâce à un système mutualiste solidaire et au remboursement direct des prestations.",
      fullDescription: [
        "Face aux coûts médicaux imprévus qui constituent le premier facteur d'appauvrissement des ménages en Ituri et au Nord-Kivu, la MUSACA garantit une couverture santé accessible à tous.",
        "Grâce aux cotisations mutualisées et aux conventions signées avec les hôpitaux et centres de santé de référence, les bénéficiaires sont soignés sans barrière financière préalable via le mécanisme du tiers-payant."
      ],
      keyActions: [
        "Assurance maladie solidaire sans exclusion",
        "Remboursement direct auprès des formations sanitaires conventionnées",
        "Prévention nutritionnelle et santé maternelle & infantile",
        "Prise en charge des soins d'urgence et consultations spécialisées"
      ],
      statHighlight: "75%+",
      statLabel: "Prise en charge moyenne des soins conventionnés",
      link: "/a-propos#sante",
    },
    {
      id: "prevenir",
      stepNumber: "02",
      title: "Prévenir",
      subtitle: "Eau, hygiène & assainissement (WASH)",
      category: "Prévention & WASH",
      icon: Droplets,
      image: "/image4.jpg",
      shortDescription:
        "Lutter en amont contre les maladies hydriques et les épidémies par des actions de sensibilisation, d'assainissement et la formation de relais locaux.",
      fullDescription: [
        "Mieux vaut prévenir que guérir : la MUSACA mène des campagnes de terrain pour éliminer les causes évitables de morbidité au sein des communautés urbaines et rurales.",
        "Des kits d'assainissement d'eau sont distribués aux ménages vulnérables, complétés par des ateliers réguliers d'hygiène publique et de prévention des maladies hydriques (choléra, fièvres typhoïdes) et du VIH/SIDA."
      ],
      keyActions: [
        "Sensibilisation continue contre le choléra et les maladies hydriques",
        "Distribution de kits d'assainissement et purification d'eau",
        "Formation continue des relais communautaires de quartier",
        "Campagnes d'information sur la santé reproductive et les IST"
      ],
      statHighlight: "100%",
      statLabel: "Engagement préventif au cœur des quartiers",
      link: "/a-propos#wash",
    },
    {
      id: "proteger",
      stepNumber: "03",
      title: "Protéger",
      subtitle: "Mobilisation sociale & gouvernance locale",
      category: "Protection Sociale",
      icon: Shield,
      image: "/image6.jpg",
      shortDescription:
        "Porter la voix des populations vulnérables, défendre le droit fondamental à la santé et promouvoir une gouvernance participative et paritaire.",
      fullDescription: [
        "La MUSACA se mobilise activement pour que les populations les plus fragiles, notamment les déplacés et ménages démunis, ne soient pas exclues des systèmes de protection sociale de base.",
        "À travers notre plaidoyer auprès des autorités provinciales, nationales et des partenaires internationaux, nous travaillons à la pérennisation d'une couverture universelle équitable et inclusive."
      ],
      keyActions: [
        "Plaidoyer institutionnel au niveau provincial et national",
        "Soutien direct aux ménages défavorisés et personnes vulnérables",
        "Gouvernance transparente et inclusive (53% de femmes au directoire)",
        "Coordination stratégique au sein de la FEMUSI"
      ],
      statHighlight: "53%",
      statLabel: "Représentation des femmes dans les instances",
      link: "/a-propos#protection",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollableDistance = el.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      // Calculate progress between 0 and 1
      const rawProgress = -rect.top / scrollableDistance;
      const progress = Math.min(Math.max(rawProgress, 0), 0.999);
      
      const newIndex = Math.floor(progress * domains.length);
      setActiveIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [domains.length]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedDomain) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedDomain]);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedDomain(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const jumpToStep = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    const targetY = el.offsetTop + (index / domains.length) * scrollableDistance + 10;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const activeDomain = domains[activeIndex];

  return (
    <>
      {/* Outer container creating the scroll distance for parallax lock */}
      <section
        id="actions"
        ref={containerRef}
        className="relative h-[300vh] bg-[#fbfdf9] text-[#172015] border-b border-[#dfe9dc]"
      >
        {/* Sticky Fixed Screen Viewport */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8 py-10">
          <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

          <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col justify-between h-full max-h-[850px] py-4">
            
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[#dfe9dc]/80">
              <div className="space-y-1">
                <span className="section-kicker block">Une mission, trois gestes</span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#172015]">
                  Notre action au quotidien
                </h2>
              </div>
              
              {/* Step Indicators */}
              <div className="flex items-center gap-2">
                {domains.map((domain, index) => {
                  const isCurrent = activeIndex === index;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => jumpToStep(index)}
                      className={`h-9 px-3.5 flex items-center gap-2 text-xs font-bold transition-all border ${
                        isCurrent
                          ? "bg-[#168238] text-white border-[#168238] shadow-sm"
                          : "bg-white text-[#566153] border-[#dfe9dc] hover:border-[#168238] hover:text-[#168238]"
                      }`}
                    >
                      <span className={isCurrent ? "text-[#f2d64b]" : "text-[#82927e]"}>
                        {domain.stepNumber}
                      </span>
                      <span className="hidden md:inline">{domain.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Parallax Card Display Area */}
            <div className="relative w-full my-auto py-4 flex items-center justify-center">
              {domains.map((domain, index) => {
                const Icon = domain.icon;
                const isCurrent = activeIndex === index;
                const isPast = activeIndex > index;
                const isFuture = activeIndex < index;

                return (
                  <article
                    key={domain.id}
                    className={`w-full max-w-4xl bg-white border border-[#dfe9dc] minimal-card transition-all duration-700 ease-out ${
                      isCurrent
                        ? "relative opacity-100 scale-100 translate-y-0 z-20 pointer-events-auto shadow-2xl"
                        : isPast
                        ? "absolute opacity-0 scale-95 -translate-y-8 z-10 pointer-events-none"
                        : "absolute opacity-0 scale-95 translate-y-8 z-0 pointer-events-none"
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px] sm:min-h-[420px]">
                      
                      {/* Card Image */}
                      <div className="md:col-span-6 relative min-h-[220px] md:min-h-full overflow-hidden bg-[#102017]">
                        <Image
                          src={domain.image}
                          alt={domain.subtitle}
                          fill
                          priority
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#102017]/80 via-[#102017]/20 to-transparent" />
                        
                        <div className="absolute top-4 left-4 flex items-center gap-2">
                          <div className="w-9 h-9 bg-[#f2d64b] text-[#172015] flex items-center justify-center font-bold">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="bg-[#102017]/80 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1">
                            {domain.category}
                          </span>
                        </div>

                        <span className="absolute bottom-4 left-4 text-xs font-black tracking-widest text-[#f2d64b]">
                          {domain.stepNumber} / 03
                        </span>
                      </div>

                      {/* Card Content (Light & uncluttered) */}
                      <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#168238] block">
                            {domain.subtitle}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-black text-[#172015] tracking-tight">
                            {domain.title}
                          </h3>
                          <p className="text-sm sm:text-base text-[#566153] leading-relaxed">
                            {domain.shortDescription}
                          </p>
                        </div>

                        {/* Read More Button -> Opens Modal */}
                        <div className="pt-4 border-t border-[#edf3ea] flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedDomain(domain)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#168238] text-white hover:bg-[#0f6429] text-xs font-bold transition-colors cursor-pointer group"
                          >
                            <span>Lire plus</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </button>

                          <span className="text-xs font-semibold text-[#82927e]">
                            Découvrir les actions
                          </span>
                        </div>

                      </div>

                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Progress Bar */}
            <div className="w-full bg-[#dfe9dc] h-1 rounded-full overflow-hidden mt-2">
              <div
                className="bg-[#168238] h-full transition-all duration-300 ease-out"
                style={{ width: `${((activeIndex + 1) / domains.length) * 100}%` }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* Details Modal */}
      {selectedDomain && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedDomain(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white border border-[#dfe9dc] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedDomain(null)}
              className="absolute top-5 right-5 p-2 text-[#566153] hover:text-[#172015] hover:bg-[#f1f6ee] transition-colors border border-[#dfe9dc]"
              aria-label="Fermer la fenêtre"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 mb-6 pr-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#168238] block">
                Étape {selectedDomain.stepNumber} • {selectedDomain.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#172015]">
                {selectedDomain.title}
              </h3>
              <p className="text-sm font-semibold text-[#566153]">
                {selectedDomain.subtitle}
              </p>
            </div>

            {/* Modal Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden mb-6 bg-[#102017]">
              <Image
                src={selectedDomain.image}
                alt={selectedDomain.title}
                fill
                sizes="(min-width: 640px) 600px, 100vw"
                className="object-cover"
              />
            </div>

            {/* Modal Full Content */}
            <div className="space-y-4 mb-6 text-sm text-[#44503f] leading-relaxed">
              {selectedDomain.fullDescription.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Key Actions List */}
            <div className="mb-6 p-4 bg-[#fbfdf9] border border-[#e7eee5] space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#172015] block">
                Actions & prestations déployées :
              </span>
              {selectedDomain.keyActions.map((action, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#44503f]">
                  <CheckCircle2 className="w-4 h-4 text-[#168238] shrink-0 mt-0.5" />
                  <span>{action}</span>
                </div>
              ))}
            </div>

            {/* Key Stat Box */}
            <div className="flex items-center justify-between p-3.5 bg-[#edf8e7] border border-[#cfe8c9] mb-6">
              <div>
                <div className="text-xl font-black text-[#168238]">
                  {selectedDomain.statHighlight}
                </div>
                <div className="text-xs text-[#566153]">
                  {selectedDomain.statLabel}
                </div>
              </div>
              <span className="text-xs font-bold text-[#168238] uppercase tracking-wider">
                Impact garanti
              </span>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#edf3ea]">
              <Link
                href={selectedDomain.link}
                onClick={() => setSelectedDomain(null)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#168238] text-white hover:bg-[#0f6429] text-xs font-bold transition-colors"
              >
                <span>En savoir plus sur cet axe</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => setSelectedDomain(null)}
                className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-[#566153] hover:text-[#172015] transition-colors"
              >
                Fermer
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
