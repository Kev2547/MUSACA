-- ==========================================================
-- SCRIPT SQL : CRÉATION ET PERMISSIONS DE LA TABLE CONTACT_MESSAGES
-- À copier et exécuter dans l'Éditeur SQL de Supabase (SQL Editor)
-- ==========================================================

-- 1. Création de la table des messages de contact
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  is_archived BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Activer la sécurité au niveau des lignes (Row Level Security)
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- 3. Nettoyer les anciennes politiques si existantes
DROP POLICY IF EXISTS "Public insert contact message" ON public.contact_messages;
DROP POLICY IF EXISTS "Admin manage contact messages" ON public.contact_messages;

-- 4. Politique : Permettre aux visiteurs anonymes et publics d'envoyer des messages (INSERT)
CREATE POLICY "Public insert contact message" 
ON public.contact_messages 
FOR INSERT 
WITH CHECK (true);

-- 5. Politique : Permettre à l'administration de lire, mettre à jour et supprimer tous les messages
CREATE POLICY "Admin manage contact messages" 
ON public.contact_messages 
FOR ALL 
USING (true);

-- 6. Accorder les permissions d'accès aux rôles Supabase
GRANT ALL ON TABLE public.contact_messages TO anon;
GRANT ALL ON TABLE public.contact_messages TO authenticated;
GRANT ALL ON TABLE public.contact_messages TO service_role;
