"use client";

import React, { useState, useEffect } from "react";
import { Handshake, Plus, Trash2, Edit3, Globe, Check, ExternalLink } from "lucide-react";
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
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [status, setStatus] = useState<"active" | "inactive">("active");
  const [displayOrder, setDisplayOrder] = useState<number>(1);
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

  const handleOpenAdd = () => {
    setEditingPartner(null);
    setName("");
    setDescription("");
    setWebsiteUrl("");
    setLogoUrl("");
    setStatus("active");
    setDisplayOrder(partners.length + 1);
    setUploadFile(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (partner: Partner) => {
    setEditingPartner(partner);
    setName(partner.name);
    setDescription(partner.description || "");
    setWebsiteUrl(partner.website_url || "");
    setLogoUrl(partner.logo_url || "");
    setStatus(partner.status || "active");
    setDisplayOrder(partner.display_order || 1);
    setUploadFile(null);
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadFile(e.target.files[0]);
    }
  };

  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast("Le nom de l'organisation est obligatoire.", "error");
      return;
    }

    setIsUploading(true);
    let finalLogoUrl = logoUrl;

    if (uploadFile) {
      try {
        finalLogoUrl = await uploadToImgBB(uploadFile);
      } catch (err: any) {
        showToast("Erreur lors de l'upload du logo sur ImgBB.", "error");
        setIsUploading(false);
        return;
      }
    }

    const payload = {
      name: name.trim(),
      description: description.trim() || null,
      website_url: websiteUrl.trim() || null,
      logo_url: finalLogoUrl || null,
      status,
      display_order: displayOrder,
    };

    if (editingPartner) {
      // Update existing partner
      const { data, error } = await supabase
        .from("partners")
        .update(payload)
        .eq("id", editingPartner.id)
        .select()
        .single();

      if (error) {
        showToast("Impossible de modifier le partenaire. Veuillez réessayer.", "error");
      } else if (data) {
        setPartners(partners.map((p) => (p.id === editingPartner.id ? (data as Partner) : p)));
        showToast("Partenaire mis à jour avec succès !", "success");
        setIsModalOpen(false);
      }
    } else {
      // Insert new partner
      const { data, error } = await supabase
        .from("partners")
        .insert([payload])
        .select()
        .single();

      if (error) {
        showToast("Impossible d'ajouter le partenaire. Veuillez réessayer.", "error");
      } else if (data) {
        setPartners([...partners, data as Partner]);
        showToast("Nouveau partenaire ajouté avec succès !", "success");
        setIsModalOpen(false);
      }
    }
    setIsUploading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce partenaire ?")) return;
    const { error } = await supabase.from("partners").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setPartners(partners.filter((p) => p.id !== id));
      showToast("Partenaire supprimé avec succès.", "success");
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

        <Button variant="accent" size="md" onClick={handleOpenAdd}>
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
              <th className="p-4">Site Web</th>
              <th className="p-4">Statut</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-neutral-500">
                  Chargement des partenaires...
                </td>
              </tr>
            ) : partners.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-neutral-500">
                  Aucun partenaire trouvé.
                </td>
              </tr>
            ) : (
              partners.map((p) => (
                <tr key={p.id} className="hover:bg-neutral-50">
                  <td className="p-4 font-mono font-bold text-[#0F4C81]">{p.display_order}</td>
                  <td className="p-4">
                    {p.logo_url ? (
                      <img src={p.logo_url} alt={p.name} className="h-8 max-w-[90px] object-contain" />
                    ) : (
                      <span className="text-neutral-400 italic">Pas de logo</span>
                    )}
                  </td>
                  <td className="p-4 font-bold text-neutral-900">{p.name}</td>
                  <td className="p-4 text-neutral-600 max-w-xs truncate">{p.description || "-"}</td>
                  <td className="p-4 text-neutral-600">
                    {p.website_url ? (
                      <a
                        href={p.website_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1 text-[#0284C7] hover:underline"
                      >
                        <span>Visiter</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-neutral-400">-</span>
                    )}
                  </td>
                  <td className="p-4 font-bold uppercase">
                    {p.status === "active" ? (
                      <span className="text-emerald-600">Actif</span>
                    ) : (
                      <span className="text-neutral-400">Inactif</span>
                    )}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="p-1.5 border border-sky-200 hover:bg-sky-50 text-sky-700 rounded-none transition-colors"
                      title="Modifier ce partenaire"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-none transition-colors"
                      title="Supprimer ce partenaire"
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

      <Modal
        isOpen={isModalOpen}
        onClose={() => !isUploading && setIsModalOpen(false)}
        title={editingPartner ? `Modifier le Partenaire: ${editingPartner.name}` : "Ajouter un Partenaire"}
      >
        <form onSubmit={handleSavePartner} className="space-y-4">
          <Input
            label="Nom de l'organisation partenaire *"
            placeholder="Ex: Organisation Mondiale de la Santé (OMS)"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="Description du partenariat"
            placeholder="Ex: Appui technique WASH et distribution de kits d'urgence"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <Input
            label="Site Web ou Lien Officiel"
            placeholder="https://..."
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block mb-1.5">
                Statut
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "active" | "inactive")}
                className="w-full bg-white border border-neutral-300 text-xs p-2.5 rounded-none font-bold uppercase focus:border-[#0F4C81]"
              >
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block mb-1.5">
                Ordre d&apos;affichage
              </label>
              <Input
                type="number"
                min={1}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 1)}
              />
            </div>
          </div>
          
          <div className="space-y-2 border-t border-neutral-200 pt-4">
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
              Logo du Partenaire
            </label>

            {/* Preview if existing logo */}
            {logoUrl && (
              <div className="flex items-center space-x-3 p-2 bg-neutral-50 border border-neutral-200">
                <img src={logoUrl} alt="Aperçu logo" className="h-10 max-w-[100px] object-contain" />
                <span className="text-[11px] text-neutral-500 font-mono truncate">{logoUrl}</span>
              </div>
            )}

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-neutral-600 block">
                Option 1 : Uploader un nouveau fichier (ImgBB)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="text-xs w-full file:mr-3 file:py-1 file:px-3 file:border-0 file:text-xs file:font-bold file:bg-neutral-900 file:text-white hover:file:bg-neutral-800 cursor-pointer"
              />
            </div>

            <div className="space-y-1 pt-2">
              <span className="text-[11px] font-bold text-neutral-600 block">
                Option 2 : Coller directement une URL d&apos;image
              </span>
              <Input
                placeholder="https://i.ibb.co/... ou https://..."
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsModalOpen(false)} disabled={isUploading}>
              Annuler
            </Button>
            <Button variant="accent" size="sm" type="submit" disabled={isUploading}>
              {isUploading ? "Enregistrement..." : editingPartner ? "Mettre à jour" : "Ajouter le Partenaire"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
