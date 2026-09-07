import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ArrowLeft, Calendar, User, Eye, Tag, ArrowRight } from "lucide-react";
import { MOCK_POSTS } from "@/lib/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import {
  ShareButtons,
  ViewTracker,
  CommentsSection,
} from "@/components/public/article-interactive";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPost(slug: string) {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("*, category:categories(*), author:profiles(*)")
      .eq("slug", slug)
      .single();

    if (!error && data) {
      return data;
    }
  } catch {
    // Supabase query failed, fall back to mock
  }

  // Fallback to mock data
  return MOCK_POSTS.find((p) => p.slug === slug) || null;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://musaca.org";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Article non trouvé",
    };
  }

  const coverImage =
    post.cover_image ||
    `${siteUrl}/image3.jpg`;

  return {
    title: `${post.title}`,
    description: post.summary,
    alternates: {
      canonical: `/actualites/${post.slug}`,
    },
    authors: [{ name: post.author?.full_name || "Direction MUSACA" }],
    publisher: "Mutuelle de Santé Canaan",
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `/actualites/${post.slug}`,
      type: "article",
      publishedTime: post.published_at || post.created_at,
      modifiedTime: post.updated_at || post.published_at || post.created_at,
      authors: [post.author?.full_name || "Direction MUSACA"],
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [coverImage],
    },
  };
}

export const dynamicParams = true;

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  // Fetch related posts
  let relatedPosts: any[] = [];
  try {
    const { data } = await supabase
      .from("posts")
      .select("*, category:categories(*)")
      .neq("id", post.id)
      .limit(2);
    if (data && data.length > 0) {
      relatedPosts = data;
    }
  } catch {
    relatedPosts = MOCK_POSTS.filter((p) => p.slug !== slug).slice(0, 2);
  }

  if (relatedPosts.length === 0) {
    relatedPosts = MOCK_POSTS.filter((p) => p.slug !== slug).slice(0, 2);
  }

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.summary,
    image: [post.cover_image || `${siteUrl}/image3.jpg`],
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.published_at || post.created_at,
    author: {
      "@type": "Organization",
      name: post.author?.full_name || "Direction MUSACA",
    },
    publisher: {
      "@type": "Organization",
      name: "Mutuelle de Santé Canaan",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.jpg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/actualites/${post.slug}`,
    },
  };

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Actualités",
        item: `${siteUrl}/actualites`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}/actualites/${post.slug}`,
      },
    ],
  };

  return (
    <article className="bg-[#fbfdf9] text-[#172015] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      {/* Article Header Banner */}
      <div className="bg-[#102017] text-white pt-32 sm:pt-40 pb-20 sm:pb-28 min-h-[46vh] flex items-center border-b border-[#dfe9dc] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-70">
          <img
            src={post.cover_image || "/image3.jpg"}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/90 via-[#102017]/70 to-[#102017]/40" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 w-full">
          <Link
            href="/actualites"
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#f2d64b] hover:text-white transition-colors bg-white/8 border border-white/12 px-3 py-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour au fil d&apos;actualités</span>
          </Link>

          <div className="space-y-3">
            <Badge variant="accent">{post.category?.name || "Actualités"}</Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {post.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-300 uppercase tracking-wider font-semibold pt-4 border-t border-neutral-800">
            <span className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-[#f2d64b]" />
              <span>{formatDate(post.published_at || post.created_at)}</span>
            </span>
            <span className="flex items-center space-x-2">
              <User className="w-4 h-4 text-[#f2d64b]" />
              <span>Par {post.author?.full_name || "Direction MUSACA"}</span>
            </span>
            <span className="flex items-center space-x-2 text-neutral-300">
              <Eye className="w-4 h-4 text-[#f2d64b]" />
              <ViewTracker postId={post.id} initialViews={post.views_count || 0} />
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Cover Image */}
        {post.cover_image && (
          <div className="mb-10 border border-[#dfe9dc] bg-[#f1f6ee] overflow-hidden minimal-card">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-auto max-h-[520px] object-cover"
            />
          </div>
        )}

        {/* Article Summary Box */}
        {post.summary && (
          <div className="p-6 bg-white border border-[#dfe9dc] space-y-2 minimal-card mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#168238] block">
              Résumé de la publication
            </span>
            <p className="text-sm sm:text-base text-[#44503f] font-medium leading-relaxed">
              {post.summary}
            </p>
          </div>
        )}

        {/* Editorial Body Content */}
        <div className="prose prose-neutral max-w-none prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tight prose-h2:text-2xl prose-h2:border-b prose-h2:border-neutral-200 prose-h2:pb-2 prose-p:text-neutral-700 prose-p:leading-relaxed prose-p:text-base">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Post Footer & Social Share */}
        <div className="mt-12 pt-8 border-t border-neutral-300 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center space-x-2">
            <Tag className="w-4 h-4 text-[#168238]" />
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
              Catégorie : {post.category?.name || "Institutionnel"}
            </span>
          </div>

          <ShareButtons title={post.title} />
        </div>

        {/* Comments Section */}
        <CommentsSection postId={post.id} />

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#dfe9dc] space-y-8">
            <h3 className="text-xl font-extrabold tracking-tight text-[#172015] uppercase">
              Articles Similaires
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.id}
                  className="border border-[#dfe9dc] bg-white p-5 hover:border-[#168238] transition-colors space-y-3 flex flex-col justify-between minimal-card"
                >
                  <div className="space-y-2">
                    <Badge variant="outline">{rel.category?.name || "Actualités"}</Badge>
                    <h4 className="text-base font-bold tracking-tight text-[#172015] hover:text-[#168238]">
                      <Link href={`/actualites/${rel.slug}`}>{rel.title}</Link>
                    </h4>
                    <p className="text-xs text-neutral-500 line-clamp-2">{rel.summary}</p>
                  </div>
                  <Link
                    href={`/actualites/${rel.slug}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-[#168238]"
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
