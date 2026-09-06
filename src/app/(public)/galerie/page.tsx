"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";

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
    title: "Mobilisation communautaire et sensibilisation de proximité",
    url: "/1.jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-2",
    title: "Séance de concertation avec les délégués communautaires",
    url: "/2.jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-3",
    title: "Atelier de protection sociale et accompagnement des membres",
    url: "/3.jpeg",
    album: "Mobilisation & Protection",
    date: "Août 2026",
  },
  {
    id: "g-mob-4",
    title: "Activités de plaidoyer et rencontres de terrain",
    url: "/4.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-5",
    title: "Sensibilisation aux droits de santé et mutuelle",
    url: "/5.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-6",
    title: "Réunion d'échange avec les bénéficiaires",
    url: "/6.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-7",
    title: "Session d'orientation sur la prise en charge médicale",
    url: "/7.jpeg",
    album: "Mobilisation & Protection",
    date: "Juillet 2026",
  },
  {
    id: "g-mob-8",
    title: "Causerie éducative et mobilisation communautaire",
    url: "/8.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-9",
    title: "Renforcement de la résilience sociale et protection",
    url: "/9.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-10",
    title: "Campagne d'adhésion et d'information communautaire",
    url: "/10.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-11",
    title: "Rencontre de suivi avec les acteurs de santé locaux",
    url: "/11.jpeg",
    album: "Mobilisation & Protection",
    date: "Juin 2026",
  },
  {
    id: "g-mob-12",
    title: "Atelier de concertation et gouvernance participative",
    url: "/12.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-13",
    title: "Sensibilisation des familles vulnérables en milieu rural",
    url: "/13.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-14",
    title: "Mobilisation des comités de santé et de quartier",
    url: "/14.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-15",
    title: "Action de terrain et engagement communautaire",
    url: "/15.jpeg",
    album: "Mobilisation & Protection",
    date: "Mai 2026",
  },
  {
    id: "g-mob-16",
    title: "Séance d'information sur la mutualisation des soins",
    url: "/16.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-17",
    title: "Journée de plaidoyer pour la couverture santé universelle",
    url: "/17.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-18",
    title: "Échanges communautaires sur la protection sociale",
    url: "/18.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-19",
    title: "Atelier de sensibilisation et protection des droits",
    url: "/19.jpeg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
  {
    id: "g-mob-20",
    title: "Déploiement des équipes de proximité sur le terrain",
    url: "/20.jpeg",
    album: "Mobilisation & Protection",
    date: "Mars 2026",
  },
  {
    id: "g1",
    title: "Distribution de kits sanitaires et sensibilisation WASH",
    url: "/wash.jpg",
    album: "Eau, Hygiène & WASH",
    date: "Août 2026",
  },
  {
    id: "g2",
    title: "Cliniques mobiles de soins de santé primaires",
    url: "/image4.jpg",
    album: "Santé & Nutrition",
    date: "Août 2026",
  },
  {
    id: "g3",
    title: "Atelier de concertation communautaire et protection sociale",
    url: "/image5.jpg",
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
    url: "/image1.jpg",
    album: "Santé & Nutrition",
    date: "Mai 2026",
  },
  {
    id: "g6",
    title: "Réunion des comités de quartier et délégués",
    url: "/image2.jpg",
    album: "Mobilisation & Protection",
    date: "Avril 2026",
  },
];

const ITEMS_PER_PAGE = 9;

export default function GaleriePage() {
  const [gallery, setGallery] = useState<GalleryItem[]>(MOCK_GALLERY);
  const [selectedAlbum, setSelectedAlbum] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Swipe gesture tracking refs
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const { data, error } = await supabase
        .from("gallery_media")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        const mapped: GalleryItem[] = data.map((item: any) => ({
          id: item.id,
          title: item.title,
          url: item.url,
          album: "Actions de Terrain",
          date: new Date(item.created_at).toLocaleDateString("fr-FR", {
            month: "long",
            year: "numeric",
          }),
        }));
        setGallery([...mapped, ...MOCK_GALLERY]);
      }
    } catch {
      // Keep mock
    }
  };

  const albums = ["all", "Santé & Nutrition", "Eau, Hygiène & WASH", "Mobilisation & Protection"];

  const filteredGallery = gallery.filter(
    (item) => selectedAlbum === "all" || item.album === selectedAlbum
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredGallery.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredGallery.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleAlbumChange = (album: string) => {
    setSelectedAlbum(album);
    setCurrentPage(1);
    setActiveIndex(null);
  };

  // Next / Previous navigation in lightbox
  const showNextImage = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev !== null ? (prev + 1) % filteredGallery.length : null));
  }, [activeIndex, filteredGallery.length]);

  const showPreviousImage = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((prev) =>
      prev !== null ? (prev - 1 + filteredGallery.length) % filteredGallery.length : null
    );
  }, [activeIndex, filteredGallery.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "ArrowRight") showNextImage();
      if (e.key === "ArrowLeft") showPreviousImage();
      if (e.key === "Escape") setActiveIndex(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, showNextImage, showPreviousImage]);

  // Touch Swipe Handlers (Swipe to the right -> Next image, Swipe to the left -> Previous image)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;

    const deltaX = touchEndX.current - touchStartX.current;
    const deltaY = (touchEndY.current ?? 0) - (touchStartY.current ?? 0);

    // Ensure horizontal gesture is intentional and exceeds threshold
    const minSwipeDistance = 40;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
      if (deltaX > 0) {
        // Swiped right -> next image as requested
        showNextImage();
      } else {
        // Swiped left -> previous image as requested
        showPreviousImage();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const activeImage = activeIndex !== null ? filteredGallery[activeIndex] : null;

  return (
    <div className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      {/* Banner */}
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
      <div className="sticky top-[73px] z-30 bg-white/95 backdrop-blur border-b border-[#dfe9dc] py-4 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none">
            {albums.map((album) => (
              <button
                key={album}
                onClick={() => handleAlbumChange(album)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedAlbum === album
                    ? "bg-[#168238] text-white border-[#168238]"
                    : "bg-white text-[#44503f] border-[#dfe9dc] hover:border-[#168238]"
                }`}
              >
                {album === "all" ? "Tous les albums" : album}
              </button>
            ))}
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 hidden sm:block shrink-0">
            {filteredGallery.length} photos au total
          </span>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedItems.map((item, localIdx) => {
            const globalIndex = startIndex + localIdx;
            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(globalIndex)}
                className="group relative h-72 border border-[#dfe9dc] bg-[#102017] overflow-hidden cursor-pointer hover:border-[#168238] transition-all minimal-card shadow-xs"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-5 flex flex-col justify-between">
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
                    <h3 className="text-sm font-bold tracking-tight text-white line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#dfe9dc]">
            <span className="text-xs text-[#566153] font-bold uppercase tracking-wider">
              Affichage {startIndex + 1} - {Math.min(startIndex + ITEMS_PER_PAGE, filteredGallery.length)} sur {filteredGallery.length} photos
            </span>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  setCurrentPage((p) => Math.max(p - 1, 1));
                  window.scrollTo({ top: 400, behavior: "smooth" });
                }}
                disabled={currentPage === 1}
                className="p-2.5 border border-[#dfe9dc] bg-white text-[#172015] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#168238] transition-colors cursor-pointer"
                title="Page précédente"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    setCurrentPage(num);
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className={`w-9 h-9 text-xs font-bold transition-colors border cursor-pointer ${
                    currentPage === num
                      ? "bg-[#168238] text-white border-[#168238]"
                      : "bg-white text-[#44503f] border-[#dfe9dc] hover:border-[#168238]"
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                onClick={() => {
                  setCurrentPage((p) => Math.min(p + 1, totalPages));
                  window.scrollTo({ top: 400, behavior: "smooth" });
                }}
                disabled={currentPage === totalPages}
                className="p-2.5 border border-[#dfe9dc] bg-white text-[#172015] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#168238] transition-colors cursor-pointer"
                title="Page suivante"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Overlay Modal with Swipe, Arrows & Keyboard Navigation */}
      {activeImage && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/92 backdrop-blur-md select-none"
          onClick={() => setActiveIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Previous Arrow Button (Desktop & Mobile) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPreviousImage();
            }}
            className="absolute left-2 sm:left-6 z-50 p-2 sm:p-3 bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all rounded-none cursor-pointer focus:outline-none"
            title="Image précédente (Flèche gauche ou glisser vers la gauche)"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Next Arrow Button (Desktop & Mobile) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNextImage();
            }}
            className="absolute right-2 sm:right-6 z-50 p-2 sm:p-3 bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all rounded-none cursor-pointer focus:outline-none"
            title="Image suivante (Flèche droite ou glisser vers la droite)"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          <div
            className="relative max-w-5xl w-full bg-[#102017] border border-white/15 p-4 sm:p-6 space-y-4 text-white shadow-2xl rounded-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Topbar in Lightbox */}
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <div className="flex items-center space-x-3">
                <Badge variant="primary">{activeImage.album}</Badge>
                <span className="text-xs font-mono text-[#f2d64b] font-bold">
                  {activeIndex + 1} / {filteredGallery.length}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="hidden sm:inline-block text-[11px] text-neutral-400 font-medium">
                  Glissez ou utilisez les flèches du clavier
                </span>
                <button
                  onClick={() => setActiveIndex(null)}
                  className="p-1.5 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Fermer (Échap)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Image Container */}
            <div className="relative max-h-[72vh] overflow-hidden flex items-center justify-center bg-black/60 border border-white/10">
              <img
                src={activeImage.url}
                alt={activeImage.title}
                key={activeImage.id}
                className="max-h-[72vh] w-auto max-w-full object-contain transition-all duration-300"
              />
            </div>

            {/* Bottom Caption */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-xs text-neutral-300">
              <span className="font-bold text-white uppercase tracking-wider text-sm">
                {activeImage.title}
              </span>
              <span className="font-mono text-neutral-400 shrink-0">{activeImage.date}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
