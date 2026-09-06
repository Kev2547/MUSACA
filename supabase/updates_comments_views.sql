-- ==========================================================
-- SCRIPT SQL : COMMENTAIRES ET COMPTEUR DE VUES MUSACA
-- À copier et exécuter dans l'éditeur SQL de Supabase (SQL Editor)
-- ==========================================================

-- 1. S'assurer que la colonne views_count existe sur la table posts
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS views_count INT NOT NULL DEFAULT 0;
UPDATE public.posts SET views_count = 0 WHERE views_count IS NULL;

-- 2. Création de la table des commentaires (comments)
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_email TEXT,
  content TEXT NOT NULL,
  parent_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'approved',
  is_approved BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Colonnes additionnelles si la table existait déjà
ALTER TABLE public.comments ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'approved';
ALTER TABLE public.comments ADD COLUMN IF NOT EXISTS is_approved BOOLEAN DEFAULT true;

-- 3. Sécurité Row Level Security (RLS) pour les commentaires
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Autoriser tout visiteur public à publier un commentaire
DROP POLICY IF EXISTS "Public insert comments" ON public.comments;
CREATE POLICY "Public insert comments" ON public.comments 
FOR INSERT WITH CHECK (true);

-- Autoriser tout visiteur public à lire les commentaires approuvés
DROP POLICY IF EXISTS "Public read approved comments" ON public.comments;
CREATE POLICY "Public read approved comments" ON public.comments 
FOR SELECT USING (is_approved = true OR status = 'approved');

-- Autoriser les administrateurs connectés à gérer tous les commentaires
DROP POLICY IF EXISTS "Admin manage comments" ON public.comments;
CREATE POLICY "Admin manage comments" ON public.comments 
FOR ALL USING (auth.role() = 'authenticated');

-- 4. Fonction RPC pour incrémenter les vues d'un article par ID (UUID)
CREATE OR REPLACE FUNCTION increment_post_views(post_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE public.posts
  SET views_count = COALESCE(views_count, 0) + 1
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Fonction RPC pour incrémenter les vues d'un article par Slug (TEXT)
CREATE OR REPLACE FUNCTION increment_post_views(post_slug TEXT)
RETURNS void AS $$
BEGIN
  UPDATE public.posts
  SET views_count = COALESCE(views_count, 0) + 1
  WHERE slug = post_slug;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Donner les permissions d'exécution de la fonction au public (anon) et aux utilisateurs connectés
GRANT EXECUTE ON FUNCTION increment_post_views(UUID) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION increment_post_views(TEXT) TO anon, authenticated;
