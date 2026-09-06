"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  FolderTree,
  FolderKanban,
  Image as ImageIcon,
  Handshake,
  MessageSquare,
  Mail,
  LogOut,
  UserCheck,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { supabase } from "@/lib/supabase";

const adminNavItems = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Publications", href: "/admin/publications", icon: Newspaper },
  { name: "Commentaires", href: "/admin/commentaires", icon: MessageSquare },
  { name: "Catégories", href: "/admin/categories", icon: FolderTree },
  { name: "Projets", href: "/admin/projets", icon: FolderKanban },
  { name: "Organes Dirigeants", href: "/admin/dirigeants", icon: UserCheck },
  { name: "Galerie & Médias", href: "/admin/galerie", icon: ImageIcon },
  { name: "Partenaires", href: "/admin/partenaires", icon: Handshake },
  { name: "Messages", href: "/admin/messages", icon: Mail },
];

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ isOpen = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      showToast("Vous avez été déconnecté.", "info");
      onClose?.();
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "w-64 bg-neutral-950 text-white border-r border-neutral-800 flex flex-col justify-between min-h-screen shrink-0 rounded-none z-50",
          "fixed top-0 bottom-0 left-0 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        )}
      >
        <div className="overflow-y-auto max-h-screen flex-1">
          {/* Header Logo */}
          <div className="p-5 sm:p-6 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-1 border border-sky-400/30 rounded-none shrink-0">
                <img src="/logo.jpg" alt="Logo MUSACA" className="w-8 h-8 object-contain rounded-none" />
              </div>
              <div>
                <span className="font-extrabold text-base sm:text-lg tracking-wider text-white uppercase block">
                  MUSACA ADMIN
                </span>
                <span className="text-[9px] uppercase tracking-widest text-sky-400 font-semibold block -mt-1">
                  Tableau de bord
                </span>
              </div>
            </div>

            {/* Mobile close button */}
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 text-neutral-400 hover:text-white rounded-none border border-neutral-800"
              title="Fermer le menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="p-3 sm:p-4 space-y-1">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onClose?.()}
                  className={cn(
                    "flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-wider font-bold transition-colors rounded-none border-l-4",
                    isActive
                      ? "bg-neutral-900 border-[#0284C7] text-sky-400"
                      : "border-transparent text-neutral-400 hover:bg-neutral-900 hover:text-white hover:border-neutral-700"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className="p-4 border-t border-neutral-800 shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-wider font-bold text-red-400 hover:bg-red-950/40 hover:text-red-300 border border-red-900/40 transition-colors rounded-none cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>
    </>
  );
}
