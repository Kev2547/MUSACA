"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Globe, User, Menu } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(pathname !== "/admin/login");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/admin/login") {
      setIsCheckingAuth(false);
      return;
    }

    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        window.location.href = "/admin/login";
        return;
      }

      setUserEmail(session.user?.email || "Admin");
      setIsCheckingAuth(false);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" && pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      } else if (session) {
        setUserEmail(session.user?.email || "Admin");
        setIsCheckingAuth(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [pathname, router]);

  // Close mobile sidebar whenever the route changes
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  // If on login page, render without sidebar
  if (pathname === "/admin/login") {
    return <div className="rounded-none">{children}</div>;
  }

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent animate-spin" />
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold">
            Vérification des autorisations admin...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-neutral-100 text-neutral-900 rounded-none relative">
      {/* Responsive Sidebar */}
      <AdminSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 rounded-none">
        {/* Admin Topbar */}
        <header className="bg-white border-b border-neutral-300 py-3 px-4 sm:px-8 flex items-center justify-between shadow-2xs rounded-none sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            {/* Mobile hamburger menu toggle */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 border border-neutral-300 hover:bg-neutral-100 rounded-none transition-colors"
              title="Ouvrir le menu"
            >
              <Menu className="w-5 h-5 text-neutral-800" />
            </button>

            <span className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-[#0F4C81] truncate">
              ESPACE DE GESTION
            </span>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center space-x-1.5 sm:space-x-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-[#0F4C81] border border-neutral-300 px-2.5 sm:px-3 py-1.5 rounded-none transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#0284C7]" />
              <span className="hidden sm:inline">Voir le site public</span>
              <span className="sm:hidden">Site</span>
            </Link>

            <div className="flex items-center space-x-2 border-l border-neutral-300 pl-3 sm:pl-4">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-neutral-900 text-white flex items-center justify-center font-bold text-xs rounded-none shrink-0">
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="hidden md:flex flex-col">
                <span className="text-xs font-bold text-neutral-900 truncate max-w-[140px]">
                  {userEmail || "Admin MUSACA"}
                </span>
                <span className="text-[9px] text-neutral-500 font-semibold uppercase tracking-wider">
                  Super Admin
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 rounded-none max-w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
