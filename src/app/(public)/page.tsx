import React from "react";
import { HeroSection } from "@/components/public/home/hero-section";
import { DomainSection } from "@/components/public/home/domain-section";
import { NewsFeedSection } from "@/components/public/home/news-feed-section";
import { ProjectsSection } from "@/components/public/home/projects-section";
import { ParallaxVisionSection } from "@/components/public/home/parallax-vision-section";
import { ImpactSection } from "@/components/public/home/impact-section";
import { PartnersSection } from "@/components/public/home/partners-section";
import { CtaSection } from "@/components/public/home/cta-section";
import { MOCK_POSTS, MOCK_PROJECTS, MOCK_PARTNERS } from "@/lib/data/mock-data";

export default function HomePage() {
  return (
    <div className="bg-[#fbfdf9]">
      <HeroSection />
      <DomainSection />
      <NewsFeedSection posts={MOCK_POSTS} />
      <ProjectsSection projects={MOCK_PROJECTS} />
      <ParallaxVisionSection />
      <ImpactSection />
      <PartnersSection partners={MOCK_PARTNERS} />
      <CtaSection />
    </div>
  );
}
