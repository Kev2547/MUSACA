"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminIndexPage() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/admin/login");
      }
    };

    checkAuth();
  }, [router]);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent animate-spin" />
        <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold">
          Redirection vers l&apos;espace d&apos;administration...
        </span>
      </div>
    </div>
  );
}
