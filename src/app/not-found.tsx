import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, FileText, PhoneCall } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#fbfdf9] text-[#172015] px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full text-center space-y-8 bg-white border border-[#dfe9dc] p-8 sm:p-12 minimal-card">
        <div className="space-y-3">
          <span className="text-5xl sm:text-6xl font-black text-[#168238] block tracking-tighter">
            404
          </span>
          <span className="section-kicker block">Page introuvable</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172015]">
            Oups ! Cette page n&apos;existe pas ou a été déplacée.
          </h1>
          <p className="text-sm text-[#566153] leading-relaxed">
            Le lien que vous avez suivi est peut-être incorrect ou la page a changé d&apos;adresse.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-[#edf3ea]">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#168238] text-white hover:bg-[#0f6429] text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>Retour à l&apos;accueil</span>
          </Link>

          <Link
            href="/actualites"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-[#172015] hover:bg-[#edf8e7] border border-[#dfe9dc] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Actualités</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
