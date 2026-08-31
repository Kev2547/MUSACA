"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/a-propos" },
  { name: "Nos actions", href: "/#actions" },
  { name: "Actualités", href: "/actualites" },
  { name: "Projets", href: "/projets" },
  { name: "Galerie", href: "/galerie" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-transparent rounded-none",
        isScrolled
          ? "bg-neutral-900/95 backdrop-blur-md border-neutral-800 text-white shadow-xl py-3"
          : isHome
          ? "bg-gradient-to-b from-black/80 via-black/40 to-transparent text-white py-5"
          : "bg-neutral-900 text-white py-4 border-neutral-800"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo MUSACA */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-white p-1 border border-sky-400/40 text-white rounded-none flex items-center justify-center shrink-0">
              <img src="/logo.jpg" alt="Logo MUSACA" className="w-9 h-9 object-contain rounded-none" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-wider text-white uppercase font-sans">
                MUSACA
              </span>
              <span className="text-[9px] uppercase tracking-widest text-sky-300 font-semibold -mt-1">
                Mutuelle de Santé Canaan
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 text-xs uppercase tracking-widest font-semibold transition-colors rounded-none border-b-2",
                    isActive
                      ? "border-[#0284C7] text-sky-400 bg-white/5"
                      : "border-transparent text-neutral-200 hover:text-white hover:border-neutral-400 hover:bg-white/5"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA Button & Admin Link */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/contact"
              className="bg-[#0F4C81] hover:bg-[#0A365C] border border-[#0284C7] text-white px-4 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors rounded-none flex items-center space-x-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Nous Contacter</span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-neutral-700 bg-neutral-900 text-white rounded-none focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Rectangular Drawer Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-neutral-950 border-b-2 border-[#0F4C81] px-4 pt-4 pb-6 space-y-2 rounded-none mt-3 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 text-xs uppercase tracking-widest font-bold border-l-4 rounded-none transition-colors",
                  isActive
                    ? "border-[#0284C7] text-sky-400 bg-neutral-900"
                    : "border-transparent text-neutral-300 hover:bg-neutral-900 hover:text-white hover:border-neutral-500"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-neutral-800">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center block bg-[#0F4C81] text-white px-4 py-3 text-xs font-bold uppercase tracking-widest border border-sky-500 rounded-none"
            >
              Nous Contacter
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
