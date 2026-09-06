"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, Save, Image as ImageIcon, Newspaper } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { supabase } from "@/lib/supabase";
import { uploadToImgBB } from "@/lib/imgbb";
import { Category } from "@/types/database";

// @ts-ignore
import "react-quill-new/dist/quill.snow.css";

const ReactQuill: any = dynamic(() => import("react-quill-new" as any), { ssr: false });

export default function NewPublicationPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const quillRef = useRef<any>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const { data, error } = await supabase.from("categories").select("*").order("name");
    if (!error && data) {
      setCategories(data as Category[]);
      if (data.length > 0) {
        setCategoryId(data[0].id);
      }
    }
  };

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadFile(e.target.files[0]);
    }
  };

  const imageHandler = () => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      if (input.files && input.files[0]) {
        const file = input.files[0];
        try {
          const url = await uploadToImgBB(file);
          const quill = quillRef.current.getEditor();
          const range = quill.getSelection(true);
          quill.insertEmbed(range.index, "image", url);
        } catch (error) {
          showToast("Erreur lors de l'upload de l'image.", "error");
        }
      }
    };
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image", "video"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
    }),
    []
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !summary || !content || !categoryId) {
      showToast("Veuillez remplir tous les champs obligatoires (*).", "error");
      return;
    }

    setIsSaving(true);
    try {
      let imageUrl = coverImage;
      if (uploadFile) {
        imageUrl = await uploadToImgBB(uploadFile);
      }

      const { error } = await supabase.from("posts").insert([
        {
          title,
          slug,
          summary,
          content,
          category_id: categoryId,
          cover_image: imageUrl,
          status,
          is_featured: isFeatured,
          published_at: status === "published" ? new Date().toISOString() : null,
        },
      ]);

      if (error) throw error;

      showToast("Article enregistré avec succès !", "success");
      router.push("/admin/publications");
    } catch (err: any) {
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

              <div className="prose-quill-container min-h-[300px]">
                <ReactQuill
                  ref={quillRef}
                  theme="snow"
                  value={content}
                  onChange={setContent}
                  modules={modules}
                  placeholder="Rédigez le contenu riche de l'article ici..."
                  className="bg-white h-[400px] rounded-none mb-10"
                />
              </div>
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
                options={categories.map((c) => ({ label: c.name, value: c.id }))}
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

              <div className="space-y-2">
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
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                />
              </div>

              {uploadFile ? (
                <div className="h-32 border border-dashed border-neutral-300 bg-sky-50 flex flex-col items-center justify-center text-[#0F4C81] text-xs font-bold rounded-none">
                  Fichier sélectionné : {uploadFile.name}
                </div>
              ) : coverImage ? (
                <div className="h-40 border border-neutral-300 rounded-none overflow-hidden">
                  <img src={coverImage} alt="Aperçu" className="w-full h-full object-cover rounded-none" />
                </div>
              ) : (
                <div className="h-32 border border-dashed border-neutral-300 bg-neutral-50 flex flex-col items-center justify-center text-neutral-400 text-xs rounded-none">
                  <ImageIcon className="w-6 h-6 mb-1" />
                  <span>Aucune image sélectionnée</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
