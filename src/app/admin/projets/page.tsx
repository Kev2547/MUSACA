"use client";

import React, { useState, useEffect } from "react";
import { FolderKanban, Plus, Trash2, Edit3, MapPin, Calendar, Check, ExternalLink } from "lucide-react";
import { Project } from "@/types/database";
import { supabase } from "@/lib/supabase";
import { uploadToImgBB } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

const DOMAINS = [
  "Santé & Nutrition",
  "Eau, Hygiène & WASH",
  "Mobilisation & Protection",
] as const;

export default function AdminProjetsPage() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [domain, setDomain] = useState<string>(DOMAINS[0]);
  const [location, setLocation] = useState("Bunia & Beni, RDC");
  const [period, setPeriod] = useState("2026");
  const [status, setStatus] = useState<"ongoing" | "completed" | "draft">("ongoing");
  const [isFeatured, setIsFeatured] = useState(false);
  const [coverImage, setCoverImage] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("Erreur lors du chargement des projets", "error");
    } else {
      setProjects((data as Project[]) || []);
    }
    setIsLoading(false);
  };

  const generateSlug = (val: string) => {
    return val
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!editingProject) {
      setSlug(generateSlug(val));
    }
  };

  const handleOpenAdd = () => {
    setEditingProject(null);
    setTitle("");
    setSlug("");
    setSummary("");
    setContent("");
    setDomain(DOMAINS[0]);
    setLocation("Bunia & Beni, RDC");
    setPeriod("2026");
    setStatus("ongoing");
    setIsFeatured(false);
    setCoverImage("");
    setUploadFile(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (proj: Project) => {
    setEditingProject(proj);
    setTitle(proj.title);
    setSlug(proj.slug);
    setSummary(proj.summary || "");
    setContent(proj.content || "");
    setDomain(proj.domain);
    setLocation(proj.location || "Bunia & Beni, RDC");
    setPeriod(proj.period || "2026");
    setStatus((proj.status as any) || "ongoing");
    setIsFeatured(proj.is_featured || false);
    setCoverImage(proj.cover_image || "");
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
    if (!title.trim() || !slug.trim()) {
      showToast("Le titre et le slug sont requis.", "error");
      return;
    }

    setIsUploading(true);
    let finalCover = coverImage;

    if (uploadFile) {
      try {
        finalCover = await uploadToImgBB(uploadFile);
      } catch (err: any) {
        showToast("Erreur lors de l'upload de l'image sur ImgBB.", "error");
        setIsUploading(false);
        return;
      }
    }

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      summary: summary.trim(),
      content: content.trim() || summary.trim(),
      domain,
      location: location.trim(),
      period: period.trim(),
      status,
      is_featured: isFeatured,
      cover_image: finalCover || null,
      updated_at: new Date().toISOString(),
    };

    if (editingProject) {
      const { data, error } = await supabase
        .from("projects")
        .update(payload)
        .eq("id", editingProject.id)
        .select()
        .single();

      if (error) {
        showToast("Impossible de mettre à jour le projet. Veuillez réessayer.", "error");
      } else if (data) {
        setProjects(projects.map((p) => (p.id === editingProject.id ? (data as Project) : p)));
        showToast("Projet mis à jour avec succès !", "success");
        setIsModalOpen(false);
      }
    } else {
      const { data, error } = await supabase
        .from("projects")
        .insert([payload])
        .select()
        .single();

      if (error) {
        showToast("Impossible d'enregistrer le projet. Veuillez réessayer.", "error");
      } else if (data) {
        setProjects([data as Project, ...projects]);
        showToast("Nouveau projet créé avec succès !", "success");
        setIsModalOpen(false);
      }
    }
    setIsUploading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce projet ?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast("Le projet a été supprimé.", "success");
    }
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <FolderKanban className="w-4 h-4" />
            <span>Réalisations</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion des Projets
          </h1>
        </div>

        <Button variant="accent" size="md" onClick={handleOpenAdd}>
          <Plus className="w-4 h-4 mr-2" />
          <span>Ajouter un Projet</span>
        </Button>
      </div>

      <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Titre du Projet</th>
              <th className="p-4">Domaine</th>
              <th className="p-4">Localisation</th>
              <th className="p-4">Période</th>
              <th className="p-4">Statut</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-neutral-500">
                  Chargement des projets...
                </td>
              </tr>
            ) : projects.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-neutral-500">
                  Aucun projet trouvé.
                </td>
              </tr>
            ) : (
              projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-neutral-50">
                  <td className="p-4">
                    {proj.cover_image ? (
                      <img
                        src={proj.cover_image}
                        alt={proj.title}
                        className="w-12 h-10 object-cover border border-neutral-200"
                      />
                    ) : (
                      <div className="w-12 h-10 bg-neutral-100 flex items-center justify-center text-[10px] text-neutral-400">
                        N/A
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-neutral-900">{proj.title}</div>
                    <div className="text-[11px] text-neutral-400 font-mono">/{proj.slug}</div>
                  </td>
                  <td className="p-4">
                    <Badge variant="primary">{proj.domain}</Badge>
                  </td>
                  <td className="p-4 text-neutral-600">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>{proj.location || "Non spécifié"}</span>
                    </span>
                  </td>
                  <td className="p-4 text-neutral-600">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{proj.period || "-"}</span>
                    </span>
                  </td>
                  <td className="p-4">
                    {proj.status === "ongoing" && <Badge variant="success">En cours</Badge>}
                    {proj.status === "completed" && <Badge variant="outline">Terminé</Badge>}
                    {proj.status === "draft" && <Badge variant="danger">Brouillon</Badge>}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(proj)}
                      className="p-1.5 border border-sky-200 hover:bg-sky-50 text-sky-700 rounded-none transition-colors"
                      title="Modifier ce projet"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(proj.id)}
                      className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-none transition-colors"
                      title="Supprimer ce projet"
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
        title={editingProject ? `Modifier le Projet : ${editingProject.title}` : "Ajouter un Projet"}
      >
        <form onSubmit={handleSave} className="space-y-4 max-h-[80vh] overflow-y-auto pr-1">
          <Input
            label="Titre du projet *"
            placeholder="Ex: Construction de points d'eau potable"
            required
            value={title}
            onChange={handleTitleChange}
          />

          <Input
            label="Slug (identifiant URL) *"
            placeholder="construction-points-eau"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block mb-1.5">
                Domaine d&apos;intervention *
              </label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full bg-white border border-neutral-300 text-xs p-2.5 rounded-none font-bold uppercase focus:border-[#0F4C81]"
              >
                {DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block mb-1.5">
                Statut du projet
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-white border border-neutral-300 text-xs p-2.5 rounded-none font-bold uppercase focus:border-[#0F4C81]"
              >
                <option value="ongoing">En cours</option>
                <option value="completed">Terminé</option>
                <option value="draft">Brouillon</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Localisation"
              placeholder="Ex: Beni & Butembo, Nord-Kivu"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <Input
              label="Période / Année"
              placeholder="Ex: 2025 - 2026"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            />
          </div>

          <Textarea
            label="Résumé / Objectif principal *"
            placeholder="Présentation synthétique du projet et des bénéficiaires ciblés..."
            required
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />

          <Textarea
            label="Détails du projet & Résultats attendus"
            placeholder="Description approfondie des actions menées, partenaires et résultats..."
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          {/* Cover image (ImgBB or URL) */}
          <div className="space-y-2 border-t border-neutral-200 pt-4">
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
              Image de Couverture du Projet
            </label>

            {coverImage && (
              <div className="flex items-center space-x-3 p-2 bg-neutral-50 border border-neutral-200">
                <img src={coverImage} alt="Aperçu couverture" className="h-12 w-16 object-cover" />
                <span className="text-[11px] text-neutral-500 font-mono truncate">{coverImage}</span>
              </div>
            )}

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-neutral-600 block">
                Option 1 : Uploader une image (ImgBB)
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
                placeholder="https://..."
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center space-x-2 text-xs font-bold text-neutral-800 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded-none text-[#0F4C81] focus:ring-0"
              />
              <span>Mettre en avant sur la page d&apos;accueil / projets phares</span>
            </label>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsModalOpen(false)} disabled={isUploading}>
              Annuler
            </Button>
            <Button variant="accent" size="sm" type="submit" disabled={isUploading}>
              {isUploading ? "Enregistrement..." : editingProject ? "Mettre à jour" : "Créer le Projet"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
