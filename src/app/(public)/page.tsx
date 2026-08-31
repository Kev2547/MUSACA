import React from "react";
import { HeroSection } from "@/components/public/home/hero-section";
import { DomainSection } from "@/components/public/home/domain-section";
import { NewsFeedSection } from "@/components/public/home/news-feed-section";
import { ProjectsSection } from "@/components/public/home/projects-section";
import { ImpactSection } from "@/components/public/home/impact-section";
import { PartnersSection } from "@/components/public/home/partners-section";
import { CtaSection } from "@/components/public/home/cta-section";
import { MOCK_POSTS, MOCK_PROJECTS, MOCK_PARTNERS } from "@/lib/data/mock-data";

export default function HomePage() {
  return (
    <div className="bg-white rounded-none">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Domaines d'intervention (Santé & Nutrition, WASH, Protection) */}
      <DomainSection />

      {/* 3. Dernières Actualités / Fil d'actualités */}
      <NewsFeedSection posts={MOCK_POSTS} />

      {/* 4. Projets & Actions de terrain */}
      <ProjectsSection projects={MOCK_PROJECTS} />

      {/* 5. Impact Communautaire */}
      <ImpactSection />

      {/* 6. Partenaires */}
      <PartnersSection partners={MOCK_PARTNERS} />

      {/* 7. Call To Action */}
      <CtaSection />
    </div>
  );
}
