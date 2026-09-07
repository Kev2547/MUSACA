"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Lock, ArrowRight, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  React.useEffect(() => {
    const checkExistingSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        window.location.href = "/admin/dashboard";
      }
    };
    checkExistingSession();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (error) {
        setAuthError(error.message);
        showToast(error.message || "Identifiants invalides.", "error");
        setIsLoading(false);
        return;
      }

      if (data?.session) {
        showToast("Connexion réussie. Bienvenue dans l'espace admin MUSACA.", "success");
        setTimeout(() => {
          window.location.href = "/admin/dashboard";
        }, 300);
      }
    } catch (err: any) {
      setAuthError(err.message || "Une erreur inattendue est survenue.");
      showToast("Erreur de connexion.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-4 rounded-none relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-neutral-900 border-2 border-neutral-800 p-8 shadow-2xl space-y-8 rounded-none">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-20 h-20 bg-white border-2 border-[#0F4C81] flex items-center justify-center mx-auto rounded-none p-2 shadow-lg">
            <img src="/logo.jpg" alt="Logo MUSACA" className="w-full h-full object-contain rounded-none" />
          </div>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-wider text-white">
              Espace Administration
            </h1>
            <p className="text-xs text-neutral-400 font-semibold uppercase tracking-widest mt-1">
              Mutuelle de Santé Canaan (MUSACA)
            </p>
          </div>
        </div>

        {authError && (
          <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Adresse Email Administrateur
              </label>
              <Input
                type="email"
                placeholder="admin@musaca.org"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-neutral-950 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-[#0284C7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Mot de Passe
              </label>
              <Input
                type="password"
                placeholder="••••••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-neutral-950 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-[#0284C7]"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="accent"
            size="lg"
            isLoading={isLoading}
            className="w-full flex items-center justify-center space-x-2 py-3"
          >
            <Lock className="w-4 h-4" />
            <span>Se Connecter au Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <div className="pt-4 border-t border-neutral-800 text-center space-y-2">
          <span className="text-[11px] text-neutral-500 uppercase tracking-widest font-semibold block">
            Accès sécurisé réservé aux membres autorisés MUSACA
          </span>
          <span className="text-[10px] text-neutral-600 block">
            Compte admin initial : admin@musaca.org
          </span>
        </div>
      </div>
    </div>
  );
}
