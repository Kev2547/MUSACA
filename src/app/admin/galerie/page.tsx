"use client";

import React, { useState, useEffect } from "react";
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Plus,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { supabase } from "@/lib/supabase";
import { uploadToImgBB } from "@/lib/imgbb";
import { compressImage, formatFileSize, CompressionResult } from "@/lib/compressor";
import { GalleryMedia } from "@/types/database";

const ITEMS_PER_PAGE = 8;

export default function AdminGaleriePage() {
  const { showToast } = useToast();
  const [images, setImages] = useState<GalleryMedia[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [compressionInfo, setCompressionInfo] = useState<CompressionResult | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("gallery_media")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("Impossible de charger les photos de la galerie.", "error");
    } else {
      setImages((data as GalleryMedia[]) || []);
    }
    setIsLoading(false);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const original = e.target.files[0];
      setIsCompressing(true);
      try {
        const result = await compressImage(original, {
          maxWidth: 1600,
          maxHeight: 1200,
          quality: 0.82,
        });
        setUploadFile(result.file);
        setCompressionInfo(result);
      } catch {
        // Fallback to original
        setUploadFile(original);
        setCompressionInfo(null);
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const handleSaveMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile && !mediaUrl.trim()) {
      showToast("Veuillez sélectionner un fichier ou coller une URL d'image.", "error");
      return;
    }

    setIsUploading(true);
    try {
      let finalUrl = mediaUrl.trim();

      if (uploadFile) {
        finalUrl = await uploadToImgBB(uploadFile);
      }

      if (!finalUrl) {
        showToast("Impossible de récupérer l'image.", "error");
        setIsUploading(false);
        return;
      }

      const { data, error } = await supabase
        .from("gallery_media")
        .insert([{ title: title.trim() || "Photo MUSACA", url: finalUrl, media_type: "image" }])
        .select()
        .single();

      if (error) throw error;

      setImages([data as GalleryMedia, ...images]);
      showToast("Photo ajoutée avec succès à la galerie !", "success");
      setIsModalOpen(false);
      setTitle("");
      setMediaUrl("");
      setUploadFile(null);
      setCompressionInfo(null);
      setCurrentPage(1);
    } catch {
      showToast("Une erreur est survenue lors de l'enregistrement.", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer cette image de la galerie ?")) return;
    const { error } = await supabase.from("gallery_media").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setImages(images.filter((img) => img.id !== id));
      showToast("Photo supprimée avec succès.", "success");
    }
  };

  // Pagination calculations
  const totalPages = Math.ceil(images.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentImages = images.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="space-y-6 rounded-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <ImageIcon className="w-4 h-4" />
            <span>Médias & Documentation</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion de la Galerie Photos
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Les photos uploadées sont automatiquement compressées et optimisées pour accélérer le site.
          </p>
        </div>

        <Button
          variant="accent"
          size="md"
          onClick={() => {
            setUploadFile(null);
            setCompressionInfo(null);
            setMediaUrl("");
            setTitle("");
            setIsModalOpen(true);
          }}
        >
          <Upload className="w-4 h-4 mr-2" />
          <span>Ajouter une Image</span>
        </Button>
      </div>

      {/* Gallery Content */}
      {isLoading ? (
        <div className="text-center py-16 text-neutral-500 text-xs font-bold uppercase tracking-wider">
          Chargement de la galerie...
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-16 bg-white border border-neutral-300 p-8">
          <p className="text-sm font-bold uppercase tracking-wider text-neutral-700">
            Aucune photo dans la galerie actuellement.
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            Cliquez sur &quot;Ajouter une Image&quot; pour enrichir la galerie.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-neutral-500 font-bold uppercase tracking-wider">
            <span>
              Affichage de {startIndex + 1} à {Math.min(startIndex + ITEMS_PER_PAGE, images.length)} sur {images.length} photos
            </span>
            <span>
              Page {currentPage} sur {totalPages}
            </span>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentImages.map((img) => (
              <div
                key={img.id}
                className="border border-neutral-300 bg-white p-3 space-y-3 rounded-none relative group hover:border-[#0F4C81] transition-colors shadow-2xs"
              >
                <div className="h-44 bg-neutral-100 overflow-hidden relative border border-neutral-200">
                  <img
                    src={img.url}
                    alt={img.title || "Photo"}
                    className="w-full h-full object-cover rounded-none"
                    loading="lazy"
                  />
                  <button
                    onClick={() => handleDelete(img.id)}
                    className="absolute top-2 right-2 p-1.5 bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-none cursor-pointer"
                    title="Supprimer cette image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-900 truncate">
                    {img.title}
                  </p>
                  <a
                    href={img.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] text-[#0284C7] hover:underline flex items-center space-x-1 truncate"
                  >
                    <span className="truncate">{img.url}</span>
                    <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2 pt-6 border-t border-neutral-300">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 border border-neutral-300 bg-white text-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-100 transition-colors rounded-none"
                title="Page précédente"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  onClick={() => setCurrentPage(num)}
                  className={`w-8 h-8 text-xs font-bold transition-colors rounded-none border ${
                    currentPage === num
                      ? "bg-[#0F4C81] text-white border-[#0F4C81]"
                      : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 border border-neutral-300 bg-white text-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-100 transition-colors rounded-none"
                title="Page suivante"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Modal with automatic compression */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !isUploading && setIsModalOpen(false)}
        title="Ajouter une Image à la Galerie"
      >
        <form onSubmit={handleSaveMedia} className="space-y-4">
          <Input
            label="Titre / Légende de la photo"
            placeholder="Ex: Distribution des kits d'urgence et moustiquaires"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div className="space-y-3 border-t border-neutral-200 pt-3">
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
              Source de l&apos;image *
            </label>

            {/* Compressed badge notification */}
            {compressionInfo && (
              <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs space-y-1">
                <div className="flex items-center space-x-1.5 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Image compressée avec succès !</span>
                </div>
                <div className="text-[11px] text-emerald-800">
                  Taille originale : <span className="line-through">{formatFileSize(compressionInfo.originalSize)}</span> ➔{" "}
                  <strong className="text-emerald-950 font-black">{formatFileSize(compressionInfo.compressedSize)}</strong>{" "}
                  {compressionInfo.ratio > 0 && (
                    <span className="bg-emerald-200 px-1.5 py-0.5 font-bold text-emerald-900 uppercase text-[10px]">
                      -{compressionInfo.ratio}% d&apos;espace gagné
                    </span>
                  )}
                </div>
              </div>
            )}

            {isCompressing && (
              <div className="p-2 bg-sky-50 border border-sky-300 text-sky-800 text-xs flex items-center space-x-2">
                <Sparkles className="w-4 h-4 animate-spin text-sky-600" />
                <span>Optimisation et compression automatique de la photo...</span>
              </div>
            )}

            {mediaUrl && (
              <div className="p-2 bg-neutral-50 border border-neutral-200 flex items-center space-x-3">
                <img src={mediaUrl} alt="Aperçu" className="h-12 w-12 object-cover" />
                <span className="text-[11px] text-neutral-500 truncate font-mono">{mediaUrl}</span>
              </div>
            )}

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-neutral-600 block">
                Option 1 : Uploader depuis votre appareil (compression automatique active)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isCompressing}
                className="text-xs w-full file:mr-3 file:py-1 file:px-3 file:border-0 file:text-xs file:font-bold file:bg-neutral-900 file:text-white hover:file:bg-neutral-800 cursor-pointer"
              />
            </div>

            <div className="space-y-1 pt-2">
              <span className="text-[11px] font-bold text-neutral-600 block">
                Option 2 : Coller directement une URL d&apos;image
              </span>
              <Input
                placeholder="https://..."
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button
              variant="ghost"
              size="sm"
              type="button"
              onClick={() => setIsModalOpen(false)}
              disabled={isUploading || isCompressing}
            >
              Annuler
            </Button>
            <Button
              variant="accent"
              size="sm"
              type="submit"
              disabled={isUploading || isCompressing}
            >
              {isUploading ? "Enregistrement..." : "Enregistrer la photo"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
