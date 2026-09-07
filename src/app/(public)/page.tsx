import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/public/home/hero-section";
import { DomainSection } from "@/components/public/home/domain-section";
import { NewsFeedSection } from "@/components/public/home/news-feed-section";
import { ProjectsSection } from "@/components/public/home/projects-section";
import { ParallaxVisionSection } from "@/components/public/home/parallax-vision-section";
import { ImpactSection } from "@/components/public/home/impact-section";
import { PartnersSection } from "@/components/public/home/partners-section";
import { CtaSection } from "@/components/public/home/cta-section";
import { MOCK_POSTS, MOCK_PROJECTS, MOCK_PARTNERS } from "@/lib/data/mock-data";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "MUSACA — Mutuelle de Santé Canaan | Assurance Maladie & Santé Communautaire en RDC",
  description:
    "Site officiel de la Mutuelle de Santé Canaan (MUSACA) à Bunia et Beni (RDC). Couverture santé solidaire, accès à l'eau potable (WASH) et protection des communautés vulnérables.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MUSACA — Mutuelle de Santé Canaan | RDC",
    description:
      "Découvrez la Mutuelle de Santé Canaan : assurance maladie solidaire, accès à l'eau potable (WASH) et protection des communautés vulnérables en RDC.",
    url: "/",
    type: "website",
    images: [{ url: "/logo.jpg", width: 800, height: 800, alt: "Logo MUSACA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MUSACA — Mutuelle de Santé Canaan | RDC",
    description:
      "Assurance maladie solidaire et programmes WASH à Bunia et Beni (RDC).",
    images: ["/logo.jpg"],
  },
};

export const revalidate = 0;


export default async function HomePage() {
  let posts = MOCK_POSTS;
  let projects = MOCK_PROJECTS;
  let partners = MOCK_PARTNERS;

  try {
    const [postsRes, projectsRes, partnersRes] = await Promise.all([
      supabase
        .from("posts")
        .select("*, category:categories(*), author:profiles(*)")
        .eq("status", "published")
        .order("published_at", { ascending: false }),
      supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("partners")
        .select("*")
        .eq("status", "active")
        .order("display_order", { ascending: true }),
    ]);

    if (postsRes.data && postsRes.data.length > 0) {
      posts = postsRes.data as any;
    }
    if (projectsRes.data && projectsRes.data.length > 0) {
      projects = projectsRes.data as any;
    }
    if (partnersRes.data && partnersRes.data.length > 0) {
      partners = partnersRes.data as any;
    }
  } catch (error) {
    console.error("Error fetching homepage dynamic data:", error);
  }

  return (
    <div className="bg-[#fbfdf9]">
      <HeroSection />
      <DomainSection />
      <NewsFeedSection posts={posts} />
      <ProjectsSection projects={projects} />
      <ParallaxVisionSection />
      <ImpactSection />
      <PartnersSection partners={partners} />
      <CtaSection />
    </div>
  );
}
