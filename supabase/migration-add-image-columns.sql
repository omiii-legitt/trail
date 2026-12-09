-- Migration: add image columns to the trails table.
-- Run this ONCE in the Supabase SQL editor BEFORE running supabase/images.sql.
ALTER TABLE public.trails
  ADD COLUMN IF NOT EXISTS image_url        TEXT,
  ADD COLUMN IF NOT EXISTS image_credit     TEXT,
  ADD COLUMN IF NOT EXISTS image_license    TEXT,
  ADD COLUMN IF NOT EXISTS image_source_url TEXT,
  ADD COLUMN IF NOT EXISTS image_thumb_url  TEXT;

-- Verify
SELECT column_name, data_type FROM information_schema.columns
WHERE table_name = 'trails'
  AND column_name IN ('image_url','image_credit','image_license','image_source_url','image_thumb_url')
ORDER BY column_name;
