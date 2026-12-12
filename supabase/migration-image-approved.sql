ALTER TABLE public.trails ADD COLUMN IF NOT EXISTS image_approved boolean NOT NULL DEFAULT false;
