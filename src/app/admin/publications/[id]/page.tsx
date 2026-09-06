"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, Save, Image as ImageIcon, Newspaper, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { supabase } from "@/lib/supabase";
import { uploadToImgBB } from "@/lib/imgbb";
import { Category, Post } from "@/types/database";
import { MOCK_POSTS } from "@/lib/data/mock-data";

// @ts-ignore
import "react-quill-new/dist/quill.snow.css";

const ReactQuill: any = dynamic(() => import("react-quill-new" as any), { ssr: false });

export default function EditPublicationPage() {
  const router = useRouter();
  const params = useParams();
  const postId = (params?.id as string) || "";
  const { showToast } = useToast();
  const quillRef = useRef<any>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [realPostId, setRealPostId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (postId) {
      fetchInitialData();
    }
  }, [postId]);

  const fetchInitialData = async () => {
    setIsLoading(true);
    try {
      const [catsRes, postRes] = await Promise.all([
        supabase.from("categories").select("*").order("name"),
        supabase.from("posts").select("*").or(`id.eq.${postId},slug.eq.${postId}`).maybeSingle(),
      ]);

      if (catsRes.data) {
        setCategories(catsRes.data as Category[]);
      }

      let post: any = postRes.data;

      // Fallback to mock data if not in Supabase yet
      if (!post) {
        post = MOCK_POSTS.find((p) => p.id === postId || p.slug === postId) || null;
      }

      if (post) {
        setRealPostId(post.id || null);
        setTitle(post.title || "");
        setSlug(post.slug || "");
        setSummary(post.summary || "");
        setContent(post.content || "");
        setCategoryId(post.category_id || "");
        setCoverImage(post.cover_image || "");
        setStatus((post.status as any) || "published");
        setIsFeatured(post.is_featured || false);
      } else {
        showToast("Publication introuvable.", "error");
        router.push("/admin/publications");
      }
    } catch {
      showToast("Erreur lors du chargement de l'article.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Custom Quill Image Handler to upload images inside the article directly to ImgBB
  const imageHandler = () => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files ? input.files[0] : null;
      if (file) {
        showToast("Upload de l'image insérée en cours...", "info");
        try {
          const url = await uploadToImgBB(file);
          const quill = quillRef.current?.getEditor();
          if (quill) {
            const range = quill.getSelection(true);
            quill.insertEmbed(range.index, "image", url);
            quill.setSelection(range.index + 1);
            showToast("Image insérée avec succès dans l'article !", "success");
          }
        } catch {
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
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["blockquote", "code-block"],
          ["link", "image"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
    }),
    []
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadFile(e.target.files[0]);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !slug.trim() || !summary.trim()) {
      showToast("Veuillez remplir le titre, l'identifiant URL et le résumé.", "error");
      return;
    }

    setIsSaving(true);
    let finalCover = coverImage;

    if (uploadFile) {
      try {
        finalCover = await uploadToImgBB(uploadFile);
      } catch {
        showToast("Erreur lors de l'upload de la couverture sur ImgBB.", "error");
        setIsSaving(false);
        return;
      }
    }

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      summary: summary.trim(),
      content,
      category_id: categoryId || null,
      cover_image: finalCover || null,
      status,
      is_featured: isFeatured,
      updated_at: new Date().toISOString(),
    };

    try {
      // Check if post exists in Supabase
      const targetId = realPostId || postId;
      const { data: existing } = await supabase
        .from("posts")
        .select("id")
        .or(`id.eq.${targetId},slug.eq.${slug.trim()}`)
        .maybeSingle();

      let error;
      if (existing?.id) {
        const res = await supabase.from("posts").update(payload).eq("id", existing.id);
        error = res.error;
      } else {
        const res = await supabase.from("posts").insert([payload]);
        error = res.error;
      }

      if (error) {
        showToast("Impossible d'enregistrer les modifications. Veuillez réessayer.", "error");
      } else {
        showToast("Article mis à jour avec succès !", "success");
        router.push("/admin/publications");
      }
    } catch {
      showToast("Erreur lors de la mise à jour.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-20 text-center text-xs text-neutral-500 font-bold uppercase tracking-wider">
        Chargement de l&apos;éditeur d&apos;article...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl rounded-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-300 pb-6">
        <div className="flex items-center space-x-4">
          <Link href="/admin/publications">
            <button className="p-2 border border-neutral-300 hover:bg-neutral-200 rounded-none transition-colors">
              <ArrowLeft className="w-4 h-4 text-neutral-700" />
            </button>
          </Link>
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
              <Newspaper className="w-4 h-4" />
              <span>Modification d&apos;article</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-900">
              Modifier la Publication
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Link href={`/actualites/${slug}`} target="_blank">
            <Button variant="outline" size="md">
              <ExternalLink className="w-4 h-4 mr-2" />
              <span>Voir sur le site</span>
            </Button>
          </Link>
          <Button variant="accent" size="md" onClick={handleUpdate} isLoading={isSaving}>
            <Save className="w-4 h-4 mr-2" />
            <span>Enregistrer</span>
          </Button>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-neutral-300 p-4 sm:p-6 space-y-4 rounded-none">
            <Input
              label="Titre de la publication *"
              placeholder="Ex: Campagne de sensibilisation sur l'eau potable"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <Input
              label="Slug (identifiant URL) *"
              placeholder="campagne-sensibilisation-eau"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
            />

            <Textarea
              label="Résumé / Accroche (affiché dans les miniatures et partages) *"
              placeholder="Bref résumé de la publication (1-2 paragraphes)..."
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              required
            />
          </div>

          {/* Quill Rich Text Editor */}
          <div className="bg-white border border-neutral-300 p-4 sm:p-6 space-y-2 rounded-none">
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
              Contenu de l&apos;Article (Éditeur Quill JS)
            </label>
            <p className="text-[11px] text-neutral-500 mb-2">
              Vous pouvez insérer des images directement via l&apos;icône Image de la barre d&apos;outils.
            </p>

            <div className="min-h-[400px]">
              <ReactQuill
                ref={quillRef}
                theme="snow"
                value={content}
                onChange={setContent}
                modules={modules}
                className="h-[350px] mb-12"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Parameters */}
        <div className="lg:col-span-4 space-y-6">
          {/* Status & Options */}
          <div className="bg-white border border-neutral-300 p-4 sm:p-6 space-y-4 rounded-none">
            <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-2">
              Paramètres de Publication
            </h3>

            <Select
              label="Statut de l'article"
              value={status}
              onChange={(e) => setStatus(e.target.value as "draft" | "published")}
              options={[
                { value: "published", label: "Publié (En ligne)" },
                { value: "draft", label: "Brouillon (Non visible)" },
              ]}
            />

            <Select
              label="Catégorie de publication"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              options={[
                { value: "", label: "Sélectionnez une catégorie" },
                ...categories.map((c) => ({ value: c.id, label: c.name })),
              ]}
            />

            <div className="pt-2">
              <label className="flex items-center space-x-2 text-xs font-bold text-neutral-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded-none text-[#0F4C81] focus:ring-0"
                />
                <span>Mettre à la une (Mis en avant)</span>
              </label>
            </div>
          </div>

          {/* Cover Image */}
          <div className="bg-white border border-neutral-300 p-4 sm:p-6 space-y-4 rounded-none">
            <h3 className="text-xs font-black uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-2">
              Image de Couverture
            </h3>

            {coverImage && (
              <div className="space-y-2">
                <img
                  src={coverImage}
                  alt="Aperçu couverture"
                  className="w-full h-36 object-cover border border-neutral-200"
                />
                <span className="text-[10px] text-neutral-500 font-mono truncate block">
                  {coverImage}
                </span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-neutral-700 block">
                Option 1 : Uploader un nouveau fichier (ImgBB)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="text-xs w-full file:mr-3 file:py-1 file:px-3 file:border-0 file:text-xs file:font-bold file:bg-neutral-900 file:text-white hover:file:bg-neutral-800 cursor-pointer"
              />
            </div>

            <div className="space-y-1 pt-2">
              <label className="text-[11px] font-bold text-neutral-700 block">
                Option 2 : Coller directement une URL d&apos;image
              </label>
              <Input
                placeholder="https://..."
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
