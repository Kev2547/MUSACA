import React from "react";
import Link from "next/link";
import { Shield, Mail, Phone, MapPin, ArrowRight, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white border-t-4 border-[#0F4C81] rounded-none">
      {/* Top Banner */}
      <div className="border-b border-neutral-800 py-8 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="bg-white p-1.5 border border-sky-400/30 rounded-none shrink-0">
              <img src="/logo.jpg" alt="Logo MUSACA" className="w-10 h-10 object-contain rounded-none" />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-wider text-white">
                MUTUELLE DE SANTÉ CANAAN (MUSACA)
              </h3>
              <p className="text-xs text-neutral-400 font-medium">
                ASBL • Organisation communautaire de santé en RDC (Ituri et Nord-Kivu) • Depuis 2008
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="bg-[#0F4C81] hover:bg-[#0A365C] border border-[#0284C7] text-white px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors rounded-none flex items-center space-x-2 shrink-0"
          >
            <span>Nous Contacter</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Col 1: About */}
        <div className="space-y-4">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-sky-400">
            À propos de MUSACA
          </h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Créée le 2 avril 2008 sous l&apos;initiative du Centre Médical Évangélique de Nyankunde, la MUSACA œuvre pour l&apos;accessibilité financière aux soins de santé de qualité pour toutes les couches de la population en RDC.
          </p>
          <div className="pt-2">
            <Link
              href="/a-propos"
              className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400 hover:text-white transition-colors"
            >
              <span>Vision & Governance (53% Femmes)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="space-y-4">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-sky-400">
            Navigation Institutionnelle
          </h4>
          <ul className="space-y-2 text-xs uppercase tracking-wider font-medium text-neutral-300">
            <li>
              <Link href="/" className="hover:text-sky-400 transition-colors">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/a-propos" className="hover:text-sky-400 transition-colors">
                À propos & Gouvernance
              </Link>
            </li>
            <li>
              <Link href="/actualites" className="hover:text-sky-400 transition-colors">
                Fil d&apos;actualités & Médias
              </Link>
            </li>
            <li>
              <Link href="/projets" className="hover:text-sky-400 transition-colors">
                Projets & Réalisations
              </Link>
            </li>
            <li>
              <Link href="/galerie" className="hover:text-sky-400 transition-colors">
                Photothèque & Galerie
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sky-400 transition-colors">
                Contact & Administration
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Domaines d'intervention */}
        <div className="space-y-4">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-sky-400">
            Axes Stratégiques
          </h4>
          <ul className="space-y-3 text-xs text-neutral-300">
            <li className="p-3 bg-neutral-900 border border-neutral-800 rounded-none">
              <span className="font-bold text-white block uppercase tracking-wider">
                Santé & Nutrition
              </span>
              <span className="text-[11px] text-neutral-400">
                Assurance maladie communautaire & mutuelles.
              </span>
            </li>
            <li className="p-3 bg-neutral-900 border border-neutral-800 rounded-none">
              <span className="font-bold text-white block uppercase tracking-wider">
                Eau, Hygiène & WASH
              </span>
              <span className="text-[11px] text-neutral-400">
                Lutte contre les maladies hydriques, IST et VIH.
              </span>
            </li>
            <li className="p-3 bg-neutral-900 border border-neutral-800 rounded-none">
              <span className="font-bold text-white block uppercase tracking-wider">
                Mobilisation & Protection
              </span>
              <span className="text-[11px] text-neutral-400">
                Plaidoyer & Voix des Sans-Voix en Ituri / Nord-Kivu.
              </span>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact & Admin */}
        <div className="space-y-4">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-sky-400">
            Siège Social & Contact
          </h4>
          <ul className="space-y-3 text-xs text-neutral-400">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
              <span>N°1437 Av. de l&apos;OUA, Q. YAMBI YAYA, Bunia, RDC</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-[#0284C7] shrink-0" />
              <span>+243 814778555 / +243 999 368 807</span>
            </li>
            <li className="flex items-start space-x-3">
              <Mail className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span>mutuellemusaca@gmail.com</span>
                <span>medampianag@gmail.com</span>
              </div>
            </li>
          </ul>

          <div className="pt-4 border-t border-neutral-800">
            <Link
              href="/admin/login"
              className="inline-flex items-center space-x-2 text-[11px] font-bold uppercase tracking-widest text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 px-3 py-2 rounded-none transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-amber-500" />
              <span>Espace Administrateur</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-900 bg-black py-6 text-center text-xs text-neutral-500 uppercase tracking-widest">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2008 - {new Date().getFullYear()} MUSACA ASBL. Tous droits réservés. Bunia & Beni, RDC.</p>
          <p className="text-[10px] text-neutral-600">
            Agrément N° 22/METPS/SGPS/DIV.PRO/IT/011/2023
          </p>
        </div>
      </div>
    </footer>
  );
}
