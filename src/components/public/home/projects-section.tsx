import React from "react";
import Link from "next/link";
import { FolderKanban, MapPin, ArrowRight } from "lucide-react";
import { Project } from "@/types/database";
import { Badge } from "@/components/ui/badge";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const featuredProjects = projects.slice(0, 2);

  return (
    <section className="py-20 lg:py-24 bg-[#102017] text-white border-b border-[#203a29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/12">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#f2d64b] mb-2">
              <FolderKanban className="w-4 h-4" />
              <span>Terrain</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Projets récents
            </h2>
          </div>

          <Link
            href="/projets"
            className="inline-flex items-center space-x-2 bg-[#f2d64b] hover:bg-[#e8ca32] border border-[#f2d64b] text-[#172015] px-5 py-2.5 text-xs font-bold transition-colors mt-4 md:mt-0"
          >
            <span>Tous les projets</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white/6 border border-white/12 overflow-hidden hover:border-[#f2d64b] transition-all flex flex-col justify-between group"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#193525]">
                <img
                  src={
                    proj.cover_image ||
                    "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=800&auto=format&fit=crop"
                  }
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="accent">{proj.domain}</Badge>
                </div>
                {proj.status === "ongoing" && (
                  <div className="absolute top-3 right-3">
                    <Badge variant="success">En cours</Badge>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-[11px] text-neutral-400 font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5 text-[#f2d64b]" />
                    <span>{proj.location || "Canaan, Haïti"}</span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-[#f2d64b] transition-colors">
                    <Link href={`/projets/${proj.slug}`}>{proj.title}</Link>
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                    {proj.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-900 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
                    Période: {proj.period || "En cours"}
                  </span>
                  <Link
                    href={`/projets/${proj.slug}`}
                    className="text-xs font-bold text-[#f2d64b] hover:text-white flex items-center space-x-1"
                  >
                    <span>Détails</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
