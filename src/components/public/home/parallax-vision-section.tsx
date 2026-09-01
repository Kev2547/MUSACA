"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartHandshake } from "lucide-react";

export function ParallaxVisionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // Only calculate if visible
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        setOffsetY((window.innerHeight - rect.top) * 0.15);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[55vh] flex items-center bg-[#102017] text-white overflow-hidden border-b border-[#2b4734]"
    >
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center will-change-transform scale-110"
        style={{
          backgroundImage: "url('/image3.jpg')",
          transform: `translateY(${offsetY - 30}px)`,
          transition: "transform 0.1s cubic-bezier(0,0,0.2,1)",
        }}
      />

      {/* Dark Gradient Overlay for Maximum Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/95 via-[#102017]/85 to-[#102017]/70 z-10" />
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center sm:text-left">
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 text-[#f2d64b] text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4" />
            Notre Raison d&apos;Être
          </div>

          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug text-white">
            « La santé ne doit plus être un luxe ou une cause d&apos;appauvrissement, mais un droit communautaire protégé par la solidarité de chacun. »
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-white/15">
            <div className="space-y-1 text-left">
              <div className="text-sm font-bold text-white">
                Direction Exécutive MUSACA
              </div>
              <div className="text-xs text-[#bdcdb9]">
                Bunia & Beni • République Démocratique du Congo
              </div>
            </div>

            <Link
              href="/a-propos"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#f2d64b] text-[#172015] hover:bg-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg self-start sm:self-auto"
            >
              <span>Découvrir notre histoire</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
