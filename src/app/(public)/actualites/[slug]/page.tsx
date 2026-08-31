import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Eye, Share2, Tag, ArrowRight } from "lucide-react";
import { MOCK_POSTS } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = MOCK_POSTS.find((p) => p.slug === slug) || MOCK_POSTS[0];

  if (!post) {
    notFound();
  }

  const relatedPosts = MOCK_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <article className="bg-white text-neutral-900 min-h-screen pb-20 rounded-none">
      {/* Header Breadcrumb Banner */}
      <div className="bg-neutral-950 text-white pt-32 sm:pt-40 pb-20 sm:pb-28 min-h-[46vh] flex items-center border-b-4 border-[#0F4C81] relative overflow-hidden rounded-none">
        <div className="absolute inset-0 z-0 opacity-80">
          <img src="/image3.jpg" alt="Article MUSACA" className="w-full h-full object-cover rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 w-full">
          <Link
            href="/actualites"
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-sky-400 hover:text-white transition-colors bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-none"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour au fil d&apos;actualités</span>
          </Link>

          <div className="space-y-3">
            <Badge variant="accent">{post.category?.name || "Actualités"}</Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              {post.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-300 uppercase tracking-wider font-semibold pt-4 border-t border-neutral-800">
            <span className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-[#0284C7]" />
              <span>{formatDate(post.published_at || post.created_at)}</span>
            </span>
            <span className="flex items-center space-x-2">
              <User className="w-4 h-4 text-[#0284C7]" />
              <span>Par {post.author?.full_name || "Direction MUSACA"}</span>
            </span>
            <span className="flex items-center space-x-2 text-neutral-400">
              <Eye className="w-4 h-4" />
              <span>{post.views_count || 1} vues</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Cover Image */}
        <div className="mb-10 border border-neutral-300 bg-neutral-100 rounded-none overflow-hidden">
          <img
            src={
              post.cover_image ||
              "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
            }
            alt={post.title}
            className="w-full h-auto max-h-[500px] object-cover rounded-none"
          />
        </div>

        {/* Article Summary Box */}
        <div className="p-6 bg-neutral-50 border border-neutral-300 rounded-none space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            Résumé de la publication
          </span>
          <p className="text-sm sm:text-base text-neutral-800 font-medium leading-relaxed">
            {post.summary}
          </p>
        </div>

        {/* Editorial Body Content */}
        <div className="prose prose-neutral max-w-none prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tight prose-h2:text-2xl prose-h2:border-b prose-h2:border-neutral-200 prose-h2:pb-2 prose-p:text-neutral-700 prose-p:leading-relaxed prose-p:text-base">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Post Footer & Share */}
        <div className="mt-12 pt-8 border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Tag className="w-4 h-4 text-[#0F4C81]" />
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
              Catégorie: {post.category?.name || "Institutionnel"}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
              Partager l&apos;article:
            </span>
            <button className="p-2 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-none transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-12 border-t-2 border-neutral-900 space-y-8">
            <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">
              Articles Similaires
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.id}
                  className="border border-neutral-200 bg-white p-5 rounded-none hover:border-[#0F4C81] transition-colors space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <Badge variant="outline">{rel.category?.name || "Actualités"}</Badge>
                    <h4 className="text-base font-bold uppercase tracking-tight text-neutral-900 hover:text-[#0F4C81]">
                      <Link href={`/actualites/${rel.slug}`}>{rel.title}</Link>
                    </h4>
                    <p className="text-xs text-neutral-500 line-clamp-2">{rel.summary}</p>
                  </div>
                  <Link
                    href={`/actualites/${rel.slug}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#0F4C81]"
                  >
                    <span>Consulter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
