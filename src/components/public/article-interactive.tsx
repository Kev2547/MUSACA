"use client";

import React, { useState, useEffect } from "react";
import {
  Share2,
  Copy,
  Check,
  MessageSquare,
  Send,
  CornerDownRight,
  User,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/utils";

interface ShareButtonsProps {
  title: string;
  url?: string;
}

export function ShareButtons({ title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  const handleCopy = async () => {
    if (!pageUrl) return;
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);

  const shareWhatsapp = `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`;
  const shareFacebook = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const shareTwitter = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
  const shareLinkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-bold uppercase tracking-widest text-[#566153] mr-2">
        Partager :
      </span>

      {/* WhatsApp */}
      <a
        href={shareWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center space-x-1 rounded-none shadow-xs"
        title="Partager sur WhatsApp"
      >
        <span>WhatsApp</span>
      </a>

      {/* Facebook */}
      <a
        href={shareFacebook}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 bg-[#1877F2] text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center space-x-1 rounded-none shadow-xs"
        title="Partager sur Facebook"
      >
        <span>Facebook</span>
      </a>

      {/* X / Twitter */}
      <a
        href={shareTwitter}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center space-x-1 rounded-none shadow-xs"
        title="Partager sur X (Twitter)"
      >
        <span>X / Twitter</span>
      </a>

      {/* LinkedIn */}
      <a
        href={shareLinkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 bg-[#0A66C2] text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center space-x-1 rounded-none shadow-xs"
        title="Partager sur LinkedIn"
      >
        <span>LinkedIn</span>
      </a>

      {/* Copy Link */}
      <button
        onClick={handleCopy}
        className="px-3 py-1.5 border border-[#dfe9dc] bg-white text-[#172015] text-xs font-bold uppercase tracking-wider hover:bg-[#edf8e7] hover:border-[#168238] transition-colors flex items-center space-x-1.5 rounded-none shadow-xs cursor-pointer"
        title="Copier le lien direct de l'article"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-700">Lien copié !</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-neutral-500" />
            <span>Copier le lien</span>
          </>
        )}
      </button>
    </div>
  );
}

interface ViewTrackerProps {
  postId: string;
  initialViews?: number;
}

export function ViewTracker({ postId, initialViews = 0 }: ViewTrackerProps) {
  const [views, setViews] = useState(initialViews);

  useEffect(() => {
    if (!postId) return;

    const track = async () => {
      try {
        // Try calling RPC increment_post_views
        const { error } = await supabase.rpc("increment_post_views", {
          post_id: postId,
        });

        if (!error) {
          setViews((v) => v + 1);
        } else {
          // Fallback direct increment if RPC is not deployed yet
          const { data } = await supabase
            .from("posts")
            .select("views_count")
            .eq("id", postId)
            .single();

          if (data) {
            const nextViews = (data.views_count || 0) + 1;
            await supabase.from("posts").update({ views_count: nextViews }).eq("id", postId);
            setViews(nextViews);
          }
        }
      } catch {
        // Ignore silent errors for views
      }
    };

    track();
  }, [postId]);

  return <span>{views} vues</span>;
}

interface CommentItem {
  id: string;
  post_id: string;
  author_name: string;
  author_email: string;
  content: string;
  parent_id?: string | null;
  status: string;
  created_at: string;
}

export function CommentsSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [replyTo, setReplyTo] = useState<CommentItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("comments")
        .select("*")
        .eq("post_id", postId)
        .eq("status", "approved")
        .order("created_at", { ascending: true });

      if (!error && data) {
        setComments(data as CommentItem[]);
      }
    } catch {
      // Table might not exist yet if user hasn't run updates_comments_views.sql
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    setIsSubmitting(true);
    setSuccessMessage(null);

    try {
      const newComment = {
        post_id: postId,
        author_name: name.trim(),
        author_email: email.trim() || "visiteur@musaca.org",
        content: content.trim(),
        parent_id: replyTo ? replyTo.id : null,
        status: "approved",
      };

      const { data, error } = await supabase
        .from("comments")
        .insert([newComment])
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setComments([...comments, data as CommentItem]);
        setContent("");
        setReplyTo(null);
        setSuccessMessage("Votre commentaire a été publié avec succès. Merci pour votre contribution !");
      }
    } catch (err: any) {
      setSuccessMessage("Une erreur est survenue lors de l'envoi de votre commentaire.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Group top-level comments and their replies
  const rootComments = comments.filter((c) => !c.parent_id);
  const getReplies = (parentId: string) => comments.filter((c) => c.parent_id === parentId);

  return (
    <div className="mt-16 pt-12 border-t border-[#dfe9dc] space-y-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-[#edf8e7] text-[#168238] border border-[#dfe9dc]">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#172015]">
            Commentaires ({comments.length})
          </h3>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="text-xs text-neutral-400 py-6 text-center">Chargement des commentaires...</div>
        ) : rootComments.length === 0 ? (
          <div className="p-6 bg-white border border-[#dfe9dc] text-center space-y-2 minimal-card">
            <p className="text-xs font-bold uppercase tracking-wider text-[#566153]">
              Aucun commentaire pour cet article.
            </p>
            <p className="text-xs text-neutral-500">
              Soyez le premier à partager votre avis ou poser une question à notre équipe !
            </p>
          </div>
        ) : (
          rootComments.map((comment) => {
            const replies = getReplies(comment.id);
            return (
              <div key={comment.id} className="space-y-3">
                <div className="p-5 bg-white border border-[#dfe9dc] space-y-3 minimal-card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 bg-[#168238]/15 text-[#168238] font-bold text-xs flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-[#172015] uppercase tracking-wider">
                        {comment.author_name}
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-mono">
                      {formatDate(comment.created_at)}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#44503f] leading-relaxed">
                    {comment.content}
                  </p>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        setReplyTo(comment);
                        const formElem = document.getElementById("comment-form");
                        formElem?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center space-x-1 text-[11px] font-bold uppercase tracking-wider text-[#168238] hover:underline"
                    >
                      <CornerDownRight className="w-3 h-3" />
                      <span>Répondre</span>
                    </button>
                  </div>
                </div>

                {/* Sub-replies */}
                {replies.length > 0 && (
                  <div className="pl-6 sm:pl-10 space-y-3 border-l-2 border-[#168238]/30">
                    {replies.map((reply) => (
                      <div
                        key={reply.id}
                        className="p-4 bg-[#f8faf7] border border-[#dfe9dc] space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-[#172015] uppercase tracking-wider">
                              {reply.author_name}
                            </span>
                            <span className="text-[9px] bg-[#168238] text-white px-1.5 py-0.5 uppercase font-bold">
                              Réponse
                            </span>
                          </div>
                          <span className="text-[10px] text-neutral-400 font-mono">
                            {formatDate(reply.created_at)}
                          </span>
                        </div>
                        <p className="text-xs text-[#44503f] leading-relaxed">
                          {reply.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Comment Form */}
      <div id="comment-form" className="p-6 bg-white border border-[#dfe9dc] space-y-5 minimal-card">
        <div>
          <h4 className="text-base font-black uppercase tracking-tight text-[#172015]">
            {replyTo ? `Répondre à ${replyTo.author_name}` : "Laisser un commentaire"}
          </h4>
          <p className="text-xs text-[#566153] mt-0.5">
            Votre adresse email ne sera pas affichée publiquement.
          </p>
        </div>

        {replyTo && (
          <div className="p-3 bg-neutral-50 border border-neutral-200 flex items-center justify-between text-xs">
            <span className="text-neutral-600 truncate max-w-sm">
              En réponse à : <span className="font-bold">{replyTo.author_name}</span> (&quot;{replyTo.content.substring(0, 40)}...&quot;)
            </span>
            <button
              type="button"
              onClick={() => setReplyTo(null)}
              className="text-red-600 font-bold hover:underline shrink-0 ml-2"
            >
              Annuler
            </button>
          </div>
        )}

        {successMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-medium">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Votre nom complet *"
              placeholder="Ex: Dr. Jean Kasereka"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Votre adresse email"
              type="email"
              placeholder="jean@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <Textarea
            label="Votre commentaire *"
            placeholder="Partagez vos impressions, réflexions ou questions concernant cet article..."
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <div className="flex justify-end">
            <Button variant="accent" size="md" type="submit" disabled={isSubmitting}>
              <Send className="w-3.5 h-3.5 mr-2" />
              <span>{isSubmitting ? "Publication..." : "Publier le commentaire"}</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
