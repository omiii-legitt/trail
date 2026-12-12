-- Migration: saved_trails bookmarks table
-- Run AFTER schema.sql in the Supabase SQL editor.

CREATE TABLE IF NOT EXISTS public.saved_trails (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  trail_slug TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, trail_slug)
);

CREATE INDEX IF NOT EXISTS saved_trails_user_idx ON public.saved_trails (user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.saved_trails TO authenticated;

ALTER TABLE public.saved_trails ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "saved_trails_select_own" ON public.saved_trails;
CREATE POLICY "saved_trails_select_own" ON public.saved_trails
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "saved_trails_insert_own" ON public.saved_trails;
CREATE POLICY "saved_trails_insert_own" ON public.saved_trails
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "saved_trails_update_own" ON public.saved_trails;
CREATE POLICY "saved_trails_update_own" ON public.saved_trails
  FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "saved_trails_delete_own" ON public.saved_trails;
CREATE POLICY "saved_trails_delete_own" ON public.saved_trails
  FOR DELETE USING (auth.uid() = user_id);
