"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, User, Eye, ArrowRight, Filter, Newspaper } from "lucide-react";
import { MOCK_POSTS, MOCK_CATEGORIES } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";

export default function ActualitesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"recent" | "popular">("recent");

  const filteredPosts = MOCK_POSTS.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category_id === selectedCategory || post.category?.slug === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === "popular") return (b.views_count || 0) - (a.views_count || 0);
    return new Date(b.published_at || b.created_at).getTime() - new Date(a.published_at || a.created_at).getTime();
  });

  const featuredPost = filteredPosts[0];
  const listPosts = filteredPosts.slice(1);

  return (
    <div className="bg-white text-neutral-900 min-h-screen pb-20 rounded-none">
      {/* Header Banner */}
      <div className="bg-neutral-950 text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b-4 border-[#0F4C81] relative overflow-hidden rounded-none">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image2.jpg" alt="Actualités MUSACA" className="w-full h-full object-cover rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white drop-shadow-md">
              Fil d&apos;actualités MUSACA
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed drop-shadow-sm">
              Suivez l&apos;actualité institutionnelle, les rapports de terrain, les interventions médicales et les initiatives communautaires de la Mutuelle de Santé Canaan.
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="sticky top-[73px] z-30 bg-neutral-100 border-b border-neutral-300 shadow-xs py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-none whitespace-nowrap border transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#0F4C81] text-white border-[#0F4C81]"
                  : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500"
              }`}
            >
              Toutes les catégories
            </button>
            {MOCK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-none whitespace-nowrap border transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-[#0F4C81] text-white border-[#0F4C81]"
                    : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex items-center space-x-3 shrink-0">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-3.5" />
              <Input
                type="text"
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white border-neutral-300 h-10 text-xs"
              />
            </div>

            <div className="flex items-center space-x-1 border border-neutral-300 bg-white p-1 rounded-none">
              <Filter className="w-4 h-4 text-neutral-500 ml-2" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "recent" | "popular")}
                className="bg-transparent text-xs font-bold uppercase tracking-wider text-neutral-800 p-1.5 focus:outline-none cursor-pointer rounded-none"
              >
                <option value="recent">Plus récents</option>
                <option value="popular">Plus vus</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-neutral-50 border border-neutral-200 p-8 rounded-none">
            <p className="text-base font-bold uppercase tracking-wider text-neutral-600">
              Aucun article ne correspond à votre recherche.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 text-xs font-bold uppercase tracking-widest text-[#0F4C81] underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Highlight Featured Article */}
            {featuredPost && (
              <div className="border-2 border-neutral-900 bg-white rounded-none overflow-hidden hover:border-[#0F4C81] transition-all grid grid-cols-1 lg:grid-cols-12 group">
                <div className="lg:col-span-7 h-72 sm:h-96 relative bg-neutral-100 overflow-hidden">
                  <img
                    src={
                      featuredPost.cover_image ||
                      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
                    }
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-none"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="primary">Mis en avant</Badge>
                  </div>
                </div>

                <div className="lg:col-span-5 p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-xs uppercase font-bold tracking-wider text-neutral-500">
                      <Badge variant="accent">{featuredPost.category?.name || "Actualités"}</Badge>
                      <span>•</span>
                      <span>{formatDate(featuredPost.published_at || featuredPost.created_at)}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-900 group-hover:text-[#0F4C81] transition-colors leading-snug">
                      <Link href={`/actualites/${featuredPost.slug}`}>{featuredPost.title}</Link>
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                      {featuredPost.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-neutral-200 flex items-center justify-between">
                    <Link
                      href={`/actualites/${featuredPost.slug}`}
                      className="inline-flex items-center space-x-2 bg-[#0F4C81] text-white hover:bg-[#0A365C] px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors rounded-none"
                    >
                      <span>Lire l&apos;article</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <div className="flex items-center space-x-1 text-xs text-neutral-400">
                      <Eye className="w-4 h-4" />
                      <span>{featuredPost.views_count || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Newsfeed Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {listPosts.map((post) => (
                <article
                  key={post.id}
                  className="border border-neutral-200 bg-white rounded-none overflow-hidden hover:border-[#0F4C81] hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div className="relative h-52 w-full bg-neutral-100 overflow-hidden">
                    <img
                      src={
                        post.cover_image ||
                        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop"
                      }
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-none"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="secondary">{post.category?.name || "Actualités"}</Badge>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{formatDate(post.published_at || post.created_at)}</span>
                        </span>
                      </div>

                      <h3 className="text-lg font-bold uppercase tracking-tight text-neutral-900 group-hover:text-[#0F4C81] transition-colors leading-snug line-clamp-2">
                        <Link href={`/actualites/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                      <Link
                        href={`/actualites/${post.slug}`}
                        className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#0F4C81] hover:text-[#0A365C]"
                      >
                        <span>Lire la suite</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <span className="flex items-center space-x-1 text-[11px] text-neutral-400">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{post.views_count || 0}</span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
