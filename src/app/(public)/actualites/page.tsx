"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Calendar, Eye, ArrowRight, Filter } from "lucide-react";
import { MOCK_POSTS, MOCK_CATEGORIES } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { Post, Category } from "@/types/database";

export default function ActualitesPage() {
  const [posts, setPosts] = useState<any[]>(MOCK_POSTS);
  const [categories, setCategories] = useState<any[]>(MOCK_CATEGORIES);
  const [isLoading, setIsLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"recent" | "popular">("recent");

  useEffect(() => {
    fetchNewsData();
  }, []);

  const fetchNewsData = async () => {
    setIsLoading(true);
    try {
      const [postsRes, catRes] = await Promise.all([
        supabase
          .from("posts")
          .select("*, category:categories(*), author:profiles(*)")
          .eq("status", "published")
          .order("published_at", { ascending: false }),
        supabase.from("categories").select("*").order("name"),
      ]);

      if (postsRes.data && postsRes.data.length > 0) {
        setPosts(postsRes.data);
      }
      if (catRes.data && catRes.data.length > 0) {
        setCategories(catRes.data);
      }
    } catch {
      // Keep mock data as fallback
    } finally {
      setIsLoading(false);
    }
  };

  const filteredPosts = posts
    .filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.summary && post.summary.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory =
        selectedCategory === "all" ||
        post.category_id === selectedCategory ||
        post.category?.id === selectedCategory ||
        post.category?.slug === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "popular") return (b.views_count || 0) - (a.views_count || 0);
      return (
        new Date(b.published_at || b.created_at).getTime() -
        new Date(a.published_at || a.created_at).getTime()
      );
    });

  const featuredPost = filteredPosts[0];
  const listPosts = filteredPosts.slice(1);

  return (
    <div className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      <div className="bg-[#102017] text-white pt-36 sm:pt-44 pb-28 sm:pb-36 min-h-[52vh] flex items-center border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image2.jpg" alt="Actualités MUSACA" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/88 via-[#102017]/58 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
              Fil d&apos;actualités MUSACA
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed drop-shadow-sm">
              Suivez l&apos;actualité institutionnelle, les rapports de terrain, les interventions médicales et les initiatives communautaires de la Mutuelle de Santé Canaan.
            </p>
          </div>
        </div>
      </div>

      <div className="sticky top-[73px] z-30 bg-white/95 backdrop-blur border-b border-[#dfe9dc] shadow-xs py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap border transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#168238] text-white border-[#168238]"
                  : "bg-white text-[#44503f] border-[#dfe9dc] hover:border-[#168238]"
              }`}
            >
              Toutes les catégories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap border transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-[#168238] text-white border-[#168238]"
                    : "bg-white text-[#44503f] border-[#dfe9dc] hover:border-[#168238]"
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

            <div className="flex items-center space-x-1 border border-[#dfe9dc] bg-white p-1">
              <Filter className="w-4 h-4 text-[#566153] ml-2" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "recent" | "popular")}
                className="bg-transparent text-xs font-bold uppercase tracking-wider text-[#172015] p-1.5 focus:outline-none cursor-pointer"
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
          <div className="text-center py-20 bg-white border border-[#dfe9dc] p-8 minimal-card">
            <p className="text-base font-bold uppercase tracking-wider text-neutral-600">
              Aucun article ne correspond à votre recherche.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 text-xs font-bold uppercase tracking-widest text-[#168238] underline cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Highlight Featured Article */}
            {featuredPost && (
              <div className="border border-[#dfe9dc] bg-white overflow-hidden hover:border-[#168238] transition-all grid grid-cols-1 lg:grid-cols-12 group minimal-card">
                <div className="lg:col-span-7 h-72 sm:h-96 relative bg-neutral-100 overflow-hidden">
                  <img
                    src={
                      featuredPost.cover_image ||
                      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
                    }
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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

                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172015] group-hover:text-[#168238] transition-colors leading-snug">
                      <Link href={`/actualites/${featuredPost.slug}`}>{featuredPost.title}</Link>
                    </h2>

                    <p className="text-sm text-[#566153] leading-relaxed font-normal">
                      {featuredPost.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-neutral-200 flex items-center justify-between">
                    <Link
                      href={`/actualites/${featuredPost.slug}`}
                      className="inline-flex items-center space-x-2 bg-[#168238] text-white hover:bg-[#0f6429] px-5 py-2.5 text-xs font-bold transition-colors"
                    >
                      <span>Lire l&apos;article</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <div className="flex items-center space-x-1 text-xs text-neutral-400">
                      <Eye className="w-4 h-4" />
                      <span>{featuredPost.views_count || 0} vues</span>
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
                  className="border border-[#dfe9dc] bg-white overflow-hidden hover:border-[#168238] transition-all flex flex-col justify-between group minimal-card"
                >
                  <div className="relative h-52 w-full bg-neutral-100 overflow-hidden">
                    <img
                      src={
                        post.cover_image ||
                        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop"
                      }
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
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

                      <h3 className="text-lg font-bold tracking-tight text-[#172015] group-hover:text-[#168238] transition-colors leading-snug line-clamp-2">
                        <Link href={`/actualites/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="text-xs text-[#566153] leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                      <Link
                        href={`/actualites/${post.slug}`}
                        className="inline-flex items-center space-x-1 text-xs font-bold text-[#168238] hover:text-[#0f6429]"
                      >
                        <span>Lire la suite</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <span className="flex items-center space-x-1 text-[11px] text-neutral-400">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{post.views_count || 0} vues</span>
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
