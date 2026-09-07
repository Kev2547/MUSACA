import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Calendar, ShieldCheck, Mail } from "lucide-react";
import { MOCK_PROJECTS } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://musaca.org";

async function getProject(slug: string) {
  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!error && data) {
      return data;
    }
  } catch {}
  return MOCK_PROJECTS.find((p) => p.slug === slug) || null;
}

export async function generateStaticParams() {
  try {
    const { data } = await supabase.from("projects").select("slug");
    if (data && data.length > 0) {
      return data.map((p) => ({ slug: p.slug }));
    }
  } catch {}
  return MOCK_PROJECTS.map((proj) => ({
    slug: proj.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return { title: "Projet non trouvé" };
  }

  const coverImage = project.cover_image || `${siteUrl}/image5.jpg`;

  return {
    title: `${project.title}`,
    description: project.summary,
    alternates: {
      canonical: `/projets/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projets/${project.slug}`,
      type: "website",
      images: [{ url: coverImage, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [coverImage],
    },
  };
}

export const dynamicParams = true;
export const revalidate = 0;

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projets",
        item: `${siteUrl}/projets`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}/projets/${project.slug}`,
      },
    ],
  };

  return (
    <article className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <div className="bg-[#102017] text-white pt-32 sm:pt-40 pb-20 sm:pb-28 min-h-[46vh] flex items-center border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image5.jpg" alt="Projet MUSACA" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/88 via-[#102017]/58 to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 w-full">
          <Link
            href="/projets"
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#f2d64b] hover:text-white transition-colors bg-white/8 border border-white/12 px-3 py-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à la liste des projets</span>
          </Link>

          <div className="space-y-3">
            <Badge variant="accent">{project.domain}</Badge>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {project.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-300 uppercase tracking-wider font-semibold pt-4 border-t border-neutral-800">
            <span className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#f2d64b]" />
              <span>Localisation: {project.location || "Ituri, RDC"}</span>
            </span>
            <span className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-[#f2d64b]" />
              <span>Période: {project.period || "En cours"}</span>
            </span>
            <Badge variant="success">Statut: En cours</Badge>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="border border-[#dfe9dc] bg-[#f1f6ee] overflow-hidden minimal-card">
          <img
            src={
              project.cover_image ||
              "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=1200&auto=format&fit=crop"
            }
            alt={project.title}
            className="w-full h-auto max-h-[500px] object-cover"
          />
        </div>

        <div className="p-6 bg-white border border-[#dfe9dc] space-y-2 minimal-card">
          <span className="section-kicker">
            Objectif général du projet
          </span>
          <p className="text-base text-[#44503f] font-medium leading-relaxed">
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

        <div className="border border-white/12 p-8 brand-panel text-white space-y-4">
          <div className="flex items-center space-x-3 text-[#f2d64b]">
            <ShieldCheck className="w-6 h-6" />
            <h3 className="text-lg font-bold tracking-wider">Participer ou Soutenir ce projet</h3>
          </div>
          <p className="text-xs text-white/72 leading-relaxed">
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
