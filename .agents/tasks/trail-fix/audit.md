# Trail App Data Source Audit

**Date:** Audit produced from static code analysis (no live DB queries).  
**Repo root:** `c:\Users\omiir\OneDrive\Desktop\trail`

---

## 1. Every Data-Loading Location

### 1a. Supabase queries

All Supabase reads go through `src/lib/supabase/server.ts` (`createClient()`) or `src/lib/supabase/client.ts`. The relevant calls are in `src/app/page.tsx` → `fetchHeroData()`.

| Call | File | Columns selected | Filter / limit |
|------|------|-----------------|----------------|
| Count query | `src/app/page.tsx` `fetchHeroData()` | `id` (count only, `head: true`) | none |
| Hero photos | `src/app/page.tsx` `fetchHeroData()` | `slug, name, image_url, image_source_url, region, max_altitude_m, difficulty, description` | `.not('image_url', 'is', null)` · limit 5 |
| Strip trails | `src/app/page.tsx` `fetchHeroData()` | `slug, name, image_url, region, max_altitude_m, duration_days, difficulty, best_months` | limit 200 |
| Trail UUID lookup | `src/app/trails/[slug]/page.tsx` | `id` | `.eq('slug', slug)` · `.maybeSingle()` |

**Key observation:** The TypeScript type file `src/lib/supabase/types.ts` does **not** declare `image_url` or `image_source_url` on the `trails` table Row. The queries cast results as `unknown` to bypass the type system. This confirms `image_url` was added to the live Supabase DB as a column *after* `schema.sql` was written — the schema file still has no `image_url` column.

**No `image_url` in `schema.sql`.** The schema defines: `id, slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary, created_at, updated_at`. No image columns.

**No `image_url` in any seed file.** `supabase/seed.sql`, `seed/seed-1.sql`, `seed/seed-2.sql`, and `seed/seed-3.sql` all use the same INSERT column list (the 23 columns above), which does not include `image_url`. Image URLs must have been added manually via the Supabase dashboard.

### 1b. Local files

| File | Structure | Trail count |
|------|-----------|-------------|
| `data/trails.ts` | `const baseTrails: Trail[]` exported as part of `trails` | 51 trails |
| `data/trails/maharashtra.json` | JSON array | 7 trails |
| `data/trails/maharashtra-2.json` | JSON array | 16 trails |
| `data/trails/india-states.json` | JSON array | 10 trails |
| `data/trails/central-east-india.json` | JSON array | 11 trails |
| `data/trails/northeast-india.json` | JSON array | 14 trails |
| **Total** | | **109 trails** |

The five JSON files are statically imported in `data/trails.ts` and merged into the `trails` export:

```ts
export const trails: Trail[] = [
  ...baseTrails,
  ...(maharashtraTrails as unknown as Trail[]),
  ...(maharashtra2Trails as unknown as Trail[]),
  ...(indiaStatesTrails as unknown as Trail[]),
  ...(centralEastTrails as unknown as Trail[]),
  ...(northeastTrails as unknown as Trail[]),
];
```

None of the JSON trail objects have `image_url`, `image_thumb_url`, `image_credit`, `image_license`, or `image_source_url` fields.

### 1c. Merge / dedup logic

There is **none**. Each surface reads either Supabase (hero + photo strip + count) **or** the local `trails` array (Explore, trail detail pages, filter bar, home sections) — never both combined. No code merges image fields from Supabase into local trail objects.

---

## 2. Which Source Powers Each Surface

| Surface | Data source (before fix) | Data source (after fix plan) |
|---------|--------------------------|------------------------------|
| Home hero crossfade photos | Supabase `public.trails` (`.not('image_url','is',null)`, limit 5) | Supabase (unchanged, needs `image_url` on all 109 rows) |
| Trail of the Day | Same as hero — first photo in the hero `photos[]` array at `startIndex` | Same as hero |
| Photo strip — Hikeable in {Month} | Supabase `public.trails` (limit 200), filters by `best_months` on client | Supabase (unchanged, needs `image_url` + `best_months` on all rows) |
| Filter bar live count | **Local** `data/trails` (109 trails) — `countMatchingTrails()` in `FilterBar.tsx` | Local (acceptable; keep as-is or switch to Supabase count) |
| `/explore` page | **Local** `data/trails` (109 trails) passed to `<ExploreClient>` | Supabase once all 109 rows are seeded |
| `/trails/[slug]` pages | **Local** `data/trails` for trail data; Supabase only to look up trail `id` | Same pattern once seeded |
| Home trail cards (Trending / Beginners / Nepal) | **Local** `data/trails` via `getTrailsBySlug()` | Local (slugs hardcoded in page.tsx) |
| Region quick-links counts | **Local** `data/trails` | Local |

---

## 3. Why the Hero Shows the Ridgeline Fallback

### The threshold check

In `src/components/hero/CinematicHero.tsx` line:

```ts
const hasEnoughPhotos = photos.length >= 3;
```

The ridgeline SVG renders when `photos.length < 3`. The crossfade, pause/play button, and photo credits are all gated on `hasEnoughPhotos`.

### What `fetchHeroData()` queries

The hero photos query:

```ts
supabase
  .from('trails')
  .select('slug, name, image_url, image_source_url, region, max_altitude_m, difficulty, description')
  .not('image_url', 'is', null)
  .limit(5)
```

This would return up to 5 rows where `image_url IS NOT NULL`. The user confirmed 49 rows in `public.trails` have `image_url` set. Those 49 rows all come from `seed.sql` (the original 51 baseTrails, minus `dodital-darwa` and `dzongri-goechala`).

### Why 0 photos are returned

The most likely reason is a **Supabase connection / environment variable failure at build time**. The `fetchHeroData()` function has a bare `catch {}` block:

```ts
} catch {
  return { photos: [], trailCount: localCount, startIndex: 0, stripTrails: [] };
}
```

If `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` is missing or the Supabase client throws at construction time, the function silently returns `photos: []` — zero photos — and the ridgeline renders.

**Additional caching risk:** `fetchHeroData()` calls `createClient()` which calls `cookies()` from `next/headers`. Using `cookies()` in a Server Component forces dynamic rendering for that segment, so the data is not permanently frozen at build time. However, if the environment variables are absent in the Vercel deployment environment, every request returns the empty fallback.

**No explicit `cache: 'no-store'` or `revalidate` directive** is set in `page.tsx` (no `export const dynamic` or `export const revalidate`). The page relies on `cookies()` triggering dynamic mode.

**Summary of causes for ridgeline appearing:**
1. `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` not set in Vercel → `createClient()` throws → catch returns `photos: []`.
2. Supabase RLS or network error → query returns `data: null` or error → `photos: []`.
3. The 49 trails with `image_url` only exist in `seed.sql` rows, which correspond to slugs from `baseTrails`. If Supabase was never seeded (or the `image_url` column was never added), `photosResult.data` is `null` or empty.

---

## 4. Slug Comparison — Supabase vs Local

### Local slug set (109 total)

**51 slugs in `data/trails.ts` baseTrails (= Supabase `seed.sql`):**

| # | Slug |
|---|------|
| 1 | anamudi |
| 2 | annapurna-base-camp |
| 3 | annapurna-circuit |
| 4 | beas-kund |
| 5 | bhrigu-lake |
| 6 | brahmatal |
| 7 | chadar |
| 8 | chandrakhani-pass |
| 9 | chembra-peak |
| 10 | chopta-tungnath |
| 11 | dodital-darwa |
| 12 | dudhsagar-falls |
| 13 | dzongri-goechala |
| 14 | everest-base-camp |
| 15 | gokyo-lakes |
| 16 | gosaikunda |
| 17 | hampta-pass |
| 18 | harishchandragad |
| 19 | har-ki-dun |
| 20 | hemkund-sahib |
| 21 | kalsubai |
| 22 | kanchenjunga-base-camp |
| 23 | kashmir-great-lakes |
| 24 | kedarkantha |
| 25 | kheerganga |
| 26 | khopra-danda |
| 27 | kodachadri |
| 28 | kuari-pass |
| 29 | kudremukh |
| 30 | langtang-valley |
| 31 | manaslu-circuit |
| 32 | mardi-himal |
| 33 | markha-valley |
| 34 | meesapulimala |
| 35 | pin-parvati |
| 36 | poon-hill |
| 37 | rajmachi |
| 38 | rara-lake |
| 39 | roopkund |
| 40 | rupin-pass |
| 41 | sandakphu-phalut |
| 42 | sar-pass |
| 43 | stok-kangri |
| 44 | tadiandamol |
| 45 | tarsar-marsar |
| 46 | three-passes |
| 47 | triund |
| 48 | tsum-valley |
| 49 | upper-dolpo |
| 50 | upper-mustang |
| 51 | valley-of-flowers |

Note: `dodital-darwa` and `dzongri-goechala` are in the DB but have no `image_url` set.

---

### 58 slugs NOT yet in Supabase (in `seed-1.sql`, `seed-2.sql`, `seed-3.sql` — ready to run)

These trails exist in the local JSON files and have seed SQL already generated. They need to be inserted into the live DB by running the three seed files.

**From `seed-1.sql` (central-east-india + india-states partial):**

| # | Slug |
|---|------|
| 1 | agasthyakoodam |
| 2 | araku-valley-coffee-trail |
| 3 | deomali-peak |
| 4 | dhupgarh-pachmarhi |
| 5 | dzukou-valley |
| 6 | gandikota-gorge-trek |
| 7 | girnar |
| 8 | guru-shikhar-mount-abu |
| 9 | kanger-valley-chhattisgarh |
| 10 | kolukkumalai |
| 11 | kumara-parvatha |
| 12 | living-root-bridges |
| 13 | mahendragiri-odisha |
| 14 | mullayanagiri |
| 15 | netarhat-jharkhand |
| 16 | parasnath-hill |
| 17 | simlipal-forest-trek |
| 18 | talakona-waterfall-trek |
| 19 | tirumala-alipiri-steps |
| 20 | velliangiri-hills |

**From `seed-2.sql` (maharashtra-2):**

| # | Slug |
|---|------|
| 1 | alang-madan-kulang |
| 2 | andharban |
| 3 | asola-aravalli-trail |
| 4 | bhimashankar |
| 5 | devkund-waterfall |
| 6 | harihar-fort |
| 7 | kalavantin-durg |
| 8 | korigad |
| 9 | kothaligad |
| 10 | lohagad |
| 11 | naneghat-pass |
| 12 | peb-vikatgad |
| 13 | pratapgad |
| 14 | purandar |
| 15 | ratangad |
| 16 | salher-salota |
| 17 | sinhagad |
| 18 | tikona |
| 19 | vasota |
| 20 | visapur |

**From `seed-3.sql` (maharashtra remainder + northeast-india):**

| # | Slug |
|---|------|
| 1 | jampui-hills-tripura |
| 2 | japfu-peak-nagaland |
| 3 | laitlum-canyons |
| 4 | maenam-hill-sikkim |
| 5 | mawryngkhang-bamboo-trek |
| 6 | neora-valley-trek |
| 7 | nohkalikai-falls-trek |
| 8 | phawngpui-blue-mountain |
| 9 | raigad |
| 10 | rajgad |
| 11 | reiek-mizoram |
| 12 | siroy-hills-manipur |
| 13 | tawang-sela-pass-trek |
| 14 | tendong-hill-sikkim |
| 15 | tikona *(also seed-2)* |
| 16 | tonglu-tumling-kalimpong |
| 17 | torna |
| 18 | tung-fort |
| 19 | ziro-valley-arunachal |

*(Note: `tikona` appears in both seed-2 and seed-3; `ON CONFLICT (slug) DO NOTHING` handles the duplicate safely.)*

---

## 5. `next.config.ts` Image Remote Patterns

Both required domains are present with `pathname: '/**'`:

```ts
{
  protocol: "https",
  hostname: "upload.wikimedia.org",
  pathname: "/**",
},
{
  protocol: "https",
  hostname: "thumb.wikimedia.org",
  pathname: "/**",
},
```

A third pattern covers Supabase storage (`*.supabase.co`). **No issue here.**

---

## Recommended Fix Plan (Option A: SQL seed + single Supabase source)

### Why option A is cleaner

The app already queries Supabase for the hero and photo strip. Extending that to cover all 109 trails eliminates the split between "photo data from Supabase" and "trail data from local files." All surfaces then read a single source, counts match across every page, and adding a new trail only requires one insert.

### Step 1 — Add `image_url` column to the schema (if not already present in live DB)

The live DB already has `image_url` on the `public.trails` table (49 of 51 rows have it populated). Confirm and optionally add related columns:

```sql
ALTER TABLE public.trails
  ADD COLUMN IF NOT EXISTS image_url         TEXT,
  ADD COLUMN IF NOT EXISTS image_thumb_url   TEXT,
  ADD COLUMN IF NOT EXISTS image_credit      TEXT,
  ADD COLUMN IF NOT EXISTS image_license     TEXT,
  ADD COLUMN IF NOT EXISTS image_source_url  TEXT;
```

Run this once in the Supabase SQL editor.

### Step 2 — Seed the 58 missing trails

Run these files **in order** in the Supabase SQL editor:

1. `supabase/seed/seed-1.sql` — 20 trails (central-east India + india-states)
2. `supabase/seed/seed-2.sql` — 20 trails (maharashtra-2)
3. `supabase/seed/seed-3.sql` — 18+ trails (remaining maharashtra + northeast India)

Each file is wrapped in `BEGIN; … COMMIT;` and uses `ON CONFLICT (slug) DO NOTHING`, so they are safe to re-run.

### Step 3 — Add `image_url` values for the 58 new rows

After seeding, the 58 new rows will have `image_url = NULL`. To get photos in the hero and photo strip for those trails, update each row with a Wikimedia Commons image URL. This can be done via the Supabase table editor or a bulk SQL UPDATE.

The two existing rows without images (`dodital-darwa`, `dzongri-goechala`) also need their `image_url` populated.

### Step 4 — Fix the hero fetch (address the ridgeline bug)

In `src/app/page.tsx`, `fetchHeroData()`:

1. Add `console.log` or server-side error reporting so Supabase errors are never silently swallowed.
2. Add `export const dynamic = 'force-dynamic'` to `page.tsx` (or keep relying on `cookies()` to force dynamic — the current approach works, but making it explicit avoids surprises).
3. Confirm environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set in the Vercel project settings.

The threshold `photos.length >= 3` (show photos) vs `< 3` (show ridgeline) can remain as-is; once Supabase returns photos, the ridgeline disappears automatically.

### Step 5 — Switch Explore page and trail detail pages to Supabase

Once all 109 rows are seeded and have `image_url` populated:

- `src/app/explore/page.tsx` — replace `trails` import with a Supabase fetch (server component).
- `src/app/trails/[slug]/page.tsx` — replace local `trails.find()` with a Supabase row fetch by slug.
- `src/components/hero/FilterBar.tsx` — replace local `allTrails` import with a Supabase count query (or keep local for instant client-side counts).

This step is optional until all images are in place; the trail data itself is complete in the local files.

---

## Summary

The root cause of the ridgeline fallback is that `fetchHeroData()` returns `photos: []` when the Supabase query fails (most likely because `NEXT_PUBLIC_SUPABASE_*` env vars are absent or the `image_url` column query errors). The 51 rows in `public.trails` do have `image_url` on 49 of them, so if the env vars are correct and the query reaches the DB, the hero should show photos immediately.

The 58 JSON-only trails are absent from Supabase because `seed-1.sql`, `seed-2.sql`, and `seed-3.sql` have never been run. Running them (in order) brings the DB to 109 rows, matching the local `trails` array, so counts will align across all surfaces.
