-- ============================================================================
-- Migration: trail_logs (per-user completion date + star rating per trail)
--
-- WHAT THIS CREATES
--   public.trail_logs: one row per (user, trail_slug) holding the completion
--   flag, the date the trail was completed on, and a 1-5 star rating.
--   It is keyed by trail_slug (text), NOT by the trails.id UUID, so the
--   client can upsert directly from the trail page without resolving the
--   trail's database UUID first.
--
-- RUN ORDER for the whole SQL set (Supabase SQL editor, one file at a time):
--   (full order and notes: supabase/README.md)
--   1. supabase/schema.sql                      -- base tables + RLS + grants
--   2. supabase/migration-add-image-columns.sql  -- image columns on trails
--   3. supabase/migration-image-approved.sql      -- image_approved gate
--   4. supabase/migration-hero-fact.sql           -- hero_fact column
--   5. supabase/migration-saved-trails.sql        -- saved_trails bookmarks
--   6. supabase/migration-saved-itineraries.sql   -- saved_itineraries planner
--   7. supabase/migration-trail-logs.sql          -- THIS FILE
--   8. Data files (any order, idempotent):
--        supabase/seed.sql / supabase/seed/seed-*.sql
--        supabase/images.sql or supabase/photos-local.sql
--        supabase/hero-facts.sql
--   9. Photo approval UPDATE statements: exported from the photo-review tool
--      (scripts/generate-photo-review.ts -> scripts/output/photo-review.html,
--      "Export SQL" button); there is no tracked approve-photos.sql.
--
-- NOTES
--   * Idempotent: CREATE TABLE IF NOT EXISTS + DROP POLICY IF EXISTS guards.
--   * The legacy favorites / completed_hikes / reviews tables (UUID-keyed in
--     schema.sql) are superseded by saved_trails + trail_logs for the trail
--     page; they can be dropped later if nothing else reads them.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.trail_logs (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  trail_slug   text NOT NULL,
  completed    boolean NOT NULL DEFAULT false,
  completed_on date,
  rating       smallint CHECK (rating BETWEEN 1 AND 5),
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, trail_slug)
);

CREATE INDEX IF NOT EXISTS trail_logs_user_idx ON public.trail_logs (user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.trail_logs TO authenticated;

ALTER TABLE public.trail_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "trail_logs_select_own" ON public.trail_logs;
CREATE POLICY "trail_logs_select_own" ON public.trail_logs FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "trail_logs_insert_own" ON public.trail_logs;
CREATE POLICY "trail_logs_insert_own" ON public.trail_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "trail_logs_update_own" ON public.trail_logs;
CREATE POLICY "trail_logs_update_own" ON public.trail_logs FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "trail_logs_delete_own" ON public.trail_logs;
CREATE POLICY "trail_logs_delete_own" ON public.trail_logs FOR DELETE USING (auth.uid() = user_id);
