"use client";

import React, { useState } from "react";
import { Handshake, Plus, Trash2 } from "lucide-react";
import { MOCK_PARTNERS } from "@/lib/data/mock-data";
import { Partner } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

export default function AdminPartenairesPage() {
  const { showToast } = useToast();
  const [partners, setPartners] = useState<Partner[]>(MOCK_PARTNERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleAddPartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const newPartner: Partner = {
      id: `part-${Date.now()}`,
      name,
      description,
      status: "active",
      display_order: partners.length + 1,
      created_at: new Date().toISOString(),
    };

    setPartners([...partners, newPartner]);
    showToast("Partenaire ajouté avec succès.", "success");
    setIsModalOpen(false);
    setName("");
    setDescription("");
  };

  const handleDelete = (id: string) => {
    setPartners(partners.filter((p) => p.id !== id));
    showToast("Partenaire supprimé.", "info");
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <Handshake className="w-4 h-4" />
            <span>Coopérations</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion des Partenaires
          </h1>
        </div>

        <Button variant="accent" size="md" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          <span>Ajouter un Partenaire</span>
        </Button>
      </div>

      <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
            <tr>
              <th className="p-4">Ordre</th>
              <th className="p-4">Nom du Partenaire</th>
              <th className="p-4">Description</th>
              <th className="p-4">Statut</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {partners.map((p) => (
              <tr key={p.id} className="hover:bg-neutral-50">
                <td className="p-4 font-mono font-bold text-[#0F4C81]">{p.display_order}</td>
                <td className="p-4 font-bold text-neutral-900">{p.name}</td>
                <td className="p-4 text-neutral-600">{p.description || "-"}</td>
                <td className="p-4 font-bold text-emerald-600 uppercase">Actif</td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-none"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ajouter un Partenaire">
        <form onSubmit={handleAddPartner} className="space-y-4">
          <Input
            label="Nom de l'organisation partenaire *"
            placeholder="Ex: Organisation Mondiale de la Santé"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Description du partenariat"
            placeholder="Ex: Appui technique WASH et kits d'urgence"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsModalOpen(false)}>
              Annuler
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Enregistrer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
