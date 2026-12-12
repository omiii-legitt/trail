# Database SQL

This directory holds every SQL file for the Supabase project. Run them in the
Supabase SQL editor, one file at a time, in the order below. Nothing here is
run automatically by the app: deploys never touch the database.

## Run order

1. `schema.sql` — base tables (`profiles`, `trails`, `favorites`,
   `completed_hikes`, `reviews`), RLS policies, role grants.
2. `migration-add-image-columns.sql` — image columns on `trails`.
3. `migration-image-approved.sql` — `image_approved` gate column.
4. `migration-hero-fact.sql` — `hero_fact` column.
5. `migration-saved-trails.sql` — `saved_trails` bookmarks table.
6. `migration-saved-itineraries.sql` — `saved_itineraries` planner table.
7. `migration-trail-logs.sql` — `trail_logs` completion/rating table.
8. Data files (any order among themselves):
   - `seed.sql`, or the batched `seed/seed-1.sql` through `seed/seed-6.sql`
     (same content, split to keep editor payloads small).
   - `images.sql`, or `photos-local.sql` for the self-hosted photos under
     `public/trail-photos/` (preferred: Wikimedia Commons rejected the
     non-standard thumbnail widths this app requests).
   - `hero-facts.sql`.

`seed/missing-ts-1.sql` through `missing-ts-3.sql` are legacy batches that
have been superseded by `seed-1.sql` through `seed-6.sql`; do not run them.

## Adding a new table

Every statement in these files is re-runnable: `CREATE TABLE IF NOT EXISTS`,
`DROP POLICY IF EXISTS` guards before each `CREATE POLICY`, and repeat-safe
`GRANT` statements. Follow the same pattern in any new migration:

- `CREATE TABLE IF NOT EXISTS public.<table> (...)`
- `GRANT SELECT, INSERT, UPDATE, DELETE ON public.<table> TO authenticated;`
  (never grant anything on user tables to `anon`; `public.trails` read access
  for `anon` is the one intentional exception, made in `schema.sql`).
- `ALTER TABLE public.<table> ENABLE ROW LEVEL SECURITY;`
- One policy per operation, named `<table>_<op>_own`, each preceded by
  `DROP POLICY IF EXISTS` and scoped to `auth.uid() = user_id`
  (`USING` for SELECT/UPDATE/DELETE, `WITH CHECK` for INSERT).

After creating a table, run the grant and verify with pg_policies.

## Photo approvals

There is no tracked `approve-photos.sql`. The `image_approved` gate is set by
UPDATE statements exported from the photo-review tool: run
`scripts/generate-photo-review.ts` to produce `scripts/output/photo-review.html`,
review the contact sheet in the browser, and use its "Export SQL" button to
generate the approve/reject UPDATE statements to run in the editor.
