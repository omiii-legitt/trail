-- ============================================================
-- Trail Explorer – Supabase schema
-- Run this in the Supabase SQL editor BEFORE seed.sql
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ──────────────────────────────────────────────
-- TABLE: profiles
-- Auto-created when a user signs up via auth.users
-- ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  email       TEXT,
  display_name TEXT,
  avatar_url  TEXT,
  units       TEXT NOT NULL DEFAULT 'metric' CHECK (units IN ('metric', 'imperial')),
  theme       TEXT NOT NULL DEFAULT 'system'  CHECK (theme  IN ('light', 'dark', 'system')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create a profile row whenever a new user is created in auth.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ──────────────────────────────────────────────
-- TABLE: trails
-- Static trail data, readable by everyone
-- ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.trails (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug             TEXT NOT NULL UNIQUE,
  name             TEXT NOT NULL,
  country          TEXT NOT NULL CHECK (country IN ('India', 'Nepal')),
  region           TEXT NOT NULL,
  start_coords     JSONB NOT NULL,          -- [lng, lat]
  route            JSONB NOT NULL,          -- GeoJSON LineString
  distance_km      NUMERIC(6,1) NOT NULL,
  elevation_gain_m INTEGER NOT NULL,
  max_altitude_m   INTEGER NOT NULL,
  duration_days    INTEGER NOT NULL,
  difficulty       TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Moderate', 'Hard', 'Expert')),
  best_months      TEXT[] NOT NULL DEFAULT '{}',
  permit_info      TEXT,
  nearest_town     TEXT,
  how_to_reach     TEXT,
  safety_notes     TEXT[] NOT NULL DEFAULT '{}',
  highlights       TEXT[] NOT NULL DEFAULT '{}',
  tags             TEXT[] NOT NULL DEFAULT '{}',
  description      TEXT,
  data_source      TEXT,
  waypoints        JSONB NOT NULL DEFAULT '[]',
  itinerary        JSONB NOT NULL DEFAULT '[]',
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Full-text search index on trails
CREATE INDEX IF NOT EXISTS trails_name_search_idx
  ON public.trails USING GIN (to_tsvector('english', name || ' ' || COALESCE(region, '') || ' ' || COALESCE(description, '')));

CREATE INDEX IF NOT EXISTS trails_country_idx    ON public.trails (country);
CREATE INDEX IF NOT EXISTS trails_difficulty_idx ON public.trails (difficulty);
CREATE INDEX IF NOT EXISTS trails_tags_idx       ON public.trails USING GIN (tags);

-- ──────────────────────────────────────────────
-- TABLE: favorites
-- Users can save trails to their favorites
-- ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.favorites (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  trail_id   UUID NOT NULL REFERENCES public.trails   (id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, trail_id)
);

CREATE INDEX IF NOT EXISTS favorites_user_idx  ON public.favorites (user_id);
CREATE INDEX IF NOT EXISTS favorites_trail_idx ON public.favorites (trail_id);

-- ──────────────────────────────────────────────
-- TABLE: completed_hikes
-- Users can mark a trail as completed
-- ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.completed_hikes (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  trail_id        UUID NOT NULL REFERENCES public.trails   (id) ON DELETE CASCADE,
  completed_on    DATE,
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, trail_id)
);

CREATE INDEX IF NOT EXISTS completed_user_idx  ON public.completed_hikes (user_id);
CREATE INDEX IF NOT EXISTS completed_trail_idx ON public.completed_hikes (trail_id);

-- ──────────────────────────────────────────────
-- TABLE: reviews
-- One review per user per trail (editable)
-- ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.reviews (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  trail_id   UUID NOT NULL REFERENCES public.trails   (id) ON DELETE CASCADE,
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body       TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, trail_id)
);

CREATE INDEX IF NOT EXISTS reviews_user_idx  ON public.reviews (user_id);
CREATE INDEX IF NOT EXISTS reviews_trail_idx ON public.reviews (trail_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trails          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.completed_hikes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews         ENABLE ROW LEVEL SECURITY;

-- ── profiles: owner only ──────────────────────
DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- ── trails: publicly readable ─────────────────
DROP POLICY IF EXISTS "trails_select_all" ON public.trails;
CREATE POLICY "trails_select_all" ON public.trails
  FOR SELECT USING (TRUE);

-- Service-role insert/update used by seed script only (no anon insert)
DROP POLICY IF EXISTS "trails_service_insert" ON public.trails;
CREATE POLICY "trails_service_insert" ON public.trails
  FOR INSERT WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "trails_service_update" ON public.trails;
CREATE POLICY "trails_service_update" ON public.trails
  FOR UPDATE USING (auth.role() = 'service_role');

-- ── favorites: owner only ─────────────────────
DROP POLICY IF EXISTS "favorites_select_own" ON public.favorites;
CREATE POLICY "favorites_select_own" ON public.favorites
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "favorites_insert_own" ON public.favorites;
CREATE POLICY "favorites_insert_own" ON public.favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "favorites_delete_own" ON public.favorites;
CREATE POLICY "favorites_delete_own" ON public.favorites
  FOR DELETE USING (auth.uid() = user_id);

-- ── completed_hikes: owner only ───────────────
DROP POLICY IF EXISTS "completed_select_own" ON public.completed_hikes;
CREATE POLICY "completed_select_own" ON public.completed_hikes
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "completed_insert_own" ON public.completed_hikes;
CREATE POLICY "completed_insert_own" ON public.completed_hikes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "completed_update_own" ON public.completed_hikes;
CREATE POLICY "completed_update_own" ON public.completed_hikes
  FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "completed_delete_own" ON public.completed_hikes;
CREATE POLICY "completed_delete_own" ON public.completed_hikes
  FOR DELETE USING (auth.uid() = user_id);

-- ── reviews: owner can write, everyone can read ─
DROP POLICY IF EXISTS "reviews_select_all" ON public.reviews;
CREATE POLICY "reviews_select_all" ON public.reviews
  FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "reviews_insert_own" ON public.reviews;
CREATE POLICY "reviews_insert_own" ON public.reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "reviews_update_own" ON public.reviews;
CREATE POLICY "reviews_update_own" ON public.reviews
  FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "reviews_delete_own" ON public.reviews;
CREATE POLICY "reviews_delete_own" ON public.reviews
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- ROLE GRANTS
-- GRANT statements are safe to re-run. Writes to public.trails stay
-- service-role-only (see trails_service_insert/update above); anon gets
-- read access to trails only, matching the public trails_select_all policy.
-- ============================================================

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles        TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.favorites       TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.completed_hikes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reviews         TO authenticated;
GRANT SELECT ON public.trails TO anon, authenticated;
