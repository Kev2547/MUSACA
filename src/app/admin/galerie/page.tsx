"use client";

import React, { useState, useEffect } from "react";
import { Image as ImageIcon, Upload, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { supabase } from "@/lib/supabase";
import { uploadToImgBB } from "@/lib/imgbb";
import { GalleryMedia } from "@/types/database";

export default function AdminGaleriePage() {
  const { showToast } = useToast();
  const [images, setImages] = useState<GalleryMedia[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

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
      showToast("Erreur lors du chargement des médias", "error");
    } else {
      setImages(data as GalleryMedia[]);
    }
    setIsLoading(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) {
      showToast("Veuillez sélectionner une image à uploader.", "error");
      return;
    }

    setIsUploading(true);
    try {
      const url = await uploadToImgBB(uploadFile);
      
      const { data, error } = await supabase
        .from("gallery_media")
        .insert([{ title: title || "Média Uploade", url, media_type: "image" }])
        .select()
        .single();

      if (error) throw error;

      setImages([data as GalleryMedia, ...images]);
      showToast("Image importée avec succès !", "success");
      setIsModalOpen(false);
      setTitle("");
      setUploadFile(null);
    } catch (err: any) {
      showToast("Erreur lors de l'upload.", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Voulez-vous vraiment supprimer cette image de la galerie ?")) {
      const { error } = await supabase.from("gallery_media").delete().eq("id", id);
      if (error) {
        showToast("Erreur lors de la suppression.", "error");
      } else {
        setImages(images.filter((img) => img.id !== id));
        showToast("Média supprimé.", "success");
      }
    }
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <ImageIcon className="w-4 h-4" />
            <span>Médias</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion de la Galerie
          </h1>
        </div>

        <Button variant="accent" size="md" onClick={() => setIsModalOpen(true)}>
          <Upload className="w-4 h-4 mr-2" />
          <span>Uploader des Médias</span>
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-neutral-500">Chargement de la galerie...</div>
      ) : images.length === 0 ? (
        <div className="text-center py-12 text-neutral-500">Aucun média trouvé.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="border border-neutral-300 bg-white p-3 space-y-3 rounded-none relative group hover:border-[#0F4C81]"
            >
              <div className="h-40 bg-neutral-100 overflow-hidden relative border border-neutral-200">
                <img src={img.url} alt={img.title || "Media"} className="w-full h-full object-cover rounded-none" />
                <button
                  onClick={() => handleDelete(img.id)}
                  className="absolute top-2 right-2 p-1.5 bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-none"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-900 truncate">
                {img.title}
              </p>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => !isUploading && setIsModalOpen(false)} title="Uploader une Image">
        <form onSubmit={handleUpload} className="space-y-4">
          <Input
            label="Titre / Légende de la photo"
            placeholder="Ex: Formation des hygiénistes"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          
          <div className="space-y-2">
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-800 block">
              Image à uploader *
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              required
              className="text-xs w-full"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsModalOpen(false)} disabled={isUploading}>
              Annuler
            </Button>
            <Button variant="accent" size="sm" type="submit" disabled={isUploading}>
              {isUploading ? "Upload en cours..." : "Uploader"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
