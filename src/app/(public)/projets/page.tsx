import React from "react";
import Link from "next/link";
import { FolderKanban, MapPin, Calendar, ArrowRight } from "lucide-react";
import { MOCK_PROJECTS } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";

export default function ProjetsPage() {
  return (
    <div className="bg-white text-neutral-900 min-h-screen pb-20 rounded-none">
      {/* Banner */}
      <div className="bg-neutral-950 text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b-4 border-[#0F4C81] relative overflow-hidden rounded-none">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image4.jpg" alt="Projets MUSACA" className="w-full h-full object-cover rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white drop-shadow-md">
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
          {MOCK_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="border border-neutral-300 bg-white rounded-none overflow-hidden hover:border-[#0F4C81] hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div className="relative h-60 w-full overflow-hidden bg-neutral-100">
                <img
                  src={
                    project.cover_image ||
                    "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=800&auto=format&fit=crop"
                  }
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-none"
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
                      <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>{project.location || "Canaan, Haïti"}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>{project.period || "2026"}</span>
                    </span>
                  </div>

                  <h2 className="text-xl font-bold uppercase tracking-tight text-neutral-900 group-hover:text-[#0F4C81] transition-colors leading-snug">
                    <Link href={`/projets/${project.slug}`}>{project.title}</Link>
                  </h2>

                  <p className="text-xs text-neutral-600 leading-relaxed">{project.summary}</p>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                  <Link
                    href={`/projets/${project.slug}`}
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#0F4C81] hover:text-[#0A365C]"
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
