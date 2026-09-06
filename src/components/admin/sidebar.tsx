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

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      showToast("Vous avez été déconnecté.", "info");
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  return (
    <aside className="w-64 bg-neutral-950 text-white border-r border-neutral-800 flex flex-col justify-between min-h-screen shrink-0 rounded-none">
      <div>
        {/* Header Logo */}
        <div className="p-6 border-b border-neutral-800 flex items-center space-x-3">
          <div className="bg-white p-1 border border-sky-400/30 rounded-none shrink-0">
            <img src="/logo.jpg" alt="Logo MUSACA" className="w-8 h-8 object-contain rounded-none" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-wider text-white uppercase block">
              MUSACA ADMIN
            </span>
            <span className="text-[9px] uppercase tracking-widest text-sky-400 font-semibold block -mt-1">
              Tableau de bord
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="p-4 space-y-1">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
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
      <div className="p-4 border-t border-neutral-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-xs uppercase tracking-wider font-bold text-red-400 hover:bg-red-950/40 hover:text-red-300 border border-red-900/40 transition-colors rounded-none cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
