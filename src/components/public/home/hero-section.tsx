import React from "react";
import Link from "next/link";
import { ArrowRight, HeartPulse, Droplets, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-neutral-950 text-white pt-24 pb-16 overflow-hidden rounded-none border-b-4 border-[#0F4C81]">
      {/* Editorial Background Video with Overlay */}
      <div className="absolute inset-0 z-0 opacity-85 overflow-hidden rounded-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover rounded-none pointer-events-none"
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="max-w-3xl space-y-8">
          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.08] text-white">
            Garantir la santé, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-[#0284C7] to-[#0F4C81]">
              protéger nos communautés
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal border-l-4 border-[#0284C7] pl-4">
            Fondée le 2 avril 2008, la MUSACA œuvre en RDC (Ituri et Nord-Kivu, Bunia et Beni) pour rendre la santé de qualité financièrement accessible grâce à l&apos;assurance maladie communautaire, aux programmes WASH et au plaidoyer social.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link href="/actualites">
              <Button variant="accent" size="lg" className="w-full sm:w-auto shadow-lg flex items-center justify-center space-x-2">
                <span>Fil d&apos;actualités & Médias</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/a-propos">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-neutral-950 flex items-center justify-center">
                <span>Découvrir notre organisation</span>
              </Button>
            </Link>
          </div>

          {/* Quick Domain Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-neutral-800">
            <div className="flex items-center space-x-3 p-3 bg-neutral-900/80 border border-neutral-800 rounded-none">
              <HeartPulse className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Santé & Nutrition</p>
                <p className="text-[10px] text-neutral-400">Assurance maladie</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-neutral-900/80 border border-neutral-800 rounded-none">
              <Droplets className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Eau & WASH</p>
                <p className="text-[10px] text-neutral-400">Santé publique & Hygiène</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-neutral-900/80 border border-neutral-800 rounded-none">
              <Users className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Protection Sociale</p>
                <p className="text-[10px] text-neutral-400">Plaidoyer & 53% Femmes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
