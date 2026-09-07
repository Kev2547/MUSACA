import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { MOCK_PROJECTS } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Nos Projets — Couverture Santé, WASH & Développement",
  description:
    "Découvrez les projets d'assurance maladie, d'accès à l'eau potable (WASH) et d'appui aux vulnérables portés par la MUSACA à Bunia, Beni et dans toute la province de l'Ituri.",
  alternates: {
    canonical: "/projets",
  },
  openGraph: {
    title: "Nos Projets — MUSACA Mutuelle de Santé Canaan",
    description:
      "Programmes d'assurance maladie, projets WASH et initiatives de protection sociale en RDC.",
    url: "/projets",
    type: "website",
    images: [{ url: "/image4.jpg", width: 1200, height: 630, alt: "Projets MUSACA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Projets — MUSACA",
    description:
      "Aperçu des programmes et projets d'impact de la Mutuelle de Santé Canaan en RDC.",
    images: ["/image4.jpg"],
  },
};

export const revalidate = 0;


export default async function ProjetsPage() {
  let projects = MOCK_PROJECTS;

  try {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (data && data.length > 0) {
      projects = data as any;
    }
  } catch (error) {
    console.error("Error fetching projects:", error);
  }

  return (
    <div className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      <div className="bg-[#102017] text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image4.jpg" alt="Projets MUSACA" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/88 via-[#102017]/58 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
              Nos Projets Institutionnels
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed drop-shadow-sm">
              Découvrez les programmes d&apos;intervention menés par la MUSACA en matière de santé, d&apos;accès à l&apos;eau et de soutien communautaire.
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="border border-[#dfe9dc] bg-white overflow-hidden hover:border-[#168238] transition-all flex flex-col justify-between group minimal-card"
            >
              <div className="relative h-60 w-full overflow-hidden bg-neutral-100">
                <img
                  src={
                    project.cover_image ||
                    "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=800&auto=format&fit=crop"
                  }
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="primary">{project.domain}</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="success">Projet Actif</Badge>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-[#168238]" />
                      <span>{project.location || "Canaan, Haïti"}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#168238]" />
                      <span>{project.period || "2026"}</span>
                    </span>
                  </div>

                  <h2 className="text-xl font-bold tracking-tight text-[#172015] group-hover:text-[#168238] transition-colors leading-snug">
                    <Link href={`/projets/${project.slug}`}>{project.title}</Link>
                  </h2>

                  <p className="text-xs text-[#566153] leading-relaxed">{project.summary}</p>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                  <Link
                    href={`/projets/${project.slug}`}
                    className="inline-flex items-center space-x-2 text-xs font-bold text-[#168238] hover:text-[#0f6429]"
                  >
                    <span>Consulter le projet</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
