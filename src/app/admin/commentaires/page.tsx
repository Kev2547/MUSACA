"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Trash2, CheckCircle, XCircle, Eye, Reply, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { formatDate } from "@/lib/utils";

interface Comment {
  id: string;
  post_id: string;
  author_name: string;
  author_email: string;
  content: string;
  parent_id?: string | null;
  status?: string;
  is_approved?: boolean;
  created_at: string;
  posts?: { title: string };
}

export default function AdminCommentsPage() {
  const { showToast } = useToast();
  const [comments, setComments] = useState<Comment[]>([]);
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [isSendingReply, setIsSendingReply] = useState(false);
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

  const isApproved = (c: Comment) => c.status === "approved" || c.is_approved === true;

  const toggleApprovalStatus = async (comment: Comment) => {
    const currentStatus = isApproved(comment);
    const nextApproved = !currentStatus;
    const nextStatus = nextApproved ? "approved" : "hidden";

    const { error } = await supabase
      .from("comments")
      .update({
        status: nextStatus,
        is_approved: nextApproved,
      })
      .eq("id", comment.id);

    if (error) {
      showToast("Impossible de mettre à jour le statut du commentaire.", "error");
    } else {
      setComments(
        comments.map((c) =>
          c.id === comment.id
            ? { ...c, status: nextStatus, is_approved: nextApproved }
            : c
        )
      );
      if (selectedComment && selectedComment.id === comment.id) {
        setSelectedComment({ ...selectedComment, status: nextStatus, is_approved: nextApproved });
      }
      showToast(nextApproved ? "Commentaire approuvé et visible" : "Commentaire masqué", "info");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer définitivement ce commentaire ?")) return;
    const { error } = await supabase.from("comments").delete().eq("id", id);
    if (error) {
      showToast("Erreur lors de la suppression.", "error");
    } else {
      setComments(comments.filter((c) => c.id !== id));
      showToast("Commentaire supprimé.", "success");
      setSelectedComment(null);
    }
  };

  const handleSendAdminReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComment || !replyContent.trim()) return;

    setIsSendingReply(true);
    try {
      const { data, error } = await supabase
        .from("comments")
        .insert([
          {
            post_id: selectedComment.post_id,
            parent_id: selectedComment.id,
            author_name: "Administration MUSACA",
            author_email: "direction@musaca.org",
            content: replyContent.trim(),
            status: "approved",
            is_approved: true,
          },
        ])
        .select("*, posts(title)")
        .single();

      if (error) throw error;

      setComments([data as unknown as Comment, ...comments]);
      setReplyContent("");
      showToast("Réponse officielle publiée avec succès !", "success");
      setSelectedComment(null);
    } catch {
      showToast("Impossible d'envoyer la réponse. Veuillez réessayer.", "error");
    } finally {
      setIsSendingReply(false);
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
            Gestion & Modération des Commentaires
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
                  Aucun commentaire enregistré pour l&apos;instant.
                </td>
              </tr>
            ) : (
              comments.map((comment) => {
                const approved = isApproved(comment);
                return (
                  <tr key={comment.id} className="hover:bg-neutral-50">
                    <td className="p-4 text-neutral-900">
                      <div className="font-bold flex items-center space-x-1.5">
                        <span>{comment.author_name}</span>
                        {comment.parent_id && (
                          <span className="text-[9px] bg-sky-100 text-sky-800 px-1 font-mono uppercase">
                            Réponse
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-neutral-500 font-mono">
                        {comment.author_email || "Aucun email"}
                      </div>
                    </td>
                    <td className="p-4 text-neutral-800 font-semibold max-w-xs truncate">
                      {comment.posts?.title || "Article lié"}
                    </td>
                    <td className="p-4 text-neutral-600 truncate max-w-[220px]">
                      {comment.content}
                    </td>
                    <td className="p-4">
                      {approved ? (
                        <Badge variant="success">Publié</Badge>
                      ) : (
                        <Badge variant="danger">Masqué</Badge>
                      )}
                    </td>
                    <td className="p-4 text-neutral-500">{formatDate(comment.created_at)}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => toggleApprovalStatus(comment)}
                        className={`p-1.5 border hover:bg-neutral-100 rounded-none transition-colors ${
                          approved ? "border-amber-200 text-amber-700" : "border-green-200 text-green-600"
                        }`}
                        title={approved ? "Masquer ce commentaire" : "Approuver ce commentaire"}
                      >
                        {approved ? <XCircle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => {
                          setSelectedComment(comment);
                          setReplyContent("");
                        }}
                        className="p-1.5 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 rounded-none transition-colors"
                        title="Détails et Répondre"
                      >
                        <Reply className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-none transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {selectedComment && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedComment(null)}
          title="Détails du Commentaire & Réponse"
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-none space-y-1">
              <p>
                <strong>Auteur :</strong> {selectedComment.author_name} ({selectedComment.author_email || "Email non renseigné"})
              </p>
              <p>
                <strong>Article :</strong> {selectedComment.posts?.title || "Article lié"}
              </p>
              <p>
                <strong>Date :</strong> {formatDate(selectedComment.created_at)}
              </p>
              <p>
                <strong>Statut :</strong>{" "}
                {isApproved(selectedComment) ? (
                  <span className="text-emerald-700 font-bold uppercase">Publié / Visible</span>
                ) : (
                  <span className="text-red-700 font-bold uppercase">Masqué</span>
                )}
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 block mb-1">
                Message du visiteur :
              </span>
              <div className="p-4 border border-neutral-300 bg-white rounded-none text-neutral-800 leading-relaxed font-normal whitespace-pre-wrap">
                {selectedComment.content}
              </div>
            </div>

            <form onSubmit={handleSendAdminReply} className="space-y-3 pt-3 border-t border-neutral-200">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-800 block">
                Répondre officiellement en tant qu&apos;Administration MUSACA :
              </label>
              <Textarea
                rows={3}
                placeholder="Rédigez la réponse institutionnelle..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                required
              />
              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={() => toggleApprovalStatus(selectedComment)}
                  className="px-3 py-1.5 border border-neutral-300 hover:bg-neutral-100 text-neutral-700 font-bold uppercase tracking-wider text-xs rounded-none"
                >
                  {isApproved(selectedComment) ? "Masquer le commentaire" : "Approuver le commentaire"}
                </button>

                <Button variant="accent" size="sm" type="submit" disabled={isSendingReply}>
                  <Send className="w-3 h-3 mr-1.5" />
                  <span>{isSendingReply ? "Publication..." : "Envoyer la réponse"}</span>
                </Button>
              </div>
            </form>
          </div>
        </Modal>
      )}
    </div>
  );
}
