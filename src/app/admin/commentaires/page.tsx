"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Trash2, CheckCircle, XCircle, Eye } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { formatDate } from "@/lib/utils";

interface Comment {
  id: string;
  post_id: string;
  author_name: string;
  author_email: string;
  content: string;
  is_approved: boolean;
  created_at: string;
  posts: { title: string };
}

export default function AdminCommentsPage() {
  const { showToast } = useToast();
  const [comments, setComments] = useState<Comment[]>([]);
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("comments")
      .select("*, posts(title)")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("Erreur lors du chargement des commentaires", "error");
    } else {
      setComments(data as unknown as Comment[]);
    }
    setIsLoading(false);
  };

  const toggleApprovalStatus = async (id: string, currentStatus: boolean) => {
    const nextState = !currentStatus;
    const { error } = await supabase
      .from("comments")
      .update({ is_approved: nextState })
      .eq("id", id);

    if (error) {
      showToast("Erreur lors de la mise à jour.", "error");
    } else {
      setComments(
        comments.map((c) => (c.id === id ? { ...c, is_approved: nextState } : c))
      );
      showToast(nextState ? "Commentaire approuvé" : "Commentaire masqué", "info");
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("comments").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setComments(comments.filter((c) => c.id !== id));
      showToast("Commentaire supprimé.", "success");
      setSelectedComment(null);
    }
  };

  return (
    <div className="space-y-6 rounded-none">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#0F4C81]">
            <MessageSquare className="w-4 h-4" />
            <span>Interactions Publiques</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
            Gestion des Commentaires
          </h1>
        </div>
      </div>

      <div className="border border-neutral-300 bg-white rounded-none overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-neutral-100 border-b border-neutral-300 text-neutral-800 uppercase font-black tracking-wider">
            <tr>
              <th className="p-4">Auteur</th>
              <th className="p-4">Article</th>
              <th className="p-4">Commentaire (Aperçu)</th>
              <th className="p-4">Statut</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 font-medium">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Chargement des commentaires...
                </td>
              </tr>
            ) : comments.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">
                  Aucun commentaire trouvé.
                </td>
              </tr>
            ) : (
              comments.map((comment) => (
                <tr key={comment.id} className="hover:bg-neutral-50">
                  <td className="p-4 text-neutral-900">
                    <div className="font-bold">{comment.author_name}</div>
                    <div className="text-[10px] text-neutral-500 font-mono">
                      {comment.author_email || "Aucun email"}
                    </div>
                  </td>
                  <td className="p-4 text-neutral-800 font-semibold max-w-xs truncate">
                    {comment.posts?.title}
                  </td>
                  <td className="p-4 text-neutral-600 truncate max-w-[200px]">
                    {comment.content}
                  </td>
                  <td className="p-4">
                    {comment.is_approved ? (
                      <Badge variant="success">Publié</Badge>
                    ) : (
                      <Badge variant="danger">Masqué</Badge>
                    )}
                  </td>
                  <td className="p-4 text-neutral-500">{formatDate(comment.created_at)}</td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => toggleApprovalStatus(comment.id, comment.is_approved)}
                      className={`p-1.5 border hover:bg-neutral-100 rounded-none ${
                        comment.is_approved ? "border-red-200 text-red-600" : "border-green-200 text-green-600"
                      }`}
                      title={comment.is_approved ? "Masquer" : "Approuver"}
                    >
                      {comment.is_approved ? <XCircle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => setSelectedComment(comment)}
                      className="p-1.5 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-none"
                      title="Lire le commentaire"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-none"
                      title="Supprimer"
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

      {selectedComment && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedComment(null)}
          title="Détails du Commentaire"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-none space-y-1">
              <p>
                <strong>Auteur :</strong> {selectedComment.author_name}
              </p>
              <p>
                <strong>Email :</strong> {selectedComment.author_email || "Non renseigné"}
              </p>
              <p>
                <strong>Article :</strong> {selectedComment.posts?.title}
              </p>
              <p>
                <strong>Date :</strong> {formatDate(selectedComment.created_at)}
              </p>
            </div>

            <div className="p-4 border border-neutral-300 bg-white rounded-none text-neutral-800 leading-relaxed font-normal whitespace-pre-wrap">
              {selectedComment.content}
            </div>

            <div className="flex justify-end pt-4 border-t border-neutral-200 space-x-3">
              <button
                onClick={() => toggleApprovalStatus(selectedComment.id, selectedComment.is_approved)}
                className="px-3 py-1.5 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 font-bold uppercase tracking-wider text-xs rounded-none"
              >
                {selectedComment.is_approved ? "Masquer" : "Approuver"}
              </button>
              <button
                onClick={() => handleDelete(selectedComment.id)}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs rounded-none"
              >
                Supprimer
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
