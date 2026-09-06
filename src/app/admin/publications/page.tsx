"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Edit3, Trash2, Eye, Newspaper, CheckCircle2, Clock } from "lucide-react";
import { Post } from "@/types/database";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { formatDate } from "@/lib/utils";

export default function AdminPublicationsPage() {
  const { showToast } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [deleteModalPost, setDeleteModalPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("posts")
      .select("*, category:categories(name)")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("Erreur lors de la récupération des publications", "error");
    } else {
      setPosts(data as unknown as Post[]);
    }
    setIsLoading(false);
  };

  const filteredPosts = posts.filter((p) =>
    p.title?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression de la publication.", "error");
    } else {
      setPosts((prev) => prev.filter((p) => p.id !== id));
      showToast("La publication a été supprimée avec succès.", "success");
    }
    setDeleteModalPost(null);
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "published" ? "draft" : "published";
    const { error } = await supabase
      .from("posts")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      showToast("Erreur lors du changement de statut", "error");
      return;
    }

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          showToast(`Statut modifié en: ${newStatus}`, "info");
          return { ...p, status: newStatus as any };
        }
        return p;
      })
    );
  };

  return (
    <div className="space-y-6 rounded-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <Newspaper className="w-4 h-4" />
            <span>Gestion du contenu</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion des Publications
          </h1>
        </div>

        <Link href="/admin/publications/new">
          <Button variant="accent" size="md">
            <Plus className="w-4 h-4 mr-2" />
            <span>Créer un Nouvel Article</span>
          </Button>
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 border border-neutral-300 rounded-none">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-3.5" />
          <Input
            placeholder="Rechercher une publication..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 text-xs"
          />
        </div>

        <div className="text-xs text-neutral-500 font-bold uppercase tracking-wider">
          Total : {filteredPosts.length} articles
        </div>
      </div>

      {/* Table */}
      <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
            <tr>
              <th className="p-4">Titre</th>
              <th className="p-4">Catégorie</th>
              <th className="p-4">Statut</th>
              <th className="p-4">Vues</th>
              <th className="p-4">Date de Publication</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Chargement des publications...
                </td>
              </tr>
            ) : filteredPosts.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Aucune publication trouvée.
                </td>
              </tr>
            ) : (
              filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-neutral-50">
                  <td className="p-4 font-bold text-neutral-900 max-w-sm truncate">{post.title}</td>
                  <td className="p-4">
                    <Badge variant="outline">{post.category?.name || "Général"}</Badge>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleStatus(post.id, post.status)}
                      className="cursor-pointer focus:outline-none"
                      title="Cliquer pour changer le statut"
                    >
                      {post.status === "published" ? (
                        <Badge variant="success" className="flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          <span>Publié</span>
                        </Badge>
                      ) : (
                        <Badge variant="danger" className="flex items-center space-x-1">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>Brouillon</span>
                        </Badge>
                      )}
                    </button>
                  </td>
                  <td className="p-4 text-neutral-600 font-mono">{post.views_count || 0}</td>
                  <td className="p-4 text-neutral-500">{formatDate(post.published_at || post.created_at)}</td>
                  <td className="p-4 text-right space-x-2">
                    <Link href={`/actualites/${post.slug}`} target="_blank">
                      <button className="p-1.5 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-none">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </Link>
                    <Link href={`/admin/publications/${post.id}`}>
                      <button
                        className="p-1.5 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-none transition-colors"
                        title="Modifier cet article"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-[#0F4C81]" />
                      </button>
                    </Link>
                    <button
                      onClick={() => setDeleteModalPost(post)}
                      className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-none"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalPost && (
        <Modal
          isOpen={true}
          onClose={() => setDeleteModalPost(null)}
          title="Confirmer la Suppression"
        >
          <div className="space-y-4">
            <p className="text-xs text-neutral-700 leading-relaxed">
              Êtes-vous sûr de vouloir supprimer définitivement la publication :{" "}
              <strong className="text-neutral-900">{deleteModalPost.title}</strong> ?
            </p>
            <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-200">
              <Button variant="ghost" size="sm" onClick={() => setDeleteModalPost(null)}>
                Annuler
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(deleteModalPost.id)}>
                Supprimer Définitivement
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
