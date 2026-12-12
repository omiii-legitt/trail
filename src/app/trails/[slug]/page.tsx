import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { trails } from '../../../../data/trails';
import heroFactsJson from '../../../../data/hero-facts.json';
import TrailDetailClient from './client';
import type { Trail } from '@/types/trail';

/** Local slug → hero fact fallback (data/hero-facts.json, PHASE 4). */
const heroFacts = heroFactsJson as Record<string, string>;

// ---------------------------------------------------------------------------
// Static generation
// ---------------------------------------------------------------------------

export function generateStaticParams(): { slug: string }[] {
  return trails.map((t) => ({ slug: t.slug }));
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
// The hero photo depends on the trail's Supabase row (image_approved), so the
// page renders per-request instead of being frozen at build time.
export const dynamic = 'force-dynamic';

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const trail = trails.find((t) => t.slug === slug);
  if (!trail) {
    return { title: 'Trail not found – Trail Explorer' };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trail-aoqh.vercel.app';
  const pageUrl = `${siteUrl}/trails/${trail.slug}`;

  return {
    title: `${trail.name} – Trail Explorer`,
    description: trail.description.slice(0, 155),
    openGraph: {
      title: trail.name,
      description: `${trail.region}, ${trail.country} · ${trail.distanceKm} km · ${trail.durationDays} days · ${trail.difficulty}`,
      url: pageUrl,
      siteName: 'Trail Explorer',
      type: 'website',
      images: ['/og.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: trail.name,
      description: `${trail.region}, ${trail.country} · ${trail.distanceKm} km · ${trail.durationDays} days`,
      images: ['/og.png'],
    },
    alternates: { canonical: pageUrl },
  };
}

// ---------------------------------------------------------------------------
// JSON-LD helper
// ---------------------------------------------------------------------------

function buildJsonLd(trail: Trail) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trail-aoqh.vercel.app';
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: trail.name,
    description: trail.description.slice(0, 300),
    url: `${siteUrl}/trails/${trail.slug}`,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: trail.startCoords[1],
      longitude: trail.startCoords[0],
    },
    touristType: 'Hikers',
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'distanceKm', value: trail.distanceKm },
      { '@type': 'PropertyValue', name: 'elevationGainM', value: trail.elevationGainM },
      { '@type': 'PropertyValue', name: 'maxAltitudeM', value: trail.maxAltitudeM },
      { '@type': 'PropertyValue', name: 'durationDays', value: trail.durationDays },
      { '@type': 'PropertyValue', name: 'difficulty', value: trail.difficulty },
    ],
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: trail.region,
      containedInPlace: { '@type': 'Country', name: trail.country },
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

function getSimilarTrails(trail: Trail): Trail[] {
  return trails
    .filter(
      (t) =>
        t.slug !== trail.slug &&
        (t.region === trail.region || t.difficulty === trail.difficulty),
    )
    .slice(0, 3);
}

import { createClient as createServerClient } from '@/lib/supabase/server';

interface TrailDetailImageRow {
  id: string;
  image_url: string | null;
  image_thumb_url: string | null;
  image_credit: string | null;
  image_license: string | null;
  image_source_url: string | null;
  image_approved: boolean | null;
  hero_fact: string | null;
}

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
  return (
    url.length > 0 &&
    key.length > 0 &&
    !url.includes('placeholder') &&
    !key.includes('placeholder')
  );
}

export default async function TrailDetailPage({ params }: Props) {
  const { slug } = await params;
  const trail = trails.find((t) => t.slug === slug);

  if (!trail) {
    notFound();
  }

  const similarTrails = getSimilarTrails(trail);
  const supabaseConfigured = isSupabaseConfigured();

  // Fetch the trail's Supabase row: its UUID (for user features) plus the
  // image fields, including image_approved — the hero only shows a photo when
  // image_approved is true on the database record.
  // Falls back to the local trail when Supabase is unconfigured or unseeded.
  let trailDbId: string | null = null;
  const trailWithImages: Trail = { ...trail };
  if (supabaseConfigured) {
    try {
      const supabase = await createServerClient();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data } = await (supabase as any)
        .from('trails')
        .select('id, image_url, image_thumb_url, image_credit, image_license, image_source_url, image_approved, hero_fact')
        .eq('slug', slug)
        .maybeSingle();
      const row = data as TrailDetailImageRow | null;
      trailDbId = row?.id ?? null;
      if (row) {
        trailWithImages.imageUrl = row.image_url ?? trail.imageUrl;
        trailWithImages.imageThumbUrl = row.image_thumb_url ?? trail.imageThumbUrl;
        trailWithImages.imageCredit = row.image_credit ?? trail.imageCredit;
        trailWithImages.imageLicense = row.image_license ?? trail.imageLicense;
        trailWithImages.imageSourceUrl = row.image_source_url ?? trail.imageSourceUrl;
        trailWithImages.imageApproved = row.image_approved ?? false;
        trailWithImages.heroFact = row.hero_fact ?? trailWithImages.heroFact;
      }
    } catch {
      // Non-fatal: user features will be hidden, rest of the page works fine.
    }
  }
  // Local JSON fallback so the hero fact shows before the SQL runs in Supabase.
  if (!trailWithImages.heroFact) {
    trailWithImages.heroFact = heroFacts[slug];
  }
  const similarWithFacts = similarTrails.map(
    (t) => ({ ...t, heroFact: heroFacts[t.slug] ?? t.heroFact }),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(trail)) }}
      />
      <TrailDetailClient
        trail={trailWithImages}
        similarTrails={similarWithFacts}
        trailDbId={trailDbId}
        supabaseConfigured={supabaseConfigured}
      />
    </>
  );
}
