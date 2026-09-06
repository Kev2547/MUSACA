-- Schema Creation

-- Enum Types
CREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'editor');
CREATE TYPE post_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE project_status AS ENUM ('draft', 'ongoing', 'completed', 'archived');
CREATE TYPE domain_category AS ENUM ('Santé & Nutrition', 'Eau, Hygiène & WASH', 'Mobilisation & Protection');

-- Profiles Table (assuming basic auth extension or just a table for now)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'editor'::user_role,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Posts Table
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  summary TEXT,
  content TEXT,
  cover_image TEXT,
  gallery TEXT[],
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status post_status DEFAULT 'draft'::post_status,
  is_featured BOOLEAN DEFAULT false,
  views_count INTEGER DEFAULT 0,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  summary TEXT,
  content TEXT,
  cover_image TEXT,
  domain domain_category NOT NULL,
  location TEXT,
  period TEXT,
  status project_status DEFAULT 'draft'::project_status,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Partners Table
CREATE TABLE IF NOT EXISTS public.partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  description TEXT,
  status TEXT DEFAULT 'active',
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Dirigeants Table
CREATE TABLE IF NOT EXISTS public.dirigeants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  highlight TEXT,
  description TEXT,
  image TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery Albums Table
CREATE TABLE IF NOT EXISTS public.gallery_albums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  cover_image TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery Media Table
CREATE TABLE IF NOT EXISTS public.gallery_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id UUID REFERENCES public.gallery_albums(id) ON DELETE CASCADE,
  title TEXT,
  url TEXT NOT NULL,
  media_type TEXT DEFAULT 'image',
  caption TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact Messages Table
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


-- Data Seeding

-- 0. Insert Auth User (Required to satisfy profiles.id foreign key)
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-1111-1111-111111111111',
  'authenticated',
  'authenticated',
  'medampianag@gmail.com',
  crypt('password123', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  now(),
  now(),
  '',
  '',
  '',
  ''
) ON CONFLICT (id) DO NOTHING;

-- 1. Insert Profile
INSERT INTO public.profiles (id, email, full_name, role, created_at)
VALUES 
  ('11111111-1111-1111-1111-111111111111', 'medampianag@gmail.com', 'Direction Exécutive MUSACA', 'admin', '2008-04-02T00:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Categories
INSERT INTO public.categories (id, name, slug, description, created_at)
VALUES
  ('22222222-2222-2222-2222-222222222221', 'Santé & Nutrition', 'sante-nutrition', 'Assurance santé communautaire, soins de santé et nutrition', '2026-01-15T00:00:00Z'),
  ('22222222-2222-2222-2222-222222222222', 'Eau, Hygiène & WASH', 'eau-hygiene-wash', 'Lutte contre les maladies hydriques, accès à l''eau et assainissement', '2026-01-15T00:00:00Z'),
  ('22222222-2222-2222-2222-222222222223', 'Mobilisation & Protection', 'mobilisation-protection', 'Plaidoyer institutionnel, voix des sans-voix et protection sociale', '2026-01-15T00:00:00Z'),
  ('22222222-2222-2222-2222-222222222224', 'Actualités', 'actualites', 'Communiqués officiels et nouvelles de la mutuelle à Bunia et Beni', '2026-01-15T00:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Posts
INSERT INTO public.posts (id, title, slug, summary, content, cover_image, category_id, author_id, status, is_featured, views_count, published_at)
VALUES
  (
    '33333333-3333-3333-3333-333333333331', 
    '17+ Années d''engagement : La MUSACA poursuit l''extension de l''assurance maladie en Ituri et Nord-Kivu', 
    '17-ans-engagement-assurance-maladie-ituri-nord-kivu', 
    'Créée le 2 avril 2008 à Bunia, la MUSACA continue de promouvoir l''accessibilité financière aux soins de santé de qualité pour toutes les familles.', 
    '<h2>Un modèle pionnier de mutualité de santé en RDC</h2><p>Née de l''initiative du Centre Médical Évangélique de Nyankunde en partenariat avec la Zone de Santé de Bunia et la communauté locale, la MUSACA célèbre plus de 17 ans d''engagement ininterrompu.</p><p>Sous la Direction Exécutive de Mme Meda M''PIANA et la présidence du Conseil d''Administration assuré par M. PEKE ZABA JUSTIN, l''organisation soutient des milliers de ménages face aux risques financiers liés à la maladie.</p><h3>Une extension stratégique de Bunia à Beni</h3><p>Grâce à ses antennes régionales et à la coordination de la Fédération des Mutuelles de Santé de l''Ituri (FEMUSI), la MUSACA garantit le remboursement effectif des soins auprès des structures sanitaires conventionnées.</p>',
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    '22222222-2222-2222-2222-222222222221',
    '11111111-1111-1111-1111-111111111111',
    'published',
    true,
    512,
    '2026-08-28T10:00:00Z'
  ),
  (
    '33333333-3333-3333-3333-333333333332',
    'Gouvernance inclusive : 53% de représentation féminine au sein du Comité Exécutif',
    'gouvernance-inclusive-parite-femmes-comite-executif',
    'La MUSACA fait de l''intégration du genre un pilier de son efficacité opérationnelle dans la province de l''Ituri et au Nord-Kivu.',
    '<h2>Une équipe proactive et paritaire</h2><p>Sur les 15 membres composant le Comité Exécutif opérationnel de la MUSACA, 8 sont des femmes (53%), illustrant une gouvernance inclusive et représentative des communautés servies.</p><p>Avec le relais de Mme Judith ZAWADI (Chef d''Antenne Beni), les équipes sur le terrain assurent un coaching de proximité et un suivi de qualité.</p>',
    'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1200&auto=format&fit=crop',
    '22222222-2222-2222-2222-222222222223',
    '11111111-1111-1111-1111-111111111111',
    'published',
    false,
    340,
    '2026-08-22T14:30:00Z'
  ),
  (
    '33333333-3333-3333-3333-333333333333',
    'Campagne WASH & Prévention des maladies hydriques dans la région de Beni',
    'campagne-wash-prevention-maladies-hydriques-beni',
    'Renforcement des capacités communautaires contre les épidémies hydriques, les IST et le VIH/SIDA.',
    '<h2>Sensibiliser et protéger les ménages vulnérables</h2><p>Parallèlement à la couverture assurance santé, la MUSACA déploie des actions prioritaires de prévention et de santé publique pour réduire la morbidité liée à l''eau insalubre.</p><p>Des ateliers de formation et des distributions de kits d''assainissement sont organisés avec l''appui des partenaires techniques.</p>',
    'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop',
    '22222222-2222-2222-2222-222222222222',
    '11111111-1111-1111-1111-111111111111',
    'published',
    false,
    290,
    '2026-08-15T09:15:00Z'
  )
ON CONFLICT (id) DO NOTHING;


-- 4. Insert Projects
INSERT INTO public.projects (id, title, slug, summary, content, cover_image, domain, location, period, status, is_featured)
VALUES
  (
    '44444444-4444-4444-4444-444444444441',
    'Caisse d''Assistance Mutuelle & Assurance Santé',
    'caisse-assistance-mutuelle-assurance-sante',
    'Implantation d''un système pérenne de couverture santé pour les familles en Ituri et Nord-Kivu.',
    'Mécanismes de mutualisation des coûts médicaux, prise en charge des soins et remboursement effectif aux prestataires partenaires.',
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop',
    'Santé & Nutrition',
    'Bunia & Beni, RDC',
    '2008 - Présent',
    'ongoing',
    true
  ),
  (
    '44444444-4444-4444-4444-444444444442',
    'Programme WASH & Santé Publique Préventive',
    'programme-wash-sante-publique',
    'Lutte contre les maladies d''origine hydrique, sensibilisation IST/VIH et kits d''hygiène.',
    'Actions de prévention sanitaire, éducation à l''eau potable et assainissement dans les communautés de Bunia et de Beni.',
    '/wash.jpg',
    'Eau, Hygiène & WASH',
    'Province de l''Ituri',
    'En cours',
    'ongoing',
    true
  ),
  (
    '44444444-4444-4444-4444-444444444443',
    'Plaidoyer & Voix des Sans-Voix',
    'plaidoyer-voix-des-sans-voix',
    'Défense de l''accès prioritaire des populations vulnérables aux services sociaux de base.',
    'Plaidoyer auprès de l''État RDC, des bailleurs et des partenaires pour la protection sociale des familles défavorisées.',
    'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop',
    'Mobilisation & Protection',
    'Ituri & Nord-Kivu',
    '2025 - 2026',
    'ongoing',
    true
  )
ON CONFLICT (id) DO NOTHING;

-- 5. Insert Partners
INSERT INTO public.partners (id, name, description, logo_url, status, display_order)
VALUES
  ('55555555-5555-5555-5555-555555555551', 'Pain pour le Monde', 'Partenaire financier et institutionnel (Appui 2025).', '/partners/pain-pour-le-monde.svg', 'active', 1),
  ('55555555-5555-5555-5555-555555555552', 'Fonds Humanitaires & UNICEF', 'Réponse d''urgence humanitaire et résilience (2022-2025).', '/partners/fonds-humanitaires-unicef.svg', 'active', 2),
  ('55555555-5555-5555-5555-555555555553', 'USAID / SLR', 'Appui continu et santé locale (2019+).', '/partners/usaid-slr.svg', 'active', 3),
  ('55555555-5555-5555-5555-555555555554', 'DIFAEM', 'Institut Médical Allemand (Partenariat 2014).', '/partners/difaem.svg', 'active', 4),
  ('55555555-5555-5555-5555-555555555555', 'EUPFASS PO', 'Partenariat stratégique de santé (2011-2023).', '/partners/eupfass-po.svg', 'active', 5),
  ('55555555-5555-5555-5555-555555555556', 'TEAR HOLLAND', 'Premiers appuis institutionnels (2010).', '/partners/tear-holland.svg', 'active', 6)
ON CONFLICT (id) DO NOTHING;

-- 6. Insert Dirigeants
INSERT INTO public.dirigeants (id, name, role, highlight, description, image, order_index)
VALUES
  ('66666666-6666-6666-6666-666666666661', 'Meda M''PIANA', 'Directrice Exécutive & Interlocutrice Principale', 'Direction Exécutive', 'Gestion stratégique, plaidoyer institutionnel et suivi opérationnel des programmes en Ituri et au Nord-Kivu.', '/mpiana.jpeg', 1),
  ('66666666-6666-6666-6666-666666666662', 'PEKE ZABA JUSTIN', 'Président du Conseil d''Administration (PCA)', 'Présidence PCA', 'Supervision institutionnelle, orientations stratégiques et gouvernance générale de la Mutuelle.', '/peke.jpg', 2),
  ('66666666-6666-6666-6666-666666666663', 'Judith ZAWADI', 'Chef d''Antenne Beni', 'Antenne Beni', 'Relais opérationnel, coordination des activités de terrain et développement de l''antenne de Beni.', '', 3)
ON CONFLICT (id) DO NOTHING;
