"use client";

import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";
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
    id: "g-mob-copaiement-1",
    title: "Activités de copaiement des frais d'assurance maladie des femmes et enfants",
    url: "/ACTIVITES DE COPAIEMENT DES FRASI D'ASSURANCE MALADIE DES FEMMES ET ENFA.jpg (4).jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-copaiement-2",
    title: "Prise en charge et copaiement des frais d'assurances santé",
    url: "/COPAIEMENT FRAIS d'ASSSURANCES.jpg.jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-1",
    title: "Mobilisation communautaire et sensibilisation de proximité - Photo 1",
    url: "/1.jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-2",
    title: "Séance de concertation avec les délégués communautaires - Photo 2",
    url: "/2.jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-3",
    title: "Atelier de protection sociale et accompagnement des membres - Photo 3",
    url: "/3.jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-4",
    title: "Activités de plaidoyer et rencontres de terrain - Photo 4",
    url: "/4.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-5",
    title: "Sensibilisation aux droits de santé et mutuelle - Photo 5",
    url: "/5.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-6",
    title: "Réunion d'échange avec les bénéficiaires - Photo 6",
    url: "/6.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-7",
    title: "Session d'orientation sur la prise en charge médicale - Photo 7",
    url: "/7.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-8",
    title: "Causerie éducative et mobilisation communautaire - Photo 8",
    url: "/8.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-9",
    title: "Renforcement de la résilience sociale et protection - Photo 9",
    url: "/9.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-10",
    title: "Campagne d'adhésion et d'information communautaire - Photo 10",
    url: "/10.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-11",
    title: "Rencontre de suivi avec les acteurs de santé locaux - Photo 11",
    url: "/11.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-12",
    title: "Atelier de concertation et gouvernance participative - Photo 12",
    url: "/12.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-13",
    title: "Sensibilisation des familles vulnérables en milieu rural - Photo 13",
    url: "/13.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-14",
    title: "Mobilisation des comités de santé et de quartier - Photo 14",
    url: "/14.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-15",
    title: "Action de terrain et engagement communautaire - Photo 15",
    url: "/15.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-16",
    title: "Séance d'information sur la mutualisation des soins - Photo 16",
    url: "/16.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-17",
    title: "Journée de plaidoyer pour la couverture santé universelle - Photo 17",
    url: "/17.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-18",
    title: "Échanges communautaires sur la protection sociale - Photo 18",
    url: "/18.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-19",
    title: "Atelier de sensibilisation et protection des droits - Photo 19",
    url: "/19.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-20",
    title: "Déploiement des équipes de proximité sur le terrain - Photo 20",
    url: "/20.jpeg",
    album: "Mobilisation & Protection",
    date: "Mars 2026",
  },
  {
    id: "g-mob-21",
    title: "Rencontre avec les représentants des bénéficiaires - Photo 21",
    url: "/21.jpeg",
    album: "Mobilisation & Protection",
    date: "Mars 2026",
  },
  {
    id: "g-mob-22",
    title: "Mobilisation et accompagnement des ménages affiliés - Photo 22",
    url: "/22.jpeg",
    album: "Mobilisation & Protection",
    date: "Mars 2026",
  },
  {
    id: "g-mob-23",
    title: "Séance de concertation et éducation sanitaire - Photo 23",
    url: "/23.jpeg",
    album: "Mobilisation & Protection",
    date: "Mars 2026",
  },
  {
    id: "g-mob-24",
    title: "Activités de sensibilisation et renforcement de l'adhésion - Photo 24",
    url: "/24.jpeg",
    album: "Mobilisation & Protection",
    date: "Février 2026",
  },
  {
    id: "g-mob-25",
    title: "Campagne de mobilisation sociale dans la communauté - Photo 25",
    url: "/25.jpeg",
    album: "Mobilisation & Protection",
    date: "Février 2026",
  },
  {
    id: "g-mob-26",
    title: "Échange interactif avec les leaders communautaires - Photo 26",
    url: "/26.jpeg",
    album: "Mobilisation & Protection",
    date: "Février 2026",
  },
  {
    id: "g-mob-27",
    title: "Accompagnement et suivi des mutuellistes sur le terrain - Photo 27",
    url: "/27.jpeg",
    album: "Mobilisation & Protection",
    date: "Février 2026",
  },
  {
    id: "g-mob-28",
    title: "Atelier de formation sur la solidarité et la protection - Photo 28",
    url: "/28.jpeg",
    album: "Mobilisation & Protection",
    date: "Janvier 2026",
  },
  {
    id: "g-mob-29",
    title: "Rencontre de sensibilisation et soutien aux familles - Photo 29",
    url: "/29.jpeg",
    album: "Mobilisation & Protection",
    date: "Janvier 2026",
  },
  {
    id: "g-mob-30",
    title: "Session d'écoute et de dialogue communautaire - Photo 30",
    url: "/30.jpeg",
    album: "Mobilisation & Protection",
    date: "Janvier 2026",
  },
  {
    id: "g-mob-31",
    title: "Visite de suivi et plaidoyer au niveau local - Photo 31",
    url: "/31.jpeg",
    album: "Mobilisation & Protection",
    date: "Janvier 2026",
  },
  {
    id: "g-mob-32",
    title: "Clôture de la session de mobilisation et protection - Photo 32",
    url: "/32.jpeg",
    album: "Mobilisation & Protection",
    date: "Janvier 2026",
  },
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
    url: "/wash2.jpg",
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
    <div className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      <div className="bg-[#102017] text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image6.jpg" alt="Galerie MUSACA" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/88 via-[#102017]/58 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
              Galerie Photos MUSACA
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed drop-shadow-sm">
              Retrouvez en images l&apos;impact des interventions de la MUSACA au sein des communautés.
            </p>
          </div>
        </div>
      </div>

      {/* Album Filter Tabs */}
      <div className="bg-white border-b border-[#dfe9dc] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-2 overflow-x-auto">
          {albums.map((album) => (
            <button
              key={album}
              onClick={() => setSelectedAlbum(album)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors whitespace-nowrap ${
                selectedAlbum === album
                  ? "bg-[#168238] text-white border-[#168238]"
                  : "bg-white text-[#44503f] border-[#dfe9dc] hover:border-[#168238]"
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
              className="group relative h-72 border border-[#dfe9dc] bg-[#102017] overflow-hidden cursor-pointer hover:border-[#168238] transition-all minimal-card"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <Badge variant="accent">{item.album}</Badge>
                  <div className="p-2 bg-[#102017]/70 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#f2d64b] tracking-wider block mb-1">
                    {item.date}
                  </span>
                  <h3 className="text-sm font-bold tracking-tight text-white line-clamp-2">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102017]/92 backdrop-blur-md">
          <div className="relative max-w-4xl w-full bg-[#102017] border border-white/12 p-6 space-y-4 text-white">
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <Badge variant="primary">{activeImage.album}</Badge>
              <button
                onClick={() => setActiveImage(null)}
                className="p-1 text-white/62 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-black border border-white/10">
              <img
                src={activeImage.url}
                alt={activeImage.title}
                className="max-h-[70vh] w-auto object-contain"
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
