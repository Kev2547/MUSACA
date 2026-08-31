-- ==========================================================
-- SUPABASE DATABASE SCHEMA FOR MUSACA INSTITUTIONAL WEBSITE
-- ==========================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Tied to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. POSTS / PUBLICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT,
  gallery TEXT[],
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  views_count INT NOT NULL DEFAULT 0,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT,
  domain TEXT NOT NULL CHECK (domain IN ('Santé & Nutrition', 'Eau, Hygiène & WASH', 'Mobilisation & Protection')),
  location TEXT DEFAULT 'Bunia & Beni, RDC',
  period TEXT DEFAULT '2026',
  status TEXT NOT NULL DEFAULT 'ongoing' CHECK (status IN ('draft', 'ongoing', 'completed', 'archived')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. GALLERY ALBUMS TABLE
CREATE TABLE IF NOT EXISTS public.gallery_albums (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  cover_image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. GALLERY MEDIA TABLE
CREATE TABLE IF NOT EXISTS public.gallery_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  album_id UUID REFERENCES public.gallery_albums(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  caption TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. PARTNERS TABLE
CREATE TABLE IF NOT EXISTS public.partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  display_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. CONTACT MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  is_archived BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. DIRIGEANTS TABLE
CREATE TABLE IF NOT EXISTS public.dirigeants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  highlight TEXT,
  description TEXT,
  image TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dirigeants ENABLE ROW LEVEL SECURITY;

-- 1. PROFILES POLICIES
DROP POLICY IF EXISTS "Public profiles read" ON public.profiles;
CREATE POLICY "Public profiles read" ON public.profiles FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users update own profile" ON public.profiles;
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- 2. CATEGORIES POLICIES
DROP POLICY IF EXISTS "Public read categories" ON public.categories;
CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin full categories access" ON public.categories;
CREATE POLICY "Admin full categories access" ON public.categories FOR ALL USING (auth.role() = 'authenticated');

-- 3. POSTS POLICIES
DROP POLICY IF EXISTS "Public read published posts" ON public.posts;
CREATE POLICY "Public read published posts" ON public.posts FOR SELECT USING (status = 'published');

DROP POLICY IF EXISTS "Admin full posts access" ON public.posts;
CREATE POLICY "Admin full posts access" ON public.posts FOR ALL USING (auth.role() = 'authenticated');

-- 4. PROJECTS POLICIES
DROP POLICY IF EXISTS "Public read active projects" ON public.projects;
CREATE POLICY "Public read active projects" ON public.projects FOR SELECT USING (status != 'draft');

DROP POLICY IF EXISTS "Admin full projects access" ON public.projects;
CREATE POLICY "Admin full projects access" ON public.projects FOR ALL USING (auth.role() = 'authenticated');

-- 5. GALLERY POLICIES
DROP POLICY IF EXISTS "Public read gallery albums" ON public.gallery_albums;
CREATE POLICY "Public read gallery albums" ON public.gallery_albums FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin full gallery albums access" ON public.gallery_albums;
CREATE POLICY "Admin full gallery albums access" ON public.gallery_albums FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Public read gallery media" ON public.gallery_media;
CREATE POLICY "Public read gallery media" ON public.gallery_media FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin full gallery media access" ON public.gallery_media;
CREATE POLICY "Admin full gallery media access" ON public.gallery_media FOR ALL USING (auth.role() = 'authenticated');

-- 6. PARTNERS POLICIES
DROP POLICY IF EXISTS "Public read active partners" ON public.partners;
CREATE POLICY "Public read active partners" ON public.partners FOR SELECT USING (status = 'active');

DROP POLICY IF EXISTS "Admin full partners access" ON public.partners;
CREATE POLICY "Admin full partners access" ON public.partners FOR ALL USING (auth.role() = 'authenticated');

-- 7. CONTACT MESSAGES POLICIES
DROP POLICY IF EXISTS "Public insert contact message" ON public.contact_messages;
CREATE POLICY "Public insert contact message" ON public.contact_messages FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admin read messages" ON public.contact_messages;
CREATE POLICY "Admin read messages" ON public.contact_messages FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin manage messages" ON public.contact_messages;
CREATE POLICY "Admin manage messages" ON public.contact_messages FOR ALL USING (auth.role() = 'authenticated');

-- 8. DIRIGEANTS POLICIES
DROP POLICY IF EXISTS "Public read dirigeants" ON public.dirigeants;
CREATE POLICY "Public read dirigeants" ON public.dirigeants FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin full dirigeants access" ON public.dirigeants;
CREATE POLICY "Admin full dirigeants access" ON public.dirigeants FOR ALL USING (auth.role() = 'authenticated');
