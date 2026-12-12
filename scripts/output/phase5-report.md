# PHASE 5 report — "Your trail" panel

Commit: 57b340c "fix: phase 5 — wire save/complete/rating, lucide stars, no emojis" (main, not pushed)

## 5a Diagnosis (`src/app/trails/[slug]/client.tsx`)

### "Save trail" does nothing — exact reason
- The panel's `UserTrailFeatures` used the **`favorites`** table, not `saved_trails`.
  `favorites` / `completed_hikes` / `reviews` are defined only in `supabase/schema.sql`;
  the live database has **`saved_trails`** (created by `supabase/migration-saved-trails.sql`,
  keyed by `user_id` + `trail_slug`).
- `favorites` is keyed by **`trail_id` (trails.id UUID)**, while the trail page is addressed
  by slug. `page.tsx` did resolve and pass `trailDbId`, so the code path was UUID-based,
  but the tables it wrote to do not exist in the live DB, so every insert/delete returned
  an error.
- The user was read correctly on the client (`supabase.auth.getUser()`); the failure was
  **swallowed errors**: `await sb.from('favorites').insert(...)` destructured only
  `const { data }`, never checked `error`, never called `console.error`, and only updated UI
  state `if (data)`. Result: silent no-op with no visible feedback.
- Signed-out users (userId null) hit early `return` guards in the handlers, so the buttons
  did nothing instead of routing to sign-in.

### "Mark completed" does nothing — exact reason
- Same checklist against **`completed_hikes`**: UUID `trail_id` FK to `public.trails`,
  `UNIQUE (user_id, trail_id)`; table absent in the live DB; insert/delete errors were
  swallowed exactly as above (no error branch, no logging, no UI error).
- The completion date input rendered only before completion and its value was never
  persisted on toggle, so even with the table present the date flow was broken.

### Tables/columns used today for completion and rating
- `schema.sql` defines: `favorites` (user_id, trail_id UUID), `completed_hikes`
  (user_id, trail_id UUID, completed_on date, notes), `reviews` (user_id, trail_id UUID,
  rating smallint, body text) — all UUID-keyed, RLS owner-only policies included.
- `saved_trails` (user_id, trail_slug text, UNIQUE (user_id, trail_slug), RLS
  select/insert/delete owner-only) is the only slug-keyed user table that exists live.

### `trail_logs`
- Did **not** exist: no reference in any file under `supabase/` before this phase.

## 5b Migration
`supabase/migration-trail-logs.sql` created with the exact requested `trail_logs` DDL
(uuid pk default gen_random_uuid(), user_id FK auth.users ON DELETE CASCADE, trail_slug
text, completed boolean, completed_on date, rating smallint CHECK 1..5, created_at/updated_at
timestamptz, UNIQUE (user_id, trail_slug)), RLS enabled, and owner-only
select/insert/update/delete policies (idempotent `DROP POLICY IF EXISTS` guards).

Header comment documents full run order:
1. `supabase/schema.sql`
2. `supabase/migration-add-image-columns.sql`
3. `supabase/migration-image-approved.sql`
4. `supabase/migration-hero-fact.sql`
5. `supabase/migration-saved-trails.sql`
6. `supabase/migration-trail-logs.sql` (this file)
7. Data files, any order: `seed.sql` / `seed/seed-*.sql`, `images.sql` or
   `photos-local.sql`, `hero-facts.sql`, `approve-photos.sql` after photo review.

Nothing was executed against the live database.

## 5c Hook — `src/hooks/useTrailLog.ts` created
- Reads the user from the Supabase browser client (`@/lib/supabase/client`);
  `auth.getUser()` errors are logged, not swallowed.
- On mount loads, for this user + `trail_slug`: `saved_trails` (confirmed slug-based —
  it stores `trail_slug`, so slug is used, preferred over UUID) and `trail_logs`
  (completed, completed_on, rating).
- Loading UX: `loading` skeleton state, `timedOut` after 8s, `loadError`, `retryLoad`.
- `toggleSave()`: saved_trails upsert (insert) / delete (unsave), optimistic update,
  rollback + `saveError` on failure; real Supabase errors logged with `console.error`.
- `toggleCompleted(date?)`: trail_logs upsert with `completed` + `completed_on`; passing a
  date while already completed updates the recorded date only. Optimistic + rollback +
  `completedError`.
- `setRating(1|2|3|4|5|null)`: trail_logs rating upsert (null clears the rating),
  optimistic + rollback + `ratingError`.
- Missing-table errors (Postgres 42P01) produce explicit UI guidance naming the
  migration file to run.
- Signed-out user: all three actions `router.push` to
  `/auth/login?redirectTo=/trails/<slug>` (the login page reads `redirectTo`; the legacy
  `/auth/login` route forwards that param to `/login`).
- Returns exactly: `{ saved, completed, completedOn, rating, loading, timedOut, loadError,
  saveError, completedError, ratingError, toggleSave, toggleCompleted, setRating,
  retryLoad }`.

## 5d Trail page wiring
- `client.tsx` imports `useTrailLog`; `UserTrailFeatures`' broken favorites /
  completed_hikes / reviews logic (plus notes/review textareas) was removed and replaced by
  the hook.
- Save button: lucide `Heart`, filled when saved, labels "Saved" / "Save trail".
- Completed button: lucide `CheckCircle2`, labels "Completed" / "Mark completed".
- Date input: `<input type="date">` defaulting to today,
  `max={new Date().toISOString().split('T')[0]}`, rendered only while completed is true;
  changing it re-upserts the completion date.
- Rating: emoji/text `StarRating` replaced with lucide `Star` icons — filled `#F59E0B`
  when selected, outline otherwise; 28px icons (`w-7 h-7`) on 44px touch targets
  (`w-11 h-11`); `role="radiogroup"` + `aria-label="Rate this trail"`; each star
  `role="radio"` with `aria-label="N stars"` and `aria-checked`; ArrowRight/ArrowLeft move
  focus, Enter/Space select via native button activation, clicking the currently selected
  star clears the rating; hover fills stars up to the hovered index; 120ms motion-safe
  scale pulse on click (skipped under prefers-reduced-motion via Tailwind `motion-safe`
  variants).
- Action errors surface as dismissible inline red banners (`saveError`,
  `completedError`, `ratingError`); skeleton (`animate-pulse`) while
  `loading && !timedOut`; Retry button when `timedOut || loadError`.
- `BookmarkHeroButton` no longer runs its own Supabase queries; it uses
  `useTrailLog(trail.slug)`, so hero bookmark and panel share saved state.
- Emoji removed from the entire trail page `client.tsx` (automated scan reports zero
  remaining): ❤️/🤍 → Heart, ✅/🏁 → CheckCircle2, ⭐/☆ → Star, 👤 → User, 🗺️ → Map,
  📈 → TrendingUp, 🌤️ → CloudSun, 🎒 → Backpack, ⚠️ section heading and note markers →
  TriangleAlert, 🩺 → Stethoscope, 🏁/🏔️/⬇️/🎯 elevation markers → Flag / Mountain /
  ArrowDown / Target, 🏕️ → TentTree, and the literal `"gpx"` section icon → Download.
- Dead `src/hooks/useUserFeatures.ts` (same broken UUID-table logic, referenced nowhere)
  was deleted.

## 5e Validation (run on this commit)
- `npm run lint` — 0 errors (two pre-existing unused-var warnings in
  `src/test/setup.ts`).
- `npx tsc --noEmit` — 0 errors.
- `npx vitest run` — 17 test files, 229/229 tests passed.
- `npm run build` — success (123 pages generated).
