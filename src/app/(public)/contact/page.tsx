"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function ContactPage() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      showToast("Votre message a été transmis avec succès au secrétariat de la MUSACA à Bunia.", "success");
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      showToast("Une erreur est survenue lors de l'envoi de votre message.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-neutral-900 min-h-screen pb-20 rounded-none">
      {/* Header Banner */}
      <div className="bg-neutral-950 text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b-4 border-[#0F4C81] relative overflow-hidden rounded-none">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image1.jpg" alt="Contact MUSACA" className="w-full h-full object-cover rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white drop-shadow-md">
              Contactez la MUSACA
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed drop-shadow-sm">
              Pour toute demande d&apos;adhésion, d&apos;information sur l&apos;assurance santé ou de partenariat institutionnel, contactez notre équipe.
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
                Coordonnées Officielles
              </span>
              <h2 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
                Mutuelle de Santé Canaan (MUSACA)
              </h2>
              <p className="text-xs text-neutral-600 leading-relaxed font-medium">
                Siège social propre et antennes régionales en province de l&apos;Ituri et au Nord-Kivu.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-neutral-200">
              <div className="p-4 border border-neutral-300 bg-neutral-50 rounded-none flex items-start space-x-4">
                <div className="p-2 bg-[#0F4C81] text-white rounded-none shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Adresse du Siège Social</h4>
                  <p className="text-xs text-neutral-700 mt-1 font-medium">
                    N°1437 Av. de l&apos;OUA, Q. YAMBI YAYA, Bunia, RDC
                  </p>
                </div>
              </div>

              <div className="p-4 border border-neutral-300 bg-neutral-50 rounded-none flex items-start space-x-4">
                <div className="p-2 bg-[#0F4C81] text-white rounded-none shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Téléphones Secrétariat</h4>
                  <p className="text-xs text-neutral-700 font-mono mt-1">+243 814778555</p>
                  <p className="text-xs text-neutral-700 font-mono">+243 999 368 807</p>
                </div>
              </div>

              <div className="p-4 border border-neutral-300 bg-neutral-50 rounded-none flex items-start space-x-4">
                <div className="p-2 bg-[#0F4C81] text-white rounded-none shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Adresses E-mail Officielles</h4>
                  <p className="text-xs text-neutral-700 font-mono mt-1">mutuellemusaca@gmail.com</p>
                  <p className="text-xs text-neutral-700 font-mono">medampianag@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="border-2 border-neutral-900 p-8 bg-white rounded-none space-y-6">
              <div className="border-b border-neutral-200 pb-4">
                <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">
                  Formulaire de Message
                </h3>
                <p className="text-xs text-neutral-500 font-medium mt-1">
                  Transmettez directement votre message à la Direction Exécutive.
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-8 bg-emerald-50 border-2 border-emerald-600 rounded-none text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-black uppercase tracking-wider text-emerald-950">
                    Message Transmis avec Succès !
                  </h4>
                  <p className="text-xs text-emerald-800">
                    Merci d&apos;avoir contacté la Mutuelle de Santé Canaan. Nos équipes vous répondront rapidement.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsSubmitted(false)}
                    className="border-emerald-700 text-emerald-900 hover:bg-emerald-100 mt-2"
                  >
                    Envoyer un autre message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Nom & Prénom *"
                      placeholder="Ex: Justin Peke"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <Input
                      label="Adresse Email *"
                      type="email"
                      placeholder="Ex: exemple@domaine.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Téléphone"
                      placeholder="Ex: +243 XXX XXX XXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <Input
                      label="Sujet du Message *"
                      placeholder="Ex: Adhésion assurance maladie"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <Textarea
                    label="Votre Message *"
                    placeholder="Saisissez votre message ici..."
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />

                  <Button variant="primary" size="lg" type="submit" isLoading={isSubmitting} className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    <span>Transmettre à la MUSACA</span>
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
