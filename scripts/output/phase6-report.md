# PHASE 6 (part 2) — verify, push, deploy report

Head commit pushed: `8263882` ("feat: self-hosted photos, image approval, hero facts, trail log panel")
Range pushed: `b3dfac6..8263882` on `origin/main` (7 commits, includes the phase-6 report commit).

## Verification (run on final code, all passing)
- `npm run lint` — 0 errors (2 pre-existing unused-var warnings in `src/test/setup.ts`)
- `npx tsc --noEmit` — 0 errors
- `npx vitest run` — 23 test files, 272/272 tests passed
- `npm run build` — success, 123 static pages generated (>= 109 trail pages)

## Security pre-push checks (all clean)
- `git status` — only `scripts/output/phase5-report.md` untracked (now committed)
- `git log --oneline -8` — the six phase commits plus the final report commit
- `git diff HEAD | Select-String 'service_role|SUPABASE_SERVICE|anon.*key'` — no matches
- `git ls-files | Select-String '\.env'` — no `.env`, `.env.local` (or any env file) tracked

## Deploy checks
- `npx vercel whoami` — logged in as `omiir3007-3155` (team `paradoxxx`, Hobby plan)
- New production deployment for the push: `https://trail-aoqh-5d7qr3ap0-paradoxxx.vercel.app`
  Queued -> Building -> **Ready** (polled every ~25s; reached Ready within ~2.5 minutes)
- `gh run list --limit 3` — CI run 48999889496 for the pushed commit: **success** (1m6s);
  previous two runs also green
- HTTP GET statuses:
  - https://trail-aoqh.vercel.app/ -> 200
  - https://trail-aoqh.vercel.app/explore -> 200
  - https://trail-aoqh.vercel.app/trails/kedarkantha -> 200

## 1. Root cause of broken thumbnails (Phase 1)
`TrailCard`'s `cardThumb()` helper rewrote the stored Wikimedia thumbnail URL to a
**400px** width variant. Wikimedia only renders standard thumbnail widths
(330 / 500 / 960 / 1280 / 1920 px), so the rewritten thumb URL returned **HTTP 400**
(not found as a thumb size), and the request routed through the Vercel image optimizer,
which surfaced the failure as the browser's broken-image icon on every card that had a
photo. Trails without a photo already fell back to the mountain illustration correctly.
Fix at the root: all photos are now self-hosted (sharp-processed webp in
`public/trail-photos/`), cards use `image_thumb_url`, heroes use `image_url`, and every
photo surface has an `onError` fallback to the illustration.

## 2. Root cause of broken "Save trail" (Phase 5)
The "Your trail" panel's `UserTrailFeatures` wrote to the **`favorites`** table keyed by
`trails.id` (UUID). `favorites` (and `completed_hikes` / `reviews`) exist only in
`supabase/schema.sql`; the live database has **`saved_trails`** (slug-keyed,
`user_id` + `trail_slug`). So every insert/delete returned an error, and the code
destructured only `const { data }`, never checked or logged `error`, and updated UI only
`if (data)` — a silent no-op with no feedback. Signed-out users hit early returns, so the
button also did nothing instead of routing to sign-in.

## 3. Root cause of broken "Mark completed" (Phase 5)
Same failure mode against **`completed_hikes`** (UUID `trail_id` FK, UNIQUE
(user_id, trail_id)): the table does not exist in the live DB, insert/delete errors were
swallowed exactly as above (no error branch, no console logging, no UI error). The
completion-date input also rendered only before completion and its value was never
persisted, so the date flow was broken even with the table present.

## 4. Files changed per phase
- **Phase 1 (72aa770)** — self-hosted photos + onError fallbacks:
  `scripts/localize-trail-photos.ts` (new), `supabase/photos-local.sql` (new),
  `public/trail-photos/<slug>.webp` + `<slug>-thumb.webp` for 78 trails (156 files, new),
  `src/components/trail/TrailCard.tsx`, `src/components/home/PhotoStrip.tsx`,
  `src/components/hero/MysteryTrail.tsx`, `src/app/trails/[slug]/client.tsx`,
  `package.json` / `package-lock.json` (sharp devDependency).
- **Phase 2 (a2a51f7)** — image_approved gate, pre-filters, review tool:
  `supabase/migration-image-approved.sql` (new), `scripts/generate-photo-review.ts` (new),
  `scripts/output/photo-review.html` (new), `scripts/fetch-trail-images.ts`,
  `src/lib/trails-data.ts`, `src/types/trail.ts`, `src/app/page.tsx`,
  `src/app/trails/[slug]/page.tsx`, `src/app/trails/[slug]/client.tsx`,
  `src/components/hero/CinematicHero.tsx`, `src/components/hero/TrailOfTheDay.tsx`,
  `src/components/home/PhotoStrip.tsx`, `src/components/trail/TrailCard.tsx`,
  tests: `src/test/hero-bugs.test.tsx`, `src/test/hero-data-source.test.tsx`,
  `src/test/phase4.test.ts`.
- **Phase 3 (4a654d5)** — random per-session trail of the day:
  `src/components/hero/TrailOfTheDay.tsx`, `src/components/hero/CinematicHero.tsx`,
  `src/app/page.tsx`, `src/lib/trails-data.ts`, `src/types/trail.ts`,
  `src/test/totd.test.tsx` (new), `src/test/totd.test.ts`, `src/test/phase3.test.ts`,
  `src/test/phase4.test.ts`.
- **Phase 4 (103b987)** — hero facts:
  `data/hero-facts.json` (new), `supabase/migration-hero-fact.sql` (new),
  `supabase/hero-facts.sql` (new), `scripts/output/hero-facts-sources.md` (new),
  `src/lib/trails-data.ts`, `src/app/trails/[slug]/page.tsx`,
  `src/app/trails/[slug]/client.tsx`, `src/components/trail/TrailCard.tsx`.
- **Phase 5 (57b340c)** — save/complete/rating wiring, lucide stars, emoji removal:
  `src/hooks/useTrailLog.ts` (new), `src/hooks/useUserFeatures.ts` (deleted),
  `supabase/migration-trail-logs.sql` (new), `src/app/trails/[slug]/client.tsx`.
- **Phase 6 part 1 (4b8a3a0)** — component extraction + tests:
  `src/components/trail/HeroFact.tsx`, `src/components/trail/StarRating.tsx`,
  `src/components/trail/UserTrailPanel.tsx` (all new), `src/hooks/useTrailLog.ts`,
  `src/app/trails/[slug]/client.tsx`, `src/types/trail.ts`, tests: `photo-gate`,
  `hero-fact`, `star-rating`, `date-input`, `useTrailLog`, `totd.test.ts`,
  `totd.test.tsx`.
- **Phase 6 part 2 (8263882)** — `scripts/output/phase5-report.md` (+ this report).

## 5. SQL files and exact run order in the Supabase SQL editor
Run, in this order (nothing below was executed against the live DB by this workflow):
1. `supabase/migration-image-approved.sql` — adds `trails.image_approved`
2. `supabase/migration-hero-fact.sql` — adds `trails.hero_fact`
3. `supabase/migration-trail-logs.sql` — creates `trail_logs` + RLS owner policies
4. `supabase/photos-local.sql` — points `image_url`/`image_thumb_url` at
   `/trail-photos/...` (generated by `scripts/localize-trail-photos.ts`, already run)
5. `supabase/hero-facts.sql` — writes the per-trail hero facts
6. `supabase/approve-photos.sql` — the file you export from the photo review sheet (step 6),
   after reviewing `scripts/output/photo-review.html`

Note: these assume the existing live schema (`public.trails`, `saved_trails`). On a fresh
database, first run `supabase/schema.sql`, `supabase/migration-add-image-columns.sql`
and `supabase/migration-saved-trails.sql` before the list above, then the seed files.

## 6. Photo review: how to open and approve photos
1. Open `scripts/output/photo-review.html` directly in a browser (double-click it; it is
   a fully local file, no server, nothing is sent anywhere).
2. Each candidate card shows the trail name, region, Wikimedia file title, license and a
   480px preview. Rows whose filename contains reject keywords (bird, yak, mushroom,
   board, sign, map, logo, flag, diagram, interior, statue, idol, close-up, macro) or whose
   slug is on the never-photograph SKIP list (kudremukh, velliangiri-hills,
   kolukkumalai, anamudi, annapurna-circuit, khopra-danda) are flagged in red. Every
   checkbox starts unchecked.
3. Tick "Approve" on each photo you want live, leave the rest unchecked.
4. Click "Export SQL": the tool writes `supabase/approve-photos.sql` (download offered,
   content also copied to the clipboard) containing
   `UPDATE public.trails SET image_approved = true WHERE slug IN (...)` plus a second
   statement setting `image_approved = false` for the rejected slugs.
5. Run that exported file in the Supabase SQL editor (step 6 of the run order above).
   Only `image_approved = true` trails show photos anywhere in the app.

## 7. Size of public/trail-photos/
**17.35 MB** total, 156 files (78 hero webp at 1600px q78 + 78 thumbs at 480px q72).
Under the 25 MB warning threshold.

## 8. Trails left without a hero fact
None. All 51 trails in the dataset have a hero fact (<= 140 chars, no emojis, altitudes
consistent with `max_altitude_m`). The slug / fact / source table for spot-checking is
`scripts/output/hero-facts-sources.md`.

## 9. Remaining manual actions
- Run the six SQL files in the order in section 5 (plus the approve-photos export) in the
  Supabase SQL editor — no SQL was run against the live database.
- Review `scripts/output/photo-review.html` and export/run the approve SQL; until it runs,
  no trail shows a photo anywhere (the gate defaults `image_approved = false`), and the
  trail-of-the-day card is absent.
- The GitHub push also triggered builds for six other Vercel projects in the `paradoxxx`
  team besides `trail-aoqh` (trail-rv1t, trail-bo8c, trail-9vnz, trail, trail-n9iu,
  hiking-trail-explorer-ot5v). Two of those projects have a history of Error builds
  unrelated to this repo's current code; if they are stale clones of the same repo,
  disconnect their Git integration in Vercel so only trail-aoqh deploys.
- Pre-existing (untouched) lint warnings: two unused-var warnings in `src/test/setup.ts`.

## 10. After the deploy completes
Hard-refresh the site with **Ctrl+Shift+R** to bypass cached HTML/JS and pick up the new
photos, panel, ratings and trail-of-the-day behavior.
