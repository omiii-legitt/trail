-- Migration: saved_itineraries for trip planner
-- Run AFTER migration-saved-trails.sql

CREATE TABLE IF NOT EXISTS public.saved_itineraries (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  trail_slug   TEXT NOT NULL,
  origin_city  TEXT NOT NULL,
  start_date   DATE,
  travellers   INTEGER NOT NULL DEFAULT 1,
  comfort      TEXT NOT NULL DEFAULT 'Standard' CHECK (comfort IN ('Budget', 'Standard', 'Comfort')),
  plan         JSONB NOT NULL DEFAULT '{}',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS saved_itineraries_user_idx ON public.saved_itineraries (user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.saved_itineraries TO authenticated;

ALTER TABLE public.saved_itineraries ENABLE ROW LEVEL SECURITY;

-- Policies follow the <table>_<op>_own naming convention; the legacy
-- itineraries_<op>_own names are dropped so a re-run removes them.
DROP POLICY IF EXISTS "saved_itineraries_select_own" ON public.saved_itineraries;
DROP POLICY IF EXISTS "itineraries_select_own" ON public.saved_itineraries;
CREATE POLICY "saved_itineraries_select_own" ON public.saved_itineraries
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "saved_itineraries_insert_own" ON public.saved_itineraries;
DROP POLICY IF EXISTS "itineraries_insert_own" ON public.saved_itineraries;
CREATE POLICY "saved_itineraries_insert_own" ON public.saved_itineraries
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "saved_itineraries_update_own" ON public.saved_itineraries;
DROP POLICY IF EXISTS "itineraries_update_own" ON public.saved_itineraries;
CREATE POLICY "saved_itineraries_update_own" ON public.saved_itineraries
  FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "saved_itineraries_delete_own" ON public.saved_itineraries;
DROP POLICY IF EXISTS "itineraries_delete_own" ON public.saved_itineraries;
CREATE POLICY "saved_itineraries_delete_own" ON public.saved_itineraries
  FOR DELETE USING (auth.uid() = user_id);
