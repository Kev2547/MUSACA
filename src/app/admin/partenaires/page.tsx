"use client";

import React, { useState, useEffect } from "react";
import { Handshake, Plus, Trash2, Check } from "lucide-react";
import { Partner } from "@/types/database";
import { supabase } from "@/lib/supabase";
import { uploadToImgBB } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

export default function AdminPartenairesPage() {
  const { showToast } = useToast();
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      showToast("Erreur lors du chargement des partenaires", "error");
    } else {
      setPartners(data as Partner[]);
    }
    setIsLoading(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadFile(e.target.files[0]);
    }
  };

  const handleAddPartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    setIsUploading(true);
    let logo_url = logoUrl;

    if (uploadFile) {
      try {
        logo_url = await uploadToImgBB(uploadFile);
      } catch (err: any) {
        showToast("Erreur lors de l'upload du logo.", "error");
        setIsUploading(false);
        return;
      }
    }

    const { data, error } = await supabase
      .from("partners")
      .insert([
        {
          name,
          description,
          logo_url,
          status: "active",
          display_order: partners.length + 1,
        },
      ])
      .select()
      .single();

    if (error) {
      showToast("Erreur lors de l'ajout.", "error");
    } else if (data) {
      setPartners([...partners, data as Partner]);
      showToast("Partenaire ajouté avec succès.", "success");
      setIsModalOpen(false);
      setName("");
      setDescription("");
      setUploadFile(null);
    }
    setIsUploading(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("partners").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setPartners(partners.filter((p) => p.id !== id));
      showToast("Partenaire supprimé.", "success");
    }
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
              <th className="p-4">Logo</th>
              <th className="p-4">Nom du Partenaire</th>
              <th className="p-4">Description</th>
              <th className="p-4">Statut</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Chargement des partenaires...
                </td>
              </tr>
            ) : partners.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Aucun partenaire trouvé.
                </td>
              </tr>
            ) : (
              partners.map((p) => (
                <tr key={p.id} className="hover:bg-neutral-50">
                  <td className="p-4 font-mono font-bold text-[#0F4C81]">{p.display_order}</td>
                  <td className="p-4">
                    {p.logo_url ? (
                      <img src={p.logo_url} alt={p.name} className="h-8 max-w-[80px] object-contain" />
                    ) : (
                      <span className="text-neutral-400">-</span>
                    )}
                  </td>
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
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => !isUploading && setIsModalOpen(false)} title="Ajouter un Partenaire">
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
          
          <div className="space-y-2">
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
              Logo du Partenaire
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="text-xs w-full"
            />
            <p className="text-[10px] text-neutral-500">
              Ou entrez directement une URL existante :
            </p>
            <Input
              placeholder="https://..."
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsModalOpen(false)} disabled={isUploading}>
              Annuler
            </Button>
            <Button variant="accent" size="sm" type="submit" disabled={isUploading}>
              {isUploading ? "Upload..." : "Enregistrer"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
