"use client";

import React, { useState } from "react";
import { UserCheck, Plus, Edit2, Trash2, Image as ImageIcon, Check, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { MOCK_DIRIGEANTS } from "@/lib/data/mock-data";
import { Dirigeant } from "@/types/database";

export default function AdminDirigeantsPage() {
  const { showToast } = useToast();
  const [dirigeants, setDirigeants] = useState<Dirigeant[]>(MOCK_DIRIGEANTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentLeader, setCurrentLeader] = useState<Partial<Dirigeant> | null>(null);

  const handleOpenEdit = (leader: Dirigeant) => {
    setCurrentLeader(leader);
    setIsModalOpen(true);
  };

  const handleOpenNew = () => {
    setCurrentLeader({
      name: "",
      role: "",
      highlight: "Direction Exécutive",
      description: "",
      image: "/image1.jpg",
      order_index: dirigeants.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLeader?.name || !currentLeader?.role) {
      showToast("Veuillez remplir au moins le nom et le rôle du dirigeant.", "error");
      return;
    }

    if (currentLeader.id) {
      // Update existing
      setDirigeants((prev) =>
        prev.map((d) => (d.id === currentLeader.id ? ({ ...d, ...currentLeader } as Dirigeant) : d))
      );
      showToast(`Informations de ${currentLeader.name} mises à jour avec succès.`, "success");
    } else {
      // Create new
      const newLeader: Dirigeant = {
        id: `dir-${Date.now()}`,
        name: currentLeader.name || "",
        role: currentLeader.role || "",
        highlight: currentLeader.highlight || "Direction Exécutive",
        description: currentLeader.description || "",
        image: currentLeader.image || "/image1.jpg",
        order_index: currentLeader.order_index || dirigeants.length + 1,
      };
      setDirigeants((prev) => [...prev, newLeader]);
      showToast(`Nouveau dirigeant ${newLeader.name} ajouté avec succès.`, "success");
    }

    setIsModalOpen(false);
    setCurrentLeader(null);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Voulez-vous vraiment supprimer ${name} des organes dirigeants ?`)) {
      setDirigeants((prev) => prev.filter((d) => d.id !== id));
      showToast(`${name} a été retiré des organes dirigeants.`, "info");
    }
  };

  return (
    <div className="space-y-8 rounded-none">
      {/* Header Banner */}
      <div className="bg-neutral-950 text-white p-8 border-b-4 border-[#0F4C81] flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-none">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 text-sky-400 text-xs font-extrabold uppercase tracking-widest bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-none">
            <UserCheck className="w-4 h-4 text-[#0284C7]" />
            <span>Gouvernance & Leadership</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            Gestion des Organes Dirigeants
          </h1>
          <p className="text-xs text-neutral-400 max-w-2xl">
            Modifiez le nom, la fonction, la photo et la description des membres de la Direction Exécutive, de la Présidence et des Chefs d&apos;antenne.
          </p>
        </div>

        <Button variant="accent" size="md" onClick={handleOpenNew}>
          <Plus className="w-4 h-4 mr-2" />
          <span>Ajouter un Dirigeant</span>
        </Button>
      </div>

      {/* Dirigeants Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {dirigeants.map((leader) => (
          <div
            key={leader.id}
            className="border border-neutral-300 bg-white p-8 rounded-none text-center space-y-6 hover:border-[#0F4C81] transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Circular Avatar */}
              <div className="relative w-36 h-36 mx-auto">
                {leader.image ? (
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-36 h-36 rounded-full object-cover object-center border-4 border-[#0F4C81] shadow-md"
                  />
                ) : (
                  <div className="w-36 h-36 rounded-full bg-neutral-900 text-sky-400 border-4 border-[#0F4C81] shadow-md flex items-center justify-center">
                    <User className="w-16 h-16 text-sky-400" />
                  </div>
                )}
                <div className="absolute bottom-0 right-0 bg-[#0F4C81] text-white p-1.5 rounded-full border-2 border-white">
                  <UserCheck className="w-4 h-4" />
                </div>
              </div>

              <div>
                <Badge variant="accent" className="mb-2 inline-block">
                  {leader.highlight}
                </Badge>
                <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">
                  {leader.name}
                </h3>
                <p className="text-xs font-bold text-[#0F4C81] uppercase tracking-wider mt-1">
                  {leader.role}
                </p>
              </div>

              <p className="text-xs text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4">
                {leader.description}
              </p>
            </div>

            {/* Actions Toolbar */}
            <div className="pt-4 border-t border-neutral-200 flex items-center justify-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(leader)}
                className="text-xs uppercase font-bold"
              >
                <Edit2 className="w-3.5 h-3.5 mr-1 text-[#0F4C81]" />
                <span>Modifier</span>
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(leader.id, leader.name)}
                className="text-xs uppercase font-bold"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" />
                <span>Supprimer</span>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / New Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentLeader?.id ? `Modifier : ${currentLeader.name}` : "Nouveau Dirigeant"}
      >
        <form onSubmit={handleSave} className="space-y-6 pt-2">
          {/* Avatar Preview */}
          <div className="flex items-center space-x-6 p-4 bg-neutral-50 border border-neutral-200 rounded-none">
            <img
              src={currentLeader?.image || "/image1.jpg"}
              alt="Aperçu Photo"
              className="w-20 h-20 rounded-full object-cover border-2 border-[#0F4C81]"
            />
            <div className="space-y-2 flex-1">
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
                Photo du Dirigeant (Image URL)
              </label>
              <Input
                type="text"
                placeholder="Ex: /image1.jpg ou URL d'image"
                value={currentLeader?.image || ""}
                onChange={(e) => setCurrentLeader({ ...currentLeader, image: e.target.value })}
              />
              <p className="text-[10px] text-neutral-500">
                Entrez le chemin d&apos;accès (`/image1.jpg`, `/image2.jpg`...) ou collez une URL.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Nom & Prénom *"
              placeholder="Ex: Meda M'PIANA"
              required
              value={currentLeader?.name || ""}
              onChange={(e) => setCurrentLeader({ ...currentLeader, name: e.target.value })}
            />

            <Input
              label="Badge / Antenne"
              placeholder="Ex: Direction Exécutive, Antenne Beni..."
              value={currentLeader?.highlight || ""}
              onChange={(e) => setCurrentLeader({ ...currentLeader, highlight: e.target.value })}
            />
          </div>

          <Input
            label="Fonction / Titre Officiel *"
            placeholder="Ex: Directrice Exécutive & Interlocutrice Principale"
            required
            value={currentLeader?.role || ""}
            onChange={(e) => setCurrentLeader({ ...currentLeader, role: e.target.value })}
          />

          <Textarea
            label="Description & Attributions"
            placeholder="Décrivez les responsabilités de ce dirigeant..."
            rows={4}
            value={currentLeader?.description || ""}
            onChange={(e) => setCurrentLeader({ ...currentLeader, description: e.target.value })}
          />

          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Annuler
            </Button>
            <Button variant="primary" type="submit">
              <Check className="w-4 h-4 mr-2" />
              <span>Enregistrer le Dirigeant</span>
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
