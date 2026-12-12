# Review: Data-Source Fix — Trail Explorer

**Verdict:** CHANGES_REQUESTED

---

## Evidence read

- `git diff HEAD~2 HEAD` across `src/app/page.tsx`, `src/components/hero/CinematicHero.tsx`, `src/lib/trails-data.ts`, `src/test/hero-data-source.test.tsx`, `src/test/setup.ts`, `next.config.ts`
- Full file reads of every changed file
- Commit message for `a99a920` (recorded: lint OK, tsc OK, vitest 213/213, build OK)

---

## Findings

### BLOCKER 1 — `getTrailsWithImages` is dead code; no surface ever calls it

**File:** `src/lib/trails-data.ts` (entire file)  
**Callers checked:** `src/app/page.tsx`, `src/app/explore/page.tsx`, `src/app/trails/[slug]/page.tsx`, `src/components/trail/TrailCard.tsx`

`getTrailsWithImages()` merges Supabase image fields into the local `trails` array. It was added in commit `2a474d3` but no page or component imports or calls it. A project-wide search for the function name finds only the definition in `src/lib/trails-data.ts`.

Consequence: the merge never executes. The explore page (`src/app/explore/page.tsx`) still passes the raw local `trails` import to `<ExploreClient>`, trail cards still read `trail.imageThumbUrl` from the unmerged local object (which is `undefined` for all 109 trails because no JSON trail has that field), and the filter bar still counts from the raw local array. Requirement 1 — "all surfaces read from the same merged trail list" — is not met.

**Required correction:** Import and call `getTrailsWithImages()` wherever the merged list is needed. At minimum, `src/app/explore/page.tsx` must replace `import { trails } from '../../data/trails'` with an `await getTrailsWithImages()` call in its server component, and `src/app/page.tsx` should do the same for `getTrailsBySlug` / `RegionQuickLinks` calls so the counts shown there reflect the enriched data. The hero `trailCount` is already drawn from Supabase's row count, but until the seed SQL is run the DB only holds ~51 rows, so it diverges from the 109-trail local count.

---

### BLOCKER 2 — Hero `trailCount` comes from Supabase row count, not from the merged 109-trail list

**File:** `src/app/page.tsx`, `fetchHeroData()`, line computing `trailCount`:

```ts
const trailCount = countResult.count ?? localCount;
```

`countResult.count` is Supabase's `SELECT count(id)` over the `public.trails` table, which currently has ~51 rows (the user-confirmed fact is 51 rows in the DB). The local array has 109. The hero subline therefore displays "51 trails across India and Nepal" while the explore page and filter bar show 109 trails.

Requirement 1 says "all surfaces … must show the same trail count." The fix applied `getTrailsWithImages` to avoid this, but since that function is never called (see Blocker 1), the counts remain split.

**Required correction:** Once Blocker 1 is resolved, derive `trailCount` from the merged list length (or from a Supabase count after the seed SQL files have been run and all 109 rows exist). The simplest immediate fix without requiring DB changes: use `localCount` (i.e., `trails.length` = 109) as the hero `trailCount` unconditionally, matching explore and filter bar.

---

## Passing requirements

| Req | Status | Evidence |
|-----|--------|----------|
| 2 — `force-dynamic` on hero fetch | ✓ | `export const dynamic = 'force-dynamic'` added to `src/app/page.tsx` |
| 3 — Crossfade ≥ 2 photos; ridgeline < 2 | ✓ | `hasEnoughPhotos = photos.length >= 2` in `CinematicHero.tsx` |
| 4 — Console logs photo count + Supabase errors | ✓ | `console.log('[hero] photos found:', photos.length)` and `console.error('[hero] Supabase error:', photosResult.error)` in `page.tsx`; `[trails-data]` equivalents in `trails-data.ts` |
| 5 — `image_url` for hero background | ✓ | `src={photo.image_url}` at `CinematicHero.tsx:187` |
| 5 — `image_thumb_url` for cards (fallback to `image_url`) | Partial — interface field added, but dead code means cards never receive it at runtime |
| 6 — `onError` skips broken images | ✓ | `onError` handler updates `failedSlugs` state; image is conditionally rendered via `!failedSlugs.has(photo.slug)` |
| 7 — remotePatterns for both Wikimedia hostnames | ✓ | `upload.wikimedia.org` and `thumb.wikimedia.org` both present with `pathname: '/**'` in `next.config.ts` |
| 8 — Vitest tests for hero + ridgeline + count consistency | ✓ | `src/test/hero-data-source.test.tsx` covers photo mode, ridgeline at 0 and 1 photo, count consistency; recorded as 213/213 passing |
| 9 — No auth/theming/map/redesign changes | ✓ | Diff confined to data layer, hero component, tests, config |
| 10 — No secrets in committed files | ✓ | No credentials found in diff |
| 11 — tsc 0 errors, lint 0 errors | ✓ | Recorded in commit message |
