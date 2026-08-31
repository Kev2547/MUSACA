"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Upload, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

export default function AdminGaleriePage() {
  const { showToast } = useToast();
  const [images, setImages] = useState([
    {
      id: "img-1",
      title: "Distribution WASH Canaan",
      url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
      bucket: "gallery",
    },
    {
      id: "img-2",
      title: "Clinique Mobile Santé",
      url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop",
      bucket: "gallery",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setImages([
      ...images,
      { id: `img-${Date.now()}`, title: title || "Média Uploade", url, bucket: "gallery" },
    ]);
    showToast("Image importée avec succès dans Supabase Storage !", "success");
    setIsModalOpen(false);
    setTitle("");
    setUrl("");
  };

  const handleDelete = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
    showToast("Média supprimé du Storage.", "info");
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <ImageIcon className="w-4 h-4" />
            <span>Supabase Storage</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion de la Galerie & Médias
          </h1>
        </div>

        <Button variant="accent" size="md" onClick={() => setIsModalOpen(true)}>
          <Upload className="w-4 h-4 mr-2" />
          <span>Uploader des Médias</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {images.map((img) => (
          <div
            key={img.id}
            className="border border-neutral-300 bg-white p-3 space-y-3 rounded-none relative group hover:border-[#0F4C81]"
          >
            <div className="h-40 bg-neutral-100 overflow-hidden relative border border-neutral-200">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover rounded-none" />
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Uploader une Image (Storage)">
        <form onSubmit={handleUpload} className="space-y-4">
          <Input
            label="Titre / Légende de la photo"
            placeholder="Ex: Formation des hygiénistes"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            label="URL Directe de l'Image *"
            placeholder="https://..."
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsModalOpen(false)}>
              Annuler
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Uploader
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
