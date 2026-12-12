/**
 * Shared server-side data function: merges Supabase image fields into the
 * local trails array by slug. Works in hybrid mode — the local array has all
 * 109 trails; Supabase currently holds ~51 rows with image_url populated.
 *
 * Uses cache: 'no-store' semantics via the Supabase client (which calls
 * cookies() and forces dynamic rendering), plus an explicit 'force-dynamic'
 * export so the result is never frozen at build time.
 */

import { trails as localTrails } from '../../data/trails';
import heroFactsJson from '../../data/hero-facts.json';
import { createClient } from '@/lib/supabase/server';
import type { Trail } from '@/types/trail';

/** Local slug → hero fact fallback (data/hero-facts.json, PHASE 4). */
const heroFacts = heroFactsJson as Record<string, string>;

interface TrailImageRow {
  slug: string;
  image_url: string | null;
  image_thumb_url: string | null;
  image_credit: string | null;
  image_license: string | null;
  image_source_url: string | null;
  image_approved: boolean | null;
  hero_fact: string | null;
}

/** Fill heroFact from the local JSON fallback when Supabase has none. */
function withLocalHeroFacts(trails: Trail[]): Trail[] {
  return trails.map((trail) =>
    trail.heroFact ? trail : { ...trail, heroFact: heroFacts[trail.slug] },
  );
}

export async function getTrailsWithImages(): Promise<Trail[]> {
  try {
    const supabase = await createClient();

    const result = await (supabase
      .from('trails')
      .select('slug, image_url, image_thumb_url, image_credit, image_license, image_source_url, image_approved, hero_fact') as unknown as Promise<{
        data: TrailImageRow[] | null;
        error: { message: string; code?: string } | null;
      }>);

    if (result.error) {
      console.error('[trails-data] Supabase error:', result.error);
      return withLocalHeroFacts(localTrails);
    }

    const rows = result.data ?? [];
    console.log('[trails-data] Supabase rows fetched:', rows.length);

    if (rows.length === 0) {
      return withLocalHeroFacts(localTrails);
    }

    // Build a lookup map from slug → image row
    const imageMap = new Map<string, TrailImageRow>();
    for (const row of rows) {
      imageMap.set(row.slug, row);
    }

    // Merge image fields into local trails (all 109 entries)
    return localTrails.map((trail) => {
      const img = imageMap.get(trail.slug);
      const heroFact = img?.hero_fact ?? trail.heroFact ?? heroFacts[trail.slug];
      return {
        ...trail,
        imageUrl: img?.image_url ?? trail.imageUrl,
        imageThumbUrl: img?.image_thumb_url ?? trail.imageThumbUrl,
        imageCredit: img?.image_credit ?? trail.imageCredit,
        imageLicense: img?.image_license ?? trail.imageLicense,
        imageSourceUrl: img?.image_source_url ?? trail.imageSourceUrl,
        imageApproved: img ? img.image_approved ?? false : trail.imageApproved,
        heroFact,
      };
    });
  } catch (err) {
    console.error('[trails-data] Unexpected error:', err);
    return withLocalHeroFacts(localTrails);
  }
}
