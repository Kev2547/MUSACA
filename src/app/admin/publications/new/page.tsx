"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Image as ImageIcon, Newspaper } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { MOCK_CATEGORIES } from "@/lib/data/mock-data";

export default function NewPublicationPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState(MOCK_CATEGORIES[0].id);
  const [coverImage, setCoverImage] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    setSlug(
      val
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "")
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !summary || !content) {
      showToast("Veuillez remplir tous les champs obligatoires (*).", "error");
      return;
    }

    setIsSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      showToast("Article enregistré avec succès dans Supabase !", "success");
      router.push("/admin/publications");
    } catch {
      showToast("Une erreur est survenue lors de l'enregistrement.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto rounded-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div className="space-y-1">
          <Link
            href="/admin/publications"
            className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-widest text-[#0F4C81] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour aux publications</span>
          </Link>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Nouvelle Publication
          </h1>
        </div>

        <Button variant="accent" size="md" onClick={handleSave} isLoading={isSaving}>
          <Save className="w-4 h-4 mr-2" />
          <span>Enregistrer l&apos;article</span>
        </Button>
      </div>

      {/* Editor Form */}
      <form onSubmit={handleSave} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Side */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 border border-neutral-300 space-y-5 rounded-none">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-700 border-b border-neutral-200 pb-2">
                Informations Principales
              </h3>

              <Input
                label="Titre de l'Article *"
                placeholder="Ex: Distribution de kits d'hygiène à Canaan"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
              />

              <Input
                label="Slug URL (Généré automatiquement)"
                placeholder="titre-article-slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />

              <Textarea
                label="Résumé Exécutif (Extrait) *"
                placeholder="Un court paragraphe récapitulatif pour les cartes du fil d'actualités..."
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
            </div>

            {/* Rich Editor Area */}
            <div className="bg-white p-6 border border-neutral-300 space-y-4 rounded-none">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-700 border-b border-neutral-200 pb-2">
                Contenu Compléter de l&apos;Article (HTML / Texte) *
              </h3>

              {/* Simple Rich Toolbar Simulation */}
              <div className="flex items-center space-x-1 border border-neutral-300 bg-neutral-100 p-2 text-xs font-bold text-neutral-700 rounded-none">
                <button
                  type="button"
                  onClick={() => setContent((prev) => prev + "<h2>Titre de section</h2>\n")}
                  className="px-2 py-1 bg-white border border-neutral-300 hover:bg-neutral-200 rounded-none"
                >
                  H2
                </button>
                <button
                  type="button"
                  onClick={() => setContent((prev) => prev + "<h3>Sous-titre</h3>\n")}
                  className="px-2 py-1 bg-white border border-neutral-300 hover:bg-neutral-200 rounded-none"
                >
                  H3
                </button>
                <button
                  type="button"
                  onClick={() => setContent((prev) => prev + "<p>Paragraphe explicatif...</p>\n")}
                  className="px-2 py-1 bg-white border border-neutral-300 hover:bg-neutral-200 rounded-none"
                >
                  P
                </button>
                <button
                  type="button"
                  onClick={() => setContent((prev) => prev + "<strong>Texte gras</strong>")}
                  className="px-2 py-1 bg-white border border-neutral-300 hover:bg-neutral-200 font-black rounded-none"
                >
                  Gras
                </button>
              </div>

              <Textarea
                rows={12}
                placeholder="Rédigez le contenu riche de l'article ici..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="font-mono text-xs"
              />
            </div>
          </div>

          {/* Sidebar Settings */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 border border-neutral-300 space-y-5 rounded-none">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-700 border-b border-neutral-200 pb-2">
                Paramètres de Publication
              </h3>

              <Select
                label="Catégorie *"
                options={MOCK_CATEGORIES.map((c) => ({ label: c.name, value: c.id }))}
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              />

              <Select
                label="Statut *"
                options={[
                  { label: "Publié (En ligne)", value: "published" },
                  { label: "Brouillon (Masqué)", value: "draft" },
                ]}
                value={status}
                onChange={(e) => setStatus(e.target.value as "published" | "draft")}
              />

              <div className="flex items-center space-x-2 pt-2 border-t border-neutral-200">
                <input
                  type="checkbox"
                  id="featured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-4 h-4 rounded-none accent-[#0F4C81]"
                />
                <label htmlFor="featured" className="text-xs font-bold uppercase tracking-wider text-neutral-800 cursor-pointer">
                  Mettre cet article en avant
                </label>
              </div>
            </div>

            {/* Media Cover Box */}
            <div className="bg-white p-6 border border-neutral-300 space-y-4 rounded-none">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-700 border-b border-neutral-200 pb-2">
                Image Principale de Couverture
              </h3>

              <Input
                label="URL de l'image (Supabase Storage)"
                placeholder="https://..."
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
              />

              {coverImage ? (
                <div className="h-40 border border-neutral-300 rounded-none overflow-hidden">
                  <img src={coverImage} alt="Aperçu" className="w-full h-full object-cover rounded-none" />
                </div>
              ) : (
                <div className="h-32 border border-dashed border-neutral-300 bg-neutral-50 flex flex-col items-center justify-center text-neutral-400 text-xs rounded-none">
                  <ImageIcon className="w-6 h-6 mb-1" />
                  <span>Entrez une URL d&apos;image valide</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
