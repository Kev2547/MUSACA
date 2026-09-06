"use client";

import React, { useState, useEffect } from "react";
import { UserCheck, Plus, Edit2, Trash2, Image as ImageIcon, Check, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { Dirigeant } from "@/types/database";
import { supabase } from "@/lib/supabase";
import { uploadToImgBB } from "@/lib/imgbb";

export default function AdminDirigeantsPage() {
  const { showToast } = useToast();
  const [dirigeants, setDirigeants] = useState<Dirigeant[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentLeader, setCurrentLeader] = useState<Partial<Dirigeant> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  useEffect(() => {
    fetchDirigeants();
  }, []);

  const fetchDirigeants = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("dirigeants")
      .select("*")
      .order("order_index", { ascending: true });

    if (error) {
      showToast("Erreur lors du chargement des dirigeants", "error");
    } else {
      setDirigeants(data as Dirigeant[]);
    }
    setIsLoading(false);
  };

  const handleOpenEdit = (leader: Dirigeant) => {
    setCurrentLeader(leader);
    setUploadFile(null);
    setIsModalOpen(true);
  };

  const handleOpenNew = () => {
    setCurrentLeader({
      name: "",
      role: "",
      highlight: "Direction Exécutive",
      description: "",
      image: "",
      order_index: dirigeants.length + 1,
    });
    setUploadFile(null);
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadFile(e.target.files[0]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLeader?.name || !currentLeader?.role) {
      showToast("Veuillez remplir au moins le nom et le rôle du dirigeant.", "error");
      return;
    }

    setIsUploading(true);
    let imageUrl = currentLeader.image || "";

    if (uploadFile) {
      try {
        imageUrl = await uploadToImgBB(uploadFile);
      } catch (err: any) {
        showToast("Erreur lors de l'upload de l'image.", "error");
        setIsUploading(false);
        return;
      }
    }

    const leaderData = {
      name: currentLeader.name,
      role: currentLeader.role,
      highlight: currentLeader.highlight || "Direction Exécutive",
      description: currentLeader.description || "",
      image: imageUrl,
      order_index: currentLeader.order_index || dirigeants.length + 1,
    };

    if (currentLeader.id) {
      // Update existing
      const { error } = await supabase
        .from("dirigeants")
        .update(leaderData)
        .eq("id", currentLeader.id);

      if (error) {
        showToast("Erreur lors de la mise à jour.", "error");
      } else {
        setDirigeants((prev) =>
          prev.map((d) => (d.id === currentLeader.id ? ({ ...d, ...leaderData } as Dirigeant) : d))
        );
        showToast(`Informations de ${currentLeader.name} mises à jour avec succès.`, "success");
      }
    } else {
      // Create new
      const { data, error } = await supabase
        .from("dirigeants")
        .insert([leaderData])
        .select()
        .single();

      if (error) {
        showToast("Erreur lors de l'ajout.", "error");
      } else if (data) {
        setDirigeants((prev) => [...prev, data as Dirigeant]);
        showToast(`Nouveau dirigeant ajouté avec succès.`, "success");
      }
    }

    setIsUploading(false);
    setIsModalOpen(false);
    setCurrentLeader(null);
    setUploadFile(null);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Voulez-vous vraiment supprimer ${name} des organes dirigeants ?`)) {
      const { error } = await supabase.from("dirigeants").delete().eq("id", id);
      if (error) {
        showToast("Erreur lors de la suppression.", "error");
      } else {
        setDirigeants((prev) => prev.filter((d) => d.id !== id));
        showToast(`${name} a été retiré des organes dirigeants.`, "info");
      }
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

      {isLoading ? (
        <div className="text-center py-12 text-neutral-500">Chargement des dirigeants...</div>
      ) : (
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
      )}

      {/* Edit / New Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !isUploading && setIsModalOpen(false)}
        title={currentLeader?.id ? `Modifier : ${currentLeader.name}` : "Nouveau Dirigeant"}
      >
        <form onSubmit={handleSave} className="space-y-6 pt-2">
          {/* Avatar Preview */}
          <div className="flex items-center space-x-6 p-4 bg-neutral-50 border border-neutral-200 rounded-none">
            {uploadFile ? (
              <div className="w-20 h-20 rounded-full bg-sky-100 flex items-center justify-center border-2 border-[#0F4C81]">
                <span className="text-xs font-bold text-sky-800">Prêt</span>
              </div>
            ) : (
              <img
                src={currentLeader?.image || "/logo.jpg"}
                alt="Aperçu Photo"
                className="w-20 h-20 rounded-full object-cover border-2 border-[#0F4C81]"
              />
            )}
            <div className="space-y-2 flex-1">
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
                Photo du Dirigeant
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
                value={currentLeader?.image || ""}
                onChange={(e) => setCurrentLeader({ ...currentLeader, image: e.target.value })}
              />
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
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)} disabled={isUploading}>
              Annuler
            </Button>
            <Button variant="primary" type="submit" disabled={isUploading}>
              {isUploading ? (
                <span>Upload en cours...</span>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  <span>Enregistrer le Dirigeant</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
