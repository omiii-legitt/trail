import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { trails } from '../../../../data/trails';
import TrailDetailClient from './client';
import type { Trail } from '@/types/trail';

// ---------------------------------------------------------------------------
// Static generation
// ---------------------------------------------------------------------------

export function generateStaticParams(): { slug: string }[] {
  return trails.map((t) => ({ slug: t.slug }));
}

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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trail-explorer.vercel.app';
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
    },
    twitter: {
      card: 'summary_large_image',
      title: trail.name,
      description: `${trail.region}, ${trail.country} · ${trail.distanceKm} km · ${trail.durationDays} days`,
    },
    alternates: { canonical: pageUrl },
  };
}

// ---------------------------------------------------------------------------
// JSON-LD helper
// ---------------------------------------------------------------------------

function buildJsonLd(trail: Trail) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trail-explorer.vercel.app';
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

  // We pass null for trailDbId when Supabase is not configured;
  // the client only uses it when supabaseConfigured is true.
  const trailDbId: string | null = null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(trail)) }}
      />
      <TrailDetailClient
        trail={trail}
        similarTrails={similarTrails}
        trailDbId={trailDbId}
        supabaseConfigured={supabaseConfigured}
      />
    </>
  );
}
