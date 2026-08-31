import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Calendar, CheckCircle2, ShieldCheck, Mail } from "lucide-react";
import { MOCK_PROJECTS } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = MOCK_PROJECTS.find((p) => p.slug === slug) || MOCK_PROJECTS[0];

  if (!project) {
    notFound();
  }

  return (
    <article className="bg-white text-neutral-900 min-h-screen pb-20 rounded-none">
      {/* Header Banner */}
      <div className="bg-neutral-950 text-white pt-32 sm:pt-40 pb-20 sm:pb-28 min-h-[46vh] flex items-center border-b-4 border-[#0F4C81] relative overflow-hidden rounded-none">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image5.jpg" alt="Projet MUSACA" className="w-full h-full object-cover rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 w-full">
          <Link
            href="/projets"
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-sky-400 hover:text-white transition-colors bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-none"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à la liste des projets</span>
          </Link>

          <div className="space-y-3">
            <Badge variant="accent">{project.domain}</Badge>
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              {project.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-300 uppercase tracking-wider font-semibold pt-4 border-t border-neutral-800">
            <span className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#0284C7]" />
              <span>Localisation: {project.location || "Canaan, Haïti"}</span>
            </span>
            <span className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-[#0284C7]" />
              <span>Période: {project.period || "2026"}</span>
            </span>
            <Badge variant="success">Statut: En cours</Badge>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="border border-neutral-300 bg-neutral-100 rounded-none overflow-hidden">
          <img
            src={
              project.cover_image ||
              "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=1200&auto=format&fit=crop"
            }
            alt={project.title}
            className="w-full h-auto max-h-[500px] object-cover rounded-none"
          />
        </div>

        <div className="p-6 bg-neutral-50 border border-neutral-300 rounded-none space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            Objectif général du projet
          </span>
          <p className="text-base text-neutral-800 font-medium leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div className="prose prose-neutral max-w-none prose-headings:uppercase prose-headings:font-black prose-h2:text-2xl prose-p:text-neutral-700">
          <h2>Contexte & Modalités d&apos;Exécution</h2>
          <p>{project.content}</p>
          <p>
            Les équipes de la Mutuelle de Santé Canaan (MUSACA) travaillent conjointement avec les comités de quartier pour assurer un suivi quotidien des réalisations et un accès équitable des bénéficiaires aux infrastructures.
          </p>
        </div>

        <div className="border border-neutral-300 p-8 bg-neutral-950 text-white rounded-none space-y-4">
          <div className="flex items-center space-x-3 text-sky-400">
            <ShieldCheck className="w-6 h-6" />
            <h3 className="text-lg font-bold uppercase tracking-wider">Participer ou Soutenir ce projet</h3>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed">
            Pour en savoir plus sur ce projet ou nouer un partenariat avec la MUSACA, vous pouvez contacter le secrétariat administratif.
          </p>
          <Link href="/contact" className="inline-block pt-2">
            <Button variant="accent" size="md">
              <Mail className="w-4 h-4 mr-2" />
              <span>Contacter les responsables de projet</span>
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
