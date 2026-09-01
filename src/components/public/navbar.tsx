"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/a-propos" },
  { name: "Nos actions", href: "/actions" },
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
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-[#dfe9dc] text-[#172015] shadow-lg shadow-green-950/5 py-3"
          : isHome
          ? "bg-gradient-to-b from-[#102017]/90 via-[#102017]/55 to-transparent text-white py-5"
          : "bg-white text-[#172015] py-4 border-[#dfe9dc] shadow-sm shadow-green-950/5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo MUSACA */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-white p-1 border border-[#dfe9dc] shadow-sm shadow-green-950/10 flex items-center justify-center shrink-0">
              <Image src="/logo.jpg" alt="Logo MUSACA" width={40} height={40} className="w-10 h-10 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className={cn("font-extrabold text-xl tracking-wide", isScrolled || !isHome ? "text-[#168238]" : "text-white")}>
                MUSACA
              </span>
              <span className={cn("text-[9px] uppercase tracking-widest font-semibold -mt-1", isScrolled || !isHome ? "text-[#e01919]" : "text-[#f2d64b]")}>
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
                    "px-3 py-2 text-xs font-semibold transition-colors border-b-2",
                    isActive
                      ? "border-[#f2d64b] text-[#168238] bg-[#edf8e7]"
                      : isScrolled || !isHome
                      ? "border-transparent text-[#44503f] hover:text-[#168238] hover:border-[#b7dfae] hover:bg-[#edf8e7]"
                      : "border-transparent text-white/85 hover:text-white hover:border-[#f2d64b] hover:bg-white/10"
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
              className="bg-[#168238] hover:bg-[#0f6429] border border-[#168238] text-white px-4 py-2.5 text-xs font-bold transition-colors flex items-center space-x-2 shadow-sm shadow-green-900/10"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Nous Contacter</span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={cn(
                "p-2 border focus:outline-none transition-colors",
                isScrolled || !isHome
                  ? "border-[#dfe9dc] bg-white text-[#172015]"
                  : "border-white/25 bg-[#102017]/70 text-white"
              )}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Rectangular Drawer Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#dfe9dc] px-4 pt-4 pb-6 space-y-2 mt-3 animate-in slide-in-from-top duration-200 shadow-xl shadow-green-950/10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                    "block px-4 py-3 text-xs uppercase tracking-widest font-bold border-l-4 transition-colors",
                  isActive
                    ? "border-[#f2d64b] text-[#168238] bg-[#edf8e7]"
                    : "border-transparent text-[#44503f] hover:bg-[#edf8e7] hover:text-[#168238] hover:border-[#b7dfae]"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-[#dfe9dc]">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center block bg-[#168238] text-white px-4 py-3 text-xs font-bold border border-[#168238]"
            >
              Nous Contacter
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
