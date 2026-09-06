-- ==========================================================
-- UPDATES FOR COMMENTS AND VIEW COUNTS
-- ==========================================================

-- 1. Create COMMENTS TABLE
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_email TEXT,
  content TEXT NOT NULL,
  parent_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  is_approved BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for comments
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Allow public to insert comments
DROP POLICY IF EXISTS "Public insert comments" ON public.comments;
CREATE POLICY "Public insert comments" ON public.comments 
FOR INSERT WITH CHECK (true);

-- Allow public to read approved comments
DROP POLICY IF EXISTS "Public read approved comments" ON public.comments;
CREATE POLICY "Public read approved comments" ON public.comments 
FOR SELECT USING (is_approved = true);

-- Allow admin to manage all comments
DROP POLICY IF EXISTS "Admin manage comments" ON public.comments;
CREATE POLICY "Admin manage comments" ON public.comments 
FOR ALL USING (auth.role() = 'authenticated');

-- 2. Create RPC function to increment post views
CREATE OR REPLACE FUNCTION increment_post_views(post_slug TEXT)
RETURNS void AS $$
BEGIN
  UPDATE public.posts
  SET views_count = views_count + 1
  WHERE slug = post_slug;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
