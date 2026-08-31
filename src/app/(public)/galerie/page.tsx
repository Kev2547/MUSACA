"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Maximize2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GalleryItem {
  id: string;
  title: string;
  url: string;
  album: string;
  date: string;
}

const MOCK_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Distribution de kits sanitaires et sensibilisation WASH",
    url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    album: "Eau, Hygiène & WASH",
    date: "Août 2026",
  },
  {
    id: "g2",
    title: "Cliniques mobiles de soins de santé primaires",
    url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop",
    album: "Santé & Nutrition",
    date: "Août 2026",
  },
  {
    id: "g3",
    title: "Atelier de concertation communautaire et protection sociale",
    url: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1200&auto=format&fit=crop",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g4",
    title: "Points d'eau et citernes d'assainissement",
    url: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=1200&auto=format&fit=crop",
    album: "Eau, Hygiène & WASH",
    date: "Juin 2026",
  },
  {
    id: "g5",
    title: "Bilan nutritionnel et accompagnement pédiatrique",
    url: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop",
    album: "Santé & Nutrition",
    date: "Mai 2026",
  },
  {
    id: "g6",
    title: "Réunion des comités de quartier et délégués",
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
];

export default function GaleriePage() {
  const [selectedAlbum, setSelectedAlbum] = useState<string>("all");
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const albums = ["all", "Santé & Nutrition", "Eau, Hygiène & WASH", "Mobilisation & Protection"];

  const filteredGallery = MOCK_GALLERY.filter(
    (item) => selectedAlbum === "all" || item.album === selectedAlbum
  );

  return (
    <div className="bg-white text-neutral-900 min-h-screen pb-20 rounded-none">
      {/* Header */}
      <div className="bg-neutral-950 text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b-4 border-[#0F4C81] relative overflow-hidden rounded-none">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image6.jpg" alt="Galerie MUSACA" className="w-full h-full object-cover rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white drop-shadow-md">
              Galerie Photos MUSACA
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed drop-shadow-sm">
              Retrouvez en images l&apos;impact des interventions de la MUSACA au sein des communautés.
            </p>
          </div>
        </div>
      </div>

      {/* Album Filter Tabs */}
      <div className="bg-neutral-100 border-b border-neutral-300 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-2 overflow-x-auto">
          {albums.map((album) => (
            <button
              key={album}
              onClick={() => setSelectedAlbum(album)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-none border transition-colors whitespace-nowrap ${
                selectedAlbum === album
                  ? "bg-[#0F4C81] text-white border-[#0F4C81]"
                  : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500"
              }`}
            >
              {album === "all" ? "Tous les albums" : album}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group relative h-72 border border-neutral-300 bg-neutral-900 overflow-hidden cursor-pointer rounded-none hover:border-[#0F4C81] transition-all"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-none opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <Badge variant="accent">{item.album}</Badge>
                  <div className="p-2 bg-black/60 text-white rounded-none border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-sky-300 tracking-wider block mb-1">
                    {item.date}
                  </span>
                  <h3 className="text-sm font-bold uppercase tracking-tight text-white line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md rounded-none">
          <div className="relative max-w-4xl w-full bg-neutral-950 border border-neutral-800 p-6 space-y-4 rounded-none text-white">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <Badge variant="primary">{activeImage.album}</Badge>
              <button
                onClick={() => setActiveImage(null)}
                className="p-1 text-neutral-400 hover:text-white rounded-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-black border border-neutral-900 rounded-none">
              <img
                src={activeImage.url}
                alt={activeImage.title}
                className="max-h-[70vh] w-auto object-contain rounded-none"
              />
            </div>
            <div className="flex items-center justify-between pt-2 text-xs text-neutral-400">
              <span className="font-bold text-white uppercase tracking-wider">{activeImage.title}</span>
              <span>{activeImage.date}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
