"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Globe, User, LogOut } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(pathname !== "/admin/login");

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
        router.replace("/admin/login");
        return;
      }

      setUserEmail(session.user?.email || "Admin");
      setIsCheckingAuth(false);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && pathname !== "/admin/login") {
        router.replace("/admin/login");
      } else if (session) {
        setUserEmail(session.user?.email || "Admin");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [pathname, router]);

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
    <div className="flex min-h-screen bg-neutral-100 text-neutral-900 rounded-none">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 rounded-none">
        {/* Admin Topbar */}
        <header className="bg-white border-b border-neutral-300 py-3 px-8 flex items-center justify-between shadow-2xs rounded-none">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#0F4C81]">
              ESPACE DE GESTION INSTITUTIONNELLE
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-[#0F4C81] border border-neutral-300 px-3 py-1.5 rounded-none transition-colors"
            >
              <Globe className="w-4 h-4 text-[#0284C7]" />
              <span>Voir le site public</span>
            </Link>

            <div className="flex items-center space-x-2 border-l border-neutral-300 pl-4">
              <div className="w-8 h-8 bg-neutral-900 text-white flex items-center justify-center font-bold text-xs rounded-none">
                <User className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-neutral-900 truncate max-w-[160px]">
                  {userEmail || "Admin MUSACA"}
                </span>
                <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">
                  Super Admin
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 rounded-none">{children}</main>
      </div>
    </div>
  );
}
