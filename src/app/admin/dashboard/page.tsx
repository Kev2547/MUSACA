"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Newspaper,
  FolderKanban,
  Image as ImageIcon,
  Mail,
  Plus,
  ArrowRight,
  TrendingUp,
  Clock,
  Eye,
  MessageSquare
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { Post } from "@/types/database";

export default function AdminDashboardPage() {
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    totalViews: 0,
    activeProjects: 0,
    galleryMedia: 0,
    messagesCount: 0,
    commentsCount: 0,
    partnersCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [filterPeriod, setFilterPeriod] = useState<"all" | "month" | "week">("all");

  useEffect(() => {
    fetchDashboardData();
  }, [filterPeriod]);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    
    try {
      let query = supabase.from("posts").select("*, category:categories(name)").order("created_at", { ascending: false });

      if (filterPeriod === "month") {
        const lastMonth = new Date();
        lastMonth.setMonth(lastMonth.getMonth() - 1);
        query = query.gte("created_at", lastMonth.toISOString());
      } else if (filterPeriod === "week") {
        const lastWeek = new Date();
        lastWeek.setDate(lastWeek.getDate() - 7);
        query = query.gte("created_at", lastWeek.toISOString());
      }

      const { data: posts } = await query;

      // Fetch other stats
      const [projectsRes, mediaRes, messagesRes, commentsRes, partnersRes] = await Promise.all([
        supabase.from("projects").select("*", { count: "exact", head: true }),
        supabase.from("gallery_media").select("*", { count: "exact", head: true }),
        supabase.from("contact_messages").select("*", { count: "exact", head: true }),
        supabase.from("comments").select("*", { count: "exact", head: true }),
        supabase.from("partners").select("*", { count: "exact", head: true }),
      ]);

      const postList = (posts || []) as unknown as Post[];
      setRecentPosts(postList.slice(0, 5));
      const totalViews = postList.reduce((sum, post) => sum + (Number(post.views_count) || 0), 0);
      
      setStats({
        totalPosts: postList.length,
        publishedPosts: postList.filter((p) => p.status === "published").length,
        totalViews,
        activeProjects: projectsRes.count || 0,
        galleryMedia: mediaRes.count || 0,
        messagesCount: messagesRes.count || 0,
        commentsCount: commentsRes.count || 0,
        partnersCount: partnersRes.count || 0,
      });
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    { title: "Vues des Articles", value: stats.totalViews, subtitle: "Lectures cumulées en direct", icon: Eye, color: "border border-neutral-300" },
    { title: "Articles Publiés", value: stats.publishedPosts, subtitle: `${stats.totalPosts} articles au total`, icon: TrendingUp, color: "border border-neutral-300" },
    { title: "Commentaires", value: stats.commentsCount, subtitle: "Avis & réactions reçus", icon: MessageSquare, color: "border border-neutral-300" },
    { title: "Projets Actifs", value: stats.activeProjects, subtitle: "Programmes de santé & WASH", icon: FolderKanban, color: "border border-neutral-300" },
    { title: "Médias Galerie", value: stats.galleryMedia, subtitle: "Photos de terrain", icon: ImageIcon, color: "border border-neutral-300" },
    { title: "Messages Reçus", value: stats.messagesCount, subtitle: "Formulaire de contact", icon: Mail, color: "border border-neutral-300" },
  ];

  return (
    <div className="space-y-8 rounded-none">
      {/* Top Welcome Header */}
      <div className="bg-neutral-950 text-white p-8 border-b-4 border-[#0F4C81] flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-none">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block">
            Tableau de Bord Administratif
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            Vue d&apos;ensemble MUSACA
          </h1>
          <p className="text-xs text-neutral-400">
            Gestion du contenu institutionnel, des publications médias, des projets et des messages d&apos;information.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/admin/publications/new">
            <Button variant="accent" size="md">
              <Plus className="w-4 h-4 mr-2" />
              <span>Créer un Article</span>
            </Button>
          </Link>
          <Link href="/admin/projets">
            <Button variant="outline" size="md" className="text-white border-neutral-700 hover:bg-neutral-900">
              <Plus className="w-4 h-4 mr-2" />
              <span>Nouveau Projet</span>
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex justify-end">
        <select
          value={filterPeriod}
          onChange={(e) => setFilterPeriod(e.target.value as any)}
          className="text-xs font-bold uppercase tracking-wider p-2 border border-neutral-300 bg-white text-neutral-700 rounded-none focus:outline-none focus:border-[#0F4C81]"
        >
          <option value="all">Depuis le début</option>
          <option value="month">Ce mois-ci</option>
          <option value="week">Cette semaine</option>
        </select>
      </div>

      {/* Stats Widgets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} className={`${stat.color} rounded-none bg-white hover:border-[#0F4C81] transition-colors`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                  {stat.title}
                </CardTitle>
                <div className="p-2 bg-neutral-100 text-[#0F4C81] rounded-none">
                  <Icon className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black uppercase text-neutral-900">
                  {isLoading ? "..." : stat.value}
                </div>
                <p className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider mt-1">
                  {stat.subtitle}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity Table & Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Articles */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-300 pb-3">
            <h2 className="text-lg font-black uppercase tracking-tight text-neutral-900">
              Dernières Publications
            </h2>
            <Link
              href="/admin/publications"
              className="text-xs font-bold uppercase tracking-wider text-[#0F4C81] hover:underline flex items-center space-x-1"
            >
              <span>Gérer tout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
                <tr>
                  <th className="p-4">Titre</th>
                  <th className="p-4">Vues</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 font-medium">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-neutral-500">
                      Chargement...
                    </td>
                  </tr>
                ) : recentPosts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-neutral-500">
                      Aucune publication trouvée.
                    </td>
                  </tr>
                ) : (
                  recentPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-neutral-50">
                      <td className="p-4 font-bold text-neutral-900 max-w-xs truncate">{post.title}</td>
                      <td className="p-4 text-neutral-600 font-bold flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {post.views_count || 0}
                      </td>
                      <td className="p-4">
                        {post.status === "published" ? (
                          <Badge variant="success">Publié</Badge>
                        ) : (
                          <Badge variant="danger">Brouillon</Badge>
                        )}
                      </td>
                      <td className="p-4 text-neutral-500">{formatDate(post.published_at || post.created_at)}</td>
                      <td className="p-4 text-right">
                        <Link
                          href={`/admin/publications`}
                          className="text-[#0F4C81] hover:underline font-bold"
                        >
                          Éditer
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Shortcuts */}
        <div className="lg:col-span-4 space-y-4">
          <div className="border-b border-neutral-300 pb-3">
            <h2 className="text-lg font-black uppercase tracking-tight text-neutral-900">
              Accès Rapides
            </h2>
          </div>

          <div className="space-y-3">
            <Link href="/admin/publications/new" className="block">
              <div className="p-4 bg-white border border-neutral-300 hover:border-[#0F4C81] transition-colors rounded-none flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Rédiger un article</h4>
                  <p className="text-[11px] text-neutral-500">Ajouter du contenu au fil d&apos;actualités</p>
                </div>
                <Newspaper className="w-5 h-5 text-[#0F4C81]" />
              </div>
            </Link>

            <Link href="/admin/commentaires" className="block">
              <div className="p-4 bg-white border border-neutral-300 hover:border-[#0F4C81] transition-colors rounded-none flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Commentaires</h4>
                  <p className="text-[11px] text-neutral-500">Modérer les avis du public</p>
                </div>
                <MessageSquare className="w-5 h-5 text-[#0F4C81]" />
              </div>
            </Link>

            <Link href="/admin/messages" className="block">
              <div className="p-4 bg-white border border-neutral-300 hover:border-[#0F4C81] transition-colors rounded-none flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Boîte de Réception</h4>
                  <p className="text-[11px] text-neutral-500">Consulter les messages de contact</p>
                </div>
                <Mail className="w-5 h-5 text-[#0F4C81]" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
