import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#102017] text-white border-t border-[#203a29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="bg-white p-1.5 border border-white/20 shrink-0">
                <Image src="/logo.jpg" alt="Logo MUSACA" width={40} height={40} className="w-10 h-10 object-contain" />
              </span>
              <span>
                <span className="block text-lg font-extrabold tracking-wide text-white">MUSACA</span>
                <span className="block text-[10px] uppercase tracking-widest text-[#f2d64b] font-semibold">
                  Mutuelle de Santé Canaan
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm text-white/64 leading-relaxed">
              Organisation communautaire de santé active en Ituri et au Nord-Kivu depuis 2008.
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#f2d64b]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-white/68">
              <li><Link href="/" className="hover:text-[#f2d64b] transition-colors">Accueil</Link></li>
              <li><Link href="/actions" className="hover:text-[#f2d64b] transition-colors">Nos actions</Link></li>
              <li><Link href="/a-propos" className="hover:text-[#f2d64b] transition-colors">À propos</Link></li>
              <li><Link href="/actualites" className="hover:text-[#f2d64b] transition-colors">Actualités</Link></li>
              <li><Link href="/projets" className="hover:text-[#f2d64b] transition-colors">Projets</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#f2d64b]">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/68">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#f2d64b] shrink-0 mt-0.5" />
                <span>N°1437 Av. de l&apos;OUA, Q. YAMBI YAYA, Bunia, RDC</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#f2d64b] shrink-0" />
                <span>+243 814778555 / +243 999 368 807</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#f2d64b] shrink-0 mt-0.5" />
                <span>mutuellemusaca@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-xs text-white/42">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2008 - {new Date().getFullYear()} MUSACA ASBL. Tous droits réservés. Bunia & Beni, RDC.</p>
          <p>
            Agrément N° 22/METPS/SGPS/DIV.PRO/IT/011/2023
          </p>
        </div>
      </div>

      {/* Giant Gucci-Style Luxury Brand Typography Signature */}
      <div className="w-full bg-[#08120c] py-10 sm:py-16 border-t border-white/10 text-center overflow-hidden select-none">
        <div className="max-w-[100vw] overflow-hidden px-2">
          <h2
            className="text-[12vw] sm:text-[13.5vw] text-white/90 leading-none uppercase font-normal tracking-[0.25em] pl-[0.25em] whitespace-nowrap"
            style={{ fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif" }}
          >
            MUSACA
          </h2>
        </div>
      </div>
    </footer>
  );
}
