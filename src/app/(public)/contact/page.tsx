"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { supabase } from "@/lib/supabase";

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
      const { error } = await supabase.from("contact_messages").insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || null,
          subject: formData.subject.trim() || "Message depuis le site web",
          message: formData.message.trim(),
          is_read: false,
          is_archived: false,
        },
      ]);

      if (error) {
        console.error("Error inserting contact message:", error);
        showToast("Erreur lors de l'envoi : " + error.message, "error");
        return;
      }

      showToast("Votre message a été transmis avec succès au secrétariat de la MUSACA à Bunia.", "success");
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err: any) {
      console.error("Unexpected error sending message:", err);
      showToast("Une erreur est survenue lors de l'envoi de votre message.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      <div className="bg-[#102017] text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image1.jpg" alt="Contact MUSACA" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/88 via-[#102017]/58 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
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
              <span className="section-kicker">
                Coordonnées Officielles
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#172015]">
                Mutuelle de Santé Canaan (MUSACA)
              </h2>
              <p className="text-sm text-[#566153] leading-relaxed font-medium">
                Siège social propre et antennes régionales en province de l&apos;Ituri et au Nord-Kivu.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#dfe9dc]">
              <div className="p-4 border border-[#dfe9dc] bg-white flex items-start space-x-4 minimal-card">
                <div className="p-2 bg-[#168238] text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#172015]">Adresse du Siège Social</h4>
                  <p className="text-xs text-[#566153] mt-1 font-medium">
                    N°1437 Av. de l&apos;OUA, Q. YAMBI YAYA, Bunia, RDC
                  </p>
                </div>
              </div>

              <div className="p-4 border border-[#dfe9dc] bg-white flex items-start space-x-4 minimal-card">
                <div className="p-2 bg-[#168238] text-white shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#172015]">Téléphones Secrétariat</h4>
                  <p className="text-xs text-[#566153] font-mono mt-1">+243 814778555</p>
                  <p className="text-xs text-[#566153] font-mono">+243 999 368 807</p>
                </div>
              </div>

              <div className="p-4 border border-[#dfe9dc] bg-white flex items-start space-x-4 minimal-card">
                <div className="p-2 bg-[#168238] text-white shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#172015]">Adresses E-mail Officielles</h4>
                  <p className="text-xs text-[#566153] font-mono mt-1">mutuellemusaca@gmail.com</p>
                  <p className="text-xs text-[#566153] font-mono">medampianag@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="border border-[#dfe9dc] p-8 bg-white space-y-6 minimal-card">
              <div className="border-b border-[#edf3ea] pb-4">
                <h3 className="text-xl font-extrabold tracking-tight text-[#172015]">
                  Formulaire de Message
                </h3>
                <p className="text-xs text-[#566153] font-medium mt-1">
                  Transmettez directement votre message à la Direction Exécutive.
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-8 bg-[#edf8e7] border border-[#168238] text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-extrabold tracking-tight text-emerald-950">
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
