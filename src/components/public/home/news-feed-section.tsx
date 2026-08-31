import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, User, Eye, Newspaper } from "lucide-react";
import { Post } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

interface NewsFeedSectionProps {
  posts: Post[];
}

export function NewsFeedSection({ posts }: NewsFeedSectionProps) {
  const featuredPost = posts.find((p) => p.is_featured) || posts[0];
  const regularPosts = posts.filter((p) => p.id !== featuredPost?.id).slice(0, 3);

  return (
    <section className="py-20 bg-white text-neutral-900 border-b border-neutral-200 rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b-2 border-neutral-900">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81] mb-2">
              <Newspaper className="w-4 h-4 text-[#0284C7]" />
              <span>Fil d&apos;actualités & Médias</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">
              Dernières Publications
            </h2>
          </div>

          <Link
            href="/actualites"
            className="inline-flex items-center space-x-2 bg-neutral-900 text-white hover:bg-[#0F4C81] border border-neutral-900 px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors rounded-none mt-4 md:mt-0"
          >
            <span>Toutes les actualités</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Newsfeed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Featured Post (Big Editorial Block) */}
          {featuredPost && (
            <div className="lg:col-span-7 flex flex-col border border-neutral-200 bg-white rounded-none hover:border-[#0F4C81] transition-all group">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-neutral-100 rounded-none">
                <img
                  src={
                    featuredPost.cover_image ||
                    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
                  }
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-none"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="primary">{featuredPost.category?.name || "Actualités"}</Badge>
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                  <div className="flex items-center space-x-4 text-[11px] font-semibold tracking-wider uppercase text-sky-300">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(featuredPost.published_at || featuredPost.created_at)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5" />
                      <span>{featuredPost.author?.full_name || "MUSACA"}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-900 group-hover:text-[#0F4C81] transition-colors leading-snug">
                    <Link href={`/actualites/${featuredPost.slug}`}>{featuredPost.title}</Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {featuredPost.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <Link
                    href={`/actualites/${featuredPost.slug}`}
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#0F4C81] hover:text-[#0A365C]"
                  >
                    <span>Lire l&apos;article complet</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <div className="flex items-center space-x-1 text-neutral-400 text-[11px]">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{featuredPost.views_count || 0} vues</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Posts Stack */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {regularPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col sm:flex-row border border-neutral-200 bg-white rounded-none hover:border-[#0F4C81] transition-all group overflow-hidden"
              >
                <div className="sm:w-44 h-40 sm:h-auto shrink-0 bg-neutral-100 overflow-hidden relative">
                  <img
                    src={
                      post.cover_image ||
                      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop"
                    }
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-none"
                  />
                  <div className="absolute top-2 left-2 sm:hidden">
                    <Badge variant="accent">{post.category?.name || "Actualités"}</Badge>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <div className="space-y-2">
                    <div className="hidden sm:block">
                      <Badge variant="accent">{post.category?.name || "Actualités"}</Badge>
                    </div>
                    <h4 className="text-sm font-bold uppercase tracking-tight text-neutral-900 group-hover:text-[#0F4C81] transition-colors line-clamp-2">
                      <Link href={`/actualites/${post.slug}`}>{post.title}</Link>
                    </h4>
                    <p className="text-xs text-neutral-500 line-clamp-2">{post.summary}</p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-neutral-400 font-semibold tracking-wider uppercase pt-2 border-t border-neutral-100">
                    <span>{formatDate(post.published_at || post.created_at)}</span>
                    <Link
                      href={`/actualites/${post.slug}`}
                      className="text-[#0F4C81] hover:underline font-bold"
                    >
                      Lire →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
