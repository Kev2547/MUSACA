import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#0F4C81] via-[#0A365C] to-neutral-950 text-white rounded-none border-b border-neutral-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 bg-neutral-950/40 p-8 sm:p-12 border border-sky-400/20 rounded-none backdrop-blur-xs">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-300 block">
              Engagement & Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-tight">
              Soutenez ou Rejoignez la Mutuelle de Santé Canaan
            </h2>
            <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-normal">
              Que vous souhaitiez en savoir plus sur nos programmes, proposer un partenariat ou contacter notre équipe d&apos;administration, nous sommes à votre écoute.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="accent" size="lg" className="w-full flex items-center justify-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Nous Contacter</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/a-propos" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full text-white border-white hover:bg-white hover:text-neutral-950 flex items-center justify-center space-x-2">
                <PhoneCall className="w-4 h-4" />
                <span>En Savoir Plus</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
