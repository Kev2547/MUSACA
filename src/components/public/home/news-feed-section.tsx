"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User, ArrowUpRight, Newspaper } from "lucide-react";
import { Post } from "@/types/database";
import { formatDate } from "@/lib/utils";

interface NewsFeedSectionProps {
  posts: Post[];
}

export function NewsFeedSection({ posts }: NewsFeedSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "Toutes les actualités" },
    { id: "sante", label: "Santé & Soins", match: "Santé" },
    { id: "wash", label: "WASH & Hygiène", match: "Eau" },
    { id: "protection", label: "Gouvernance & Droits", match: "Mobilisation" },
  ];

  const filteredPosts = activeCategory === "all"
    ? posts
    : posts.filter((p) => {
        const cat = categories.find((c) => c.id === activeCategory);
        return cat?.match && p.category?.name?.includes(cat.match);
      });

  const featuredPost = filteredPosts[0] || posts[0];
  const secondaryPosts = filteredPosts.slice(1, 3);

  return (
    <section className="py-16 lg:py-24 bg-[#fbfdf9] text-[#172015] border-b border-[#dfe9dc] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Title & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#dfe9dc]">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 section-kicker">
              <Newspaper className="w-3.5 h-3.5" />
              Actualités & Communiqués
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172015]">
              Dernières nouvelles de la mutuelle
            </h2>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 text-xs font-bold transition-all border cursor-pointer ${
                    isActive
                      ? "bg-[#168238] text-white border-[#168238] shadow-sm"
                      : "bg-white text-[#566153] border-[#dfe9dc] hover:border-[#168238] hover:text-[#168238]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Layout: 1 Large Lead Feature on Top + 2 Secondary Columns Below */}
        <div className="space-y-8">
          
          {/* Main Lead Story */}
          {featuredPost && (
            <article className="group bg-white border border-[#dfe9dc] hover:border-[#168238] transition-all duration-300 minimal-card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Lead Image (7 cols) */}
                <Link
                  href={`/actualites/${featuredPost.slug}`}
                  className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] overflow-hidden bg-[#102017] block"
                >
                  <Image
                    src={
                      featuredPost.cover_image ||
                      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
                    }
                    alt={featuredPost.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102017]/70 via-transparent to-transparent lg:hidden" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#102017]/90 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 border border-white/10">
                      {featuredPost.category?.name || "À la une"}
                    </span>
                  </div>
                </Link>

                {/* Lead Content (5 cols) */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs font-semibold text-[#82927e]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#168238]" />
                        <span>{formatDate(featuredPost.published_at || featuredPost.created_at)}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#168238]" />
                        <span>{featuredPost.author?.full_name || "Direction MUSACA"}</span>
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-2xl font-black tracking-tight text-[#172015] group-hover:text-[#168238] transition-colors leading-snug">
                      <Link href={`/actualites/${featuredPost.slug}`}>
                        {featuredPost.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#566153] leading-relaxed line-clamp-4">
                      {featuredPost.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#edf3ea] flex items-center justify-between">
                    <Link
                      href={`/actualites/${featuredPost.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#168238] text-white hover:bg-[#0f6429] text-xs font-bold uppercase tracking-wider transition-colors group/btn"
                    >
                      <span>Lire l&apos;article</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>

                    <span className="text-xs font-semibold text-[#82927e]">
                      {featuredPost.views_count || 0} consultations
                    </span>
                  </div>
                </div>

              </div>
            </article>
          )}

          {/* Secondary 2-Column Grid Below */}
          {secondaryPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryPosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white border border-[#dfe9dc] hover:border-[#168238] transition-all duration-300 minimal-card overflow-hidden flex flex-col justify-between"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    {/* Thumbnail (5 cols on sm screens) */}
                    <Link
                      href={`/actualites/${post.slug}`}
                      className="sm:col-span-5 relative min-h-[180px] sm:min-h-full overflow-hidden bg-[#102017] block"
                    >
                      <Image
                        src={
                          post.cover_image ||
                          "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop"
                        }
                        alt={post.title}
                        fill
                        sizes="(min-width: 768px) 25vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 sm:hidden">
                        <span className="bg-[#102017]/85 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                          {post.category?.name || "Actualités"}
                        </span>
                      </div>
                    </Link>

                    {/* Content (7 cols) */}
                    <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#168238] bg-[#edf8e7] px-2 py-0.5">
                            {post.category?.name || "Actualités"}
                          </span>
                          <span className="text-[11px] font-semibold text-[#82927e]">
                            {formatDate(post.published_at || post.created_at)}
                          </span>
                        </div>

                        <h4 className="text-base font-bold tracking-tight text-[#172015] group-hover:text-[#168238] transition-colors leading-snug line-clamp-2">
                          <Link href={`/actualites/${post.slug}`}>
                            {post.title}
                          </Link>
                        </h4>

                        <p className="text-xs text-[#566153] leading-relaxed line-clamp-2">
                          {post.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#edf3ea] flex items-center justify-between">
                        <Link
                          href={`/actualites/${post.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#168238] hover:text-[#0f6429] group/link"
                        >
                          <span>Lire l&apos;article</span>
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>

        {/* Bottom Explorer Link */}
        <div className="mt-10 text-center">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#566153] hover:text-[#168238] transition-colors uppercase tracking-wider"
          >
            <span>Accéder à toutes les publications et archives</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
