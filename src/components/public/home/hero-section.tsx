import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex items-center bg-[#102017] text-white pt-28 pb-16 overflow-hidden border-b border-[#dfe9dc]">
      <div className="absolute inset-0 z-0 opacity-90 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover pointer-events-none"
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/92 via-[#102017]/70 to-[#102017]/18" />
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-12" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="max-w-2xl space-y-7">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
            Santé accessible, solidarité durable.
          </h1>

          <p className="max-w-xl text-base sm:text-lg text-white/82 leading-relaxed font-normal border-l-4 border-[#f2d64b] pl-4">
            MUSACA aide les familles de l&apos;Ituri et du Nord-Kivu à accéder aux soins grâce à une solidarité communautaire simple, locale et durable.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link href="/a-propos">
              <Button variant="accent" size="lg" className="w-full sm:w-auto shadow-lg flex items-center justify-center space-x-2">
                <span>Découvrir MUSACA</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#actions">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/70 hover:bg-white hover:text-[#102017] flex items-center justify-center">
                <span>Voir nos actions</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
