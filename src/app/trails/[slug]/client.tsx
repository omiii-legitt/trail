'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';
import {
  Ruler, TrendingUp, Mountain, Clock, Zap,
  MapPin, Map, Share2, Download,
  Bookmark, BookmarkCheck, CheckCircle, Circle, User,
  Route, BarChart2, Cloud, CalendarDays, FileText, Backpack,
  RefreshCw, Wallet, Sparkles,
} from 'lucide-react';
import type { Trail, Difficulty } from '@/types/trail';
import { TrailMap } from '@/components/map';
import TrailCard from '@/components/trail/TrailCard';
import WeatherWidget from '@/components/trail/WeatherWidget';
import MountainIllustration from '@/components/trail/MountainIllustration';
import dynamic from 'next/dynamic';

const TripPlanner = dynamic(() => import('@/components/trail/TripPlanner'), { ssr: false });
import { generateGPX } from '@/lib/gpx';
import { createClient } from '@/lib/supabase/client';

// ---------------------------------------------------------------------------
// Helpers / constants
// ---------------------------------------------------------------------------

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Easy: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Moderate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  Hard: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  Expert: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const GRADIENT_BY_DIFFICULTY: Record<Difficulty, string> = {
  Easy: 'from-green-700 via-green-800 to-emerald-900',
  Moderate: 'from-yellow-700 via-amber-800 to-orange-900',
  Hard: 'bg-gradient-to-br from-orange-700 via-orange-800 to-red-900',
  Expert: 'from-red-700 via-red-800 to-rose-900',
};

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const ALL_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Packing list grouped by category
const PACKING_LIST: { category: string; items: string[] }[] = [
  {
    category: 'Clothing',
    items: [
      'Moisture-wicking base layer (top + bottom)',
      'Insulating mid layer (fleece or down jacket)',
      'Waterproof / windproof outer shell',
      'Trekking pants (zip-off for versatility)',
      'Warm hat and buff / neck gaiter',
      'Sun hat or cap',
      'Gloves (liner + insulated)',
      'Wool or synthetic trekking socks ×3 pairs',
      'Camp shoes or sandals',
    ],
  },
  {
    category: 'Navigation',
    items: [
      'Downloaded offline map (Maps.me or OsmAnd)',
      'Printed route / waypoints (backup)',
      'Compass',
      'GPS device or phone with GPS enabled',
    ],
  },
  {
    category: 'Safety',
    items: [
      'First-aid kit (bandages, antiseptic, blister pads)',
      'Personal medications and prescription',
      'Altitude sickness tablets (Diamox – consult doctor)',
      'Emergency whistle',
      'Headlamp + spare batteries',
      'Space / emergency blanket',
      'Trekking poles',
      'Sunscreen SPF 50+ and lip balm',
      'Sunglasses (UV protection)',
    ],
  },
  {
    category: 'Food & Water',
    items: [
      'Water bottles or hydration reservoir (2 L capacity)',
      'Water purification tablets or filter',
      'High-energy snacks (nuts, energy bars, dry fruit)',
      'Electrolyte packets',
      'Camp meals if camping above villages',
    ],
  },
  {
    category: 'Documents',
    items: [
      'Government-issued photo ID (Aadhaar / Passport)',
      'Trek permit (if required)',
      'Permits for restricted areas (if applicable)',
      'Emergency contacts written on paper',
      'Travel insurance documents',
      'Cash (ATMs are rare near trailheads)',
    ],
  },
];

// ---------------------------------------------------------------------------
// Section wrapper
// ---------------------------------------------------------------------------

function Section({
  id,
  title,
  icon,
  children,
}: {
  id?: string;
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
        {icon && <span className="text-forest-600 dark:text-forest-400 flex-shrink-0" aria-hidden="true">{icon}</span>}
        {title}
      </h2>
      {children}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Elevation profile data
// ---------------------------------------------------------------------------

interface ElevPoint {
  distKm: number;
  altM: number;
  name?: string;
}

function buildElevationData(trail: Trail): ElevPoint[] {
  if (trail.waypoints.length < 2) return [];

  // Build cumulative distances from waypoints
  const pts: ElevPoint[] = [];
  let cumDist = 0;
  for (let i = 0; i < trail.waypoints.length; i++) {
    if (i > 0) {
      const [lng1, lat1] = trail.waypoints[i - 1].coords;
      const [lng2, lat2] = trail.waypoints[i].coords;
      // Haversine approximation
      const R = 6371;
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLng = ((lng2 - lng1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLng / 2) ** 2;
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      cumDist += R * c;
    }
    pts.push({
      distKm: Math.round(cumDist * 10) / 10,
      altM: trail.waypoints[i].altitudeM,
      name: trail.waypoints[i].name,
    });
  }
  return pts;
}

// ---------------------------------------------------------------------------
// GPX download helper
// ---------------------------------------------------------------------------

function downloadGPX(trail: Trail) {
  const gpx = generateGPX(trail);
  const blob = new Blob([gpx], { type: 'application/gpx+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${trail.slug}.gpx`;
  a.click();
  URL.revokeObjectURL(url);
}

// ---------------------------------------------------------------------------
// Bookmark / save button for the hero
// ---------------------------------------------------------------------------

function BookmarkHeroButton({ trail }: { trail: Trail }) {
  const supabase = useMemo(() => createClient(), []);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    if (!supabase) { const t = setTimeout(() => setCheckedAuth(true), 0); return () => clearTimeout(t); }
    supabase.auth.getUser().then(({ data }) => {
      const uid = data.user?.id ?? null;
      setUserId(uid);
      setCheckedAuth(true);
      if (!uid) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (supabase as any)
        .from('saved_trails')
        .select('id')
        .eq('user_id', uid)
        .eq('trail_slug', trail.slug)
        .maybeSingle()
        .then(({ data: row }: { data: { id: string } | null }) => {
          if (row) setSaved(true);
        });
    });
  }, [supabase, trail.slug]);

  const toggle = async () => {
    if (!supabase || !userId) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any;
    setSaving(true);
    if (saved) {
      await sb.from('saved_trails').delete().eq('user_id', userId).eq('trail_slug', trail.slug);
      setSaved(false);
    } else {
      const { error } = await sb.from('saved_trails').insert({ user_id: userId, trail_slug: trail.slug });
      if (!error) setSaved(true);
    }
    setSaving(false);
  };

  if (!checkedAuth) return null;

  if (!userId) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-sm font-medium transition-colors backdrop-blur-sm"
      >
        <Bookmark className="w-4 h-4" aria-hidden="true" /> Save
      </Link>
    );
  }

  return (
    <button
      onClick={toggle}
      disabled={saving}
      aria-label={saved ? 'Remove from saved trails' : 'Save this trail'}
      aria-pressed={saved}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm disabled:opacity-60 ${
        saved
          ? 'bg-forest-500 hover:bg-forest-600 text-white'
          : 'bg-white/20 hover:bg-white/30 text-white'
      }`}
    >
      {saved
        ? <><BookmarkCheck className="w-4 h-4" aria-hidden="true" /> Saved</>
        : <><Bookmark className="w-4 h-4" aria-hidden="true" /> Save</>
      }
    </button>
  );
}

// ---------------------------------------------------------------------------
// Share button
// ---------------------------------------------------------------------------

function ShareButton({ trail }: { trail: Trail }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: trail.name,
      text: `Check out ${trail.name} trail – ${trail.distanceKm} km, ${trail.durationDays} days`,
      url: window.location.href,
    };
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // fell through to clipboard
      }
    }
    // Clipboard fallback
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <button
      onClick={handleShare}
      aria-label="Share this trail"
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-sm font-medium transition-colors backdrop-blur-sm"
    >
      {copied ? (
        <><Share2 className="w-4 h-4" aria-hidden="true" /> Link copied</>
      ) : (
        <><Share2 className="w-4 h-4" aria-hidden="true" /> Share</>
      )}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Packing checklist (localStorage per trail)
// ---------------------------------------------------------------------------

function PackingChecklist({ trailSlug }: { trailSlug: string }) {
  const storageKey = `packing-${trailSlug}`;
  // Use ref to track mount state for SSR hydration without setState in effect
  const [mounted, setMounted] = useState(false);
  const [checked, setChecked] = useState<Set<string>>(new Set());

  useEffect(() => {
    let initial: Set<string> = new Set();
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        initial = new Set(JSON.parse(stored) as string[]);
      }
    } catch {
      // ignore
    }
    // Use setTimeout to avoid synchronous setState in effect (lint rule)
    const t = setTimeout(() => {
      setChecked(initial);
      setMounted(true);
    }, 0);
    return () => clearTimeout(t);
  }, [storageKey]);

  const toggle = useCallback(
    (item: string) => {
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(item)) {
          next.delete(item);
        } else {
          next.add(item);
        }
        try {
          localStorage.setItem(storageKey, JSON.stringify([...next]));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [storageKey],
  );

  const totalItems = PACKING_LIST.reduce((s, c) => s + c.items.length, 0);
  const doneCount = checked.size;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all"
            style={{ width: `${totalItems > 0 ? (doneCount / totalItems) * 100 : 0}%` }}
            role="progressbar"
            aria-valuenow={doneCount}
            aria-valuemin={0}
            aria-valuemax={totalItems}
            aria-label="Packing progress"
          />
        </div>
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">
          {doneCount}/{totalItems} packed
        </span>
      </div>

      {PACKING_LIST.map((group) => (
        <div key={group.category}>
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
            {group.category}
          </h3>
          <ul className="space-y-1.5">
            {group.items.map((item) => {
              const id = `pack-${trailSlug}-${item}`;
              return (
                <li key={item} className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id={id}
                    checked={mounted && checked.has(item)}
                    onChange={() => toggle(item)}
                    className="mt-0.5 accent-green-700 flex-shrink-0"
                    aria-label={item}
                  />
                  <label
                    htmlFor={id}
                    className={`text-sm cursor-pointer select-none transition-colors ${
                      mounted && checked.has(item)
                        ? 'line-through text-gray-400 dark:text-gray-600'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {item}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// User features (Supabase-backed, shown only when configured + logged in)
// ---------------------------------------------------------------------------

interface UserTrailFeatureProps {
  trail: Trail;
  trailDbId: string | null;
}

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1" role="group" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
          aria-pressed={value >= star}
          className="text-2xl transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
        >
          {(hover || value) >= star ? '⭐' : '☆'}
        </button>
      ))}
    </div>
  );
}

function UserTrailFeatures({ trailDbId }: UserTrailFeatureProps) {
  const [isFav, setIsFav] = useState(false);
  const [favId, setFavId] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [completedId, setCompletedId] = useState<string | null>(null);
  const [completedOn, setCompletedOn] = useState('');
  const [notes, setNotes] = useState('');
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [reviewId, setReviewId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    // Safety net: if loaded never fires within 8s, stop spinning
    const t = setTimeout(() => setTimedOut(true), 8000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!supabase || !trailDbId) {
      // No DB configured or trail not seeded — stop immediately, don't spin
      const t = setTimeout(() => setLoaded(true), 0);
      return () => clearTimeout(t);
    }

    supabase.auth.getUser().then(({ data }) => {
      const uid = data.user?.id ?? null;
      setUserId(uid);
      if (!uid) {
        setLoaded(true);
        return;
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sb = supabase as any;

      Promise.all([
        sb.from('favorites').select('id').eq('user_id', uid).eq('trail_id', trailDbId).maybeSingle(),
        sb.from('completed_hikes').select('id,completed_on,notes').eq('user_id', uid).eq('trail_id', trailDbId).maybeSingle(),
        sb.from('reviews').select('id,rating,body').eq('user_id', uid).eq('trail_id', trailDbId).maybeSingle(),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ]).then(([favRes, compRes, revRes]: any[]) => {
        if (favRes.data) { setIsFav(true); setFavId(favRes.data.id); }
        if (compRes.data) {
          setIsCompleted(true);
          setCompletedId(compRes.data.id);
          setCompletedOn(compRes.data.completed_on);
          setNotes(compRes.data.notes ?? '');
        }
        if (revRes.data) {
          setRating(revRes.data.rating);
          setReview(revRes.data.body ?? '');
          setReviewId(revRes.data.id);
        }
        setLoaded(true);
      }).catch((err: Error) => {
        setLoadError(err.message ?? 'Failed to load your trail data.');
        setLoaded(true);
      });
    }).catch((err: Error) => {
      setLoadError(err.message ?? 'Auth error.');
      setLoaded(true);
    });
  }, [supabase, trailDbId]);

  const toggleFav = async () => {
    if (!supabase || !userId || !trailDbId) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any;
    setSaving(true);
    if (isFav && favId) {
      await sb.from('favorites').delete().eq('id', favId);
      setIsFav(false);
      setFavId(null);
    } else {
      const { data } = await sb
        .from('favorites')
        .insert({ user_id: userId, trail_id: trailDbId })
        .select('id')
        .single();
      if (data) {
        setIsFav(true);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setFavId((data as any).id);
      }
    }
    setSaving(false);
  };

  const toggleCompleted = async () => {
    if (!supabase || !userId || !trailDbId) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any;
    setSaving(true);
    if (isCompleted && completedId) {
      await sb.from('completed_hikes').delete().eq('id', completedId);
      setIsCompleted(false);
      setCompletedId(null);
      setCompletedOn('');
      setNotes('');
    } else {
      const date = completedOn || new Date().toISOString().split('T')[0];
      const { data } = await sb
        .from('completed_hikes')
        .insert({ user_id: userId, trail_id: trailDbId, completed_on: date })
        .select('id')
        .single();
      if (data) {
        setIsCompleted(true);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setCompletedId((data as any).id);
      }
    }
    setSaving(false);
  };

  const saveNotes = async () => {
    if (!supabase || !completedId) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('completed_hikes').update({ notes }).eq('id', completedId);
  };

  const saveReview = async () => {
    if (!supabase || !userId || !trailDbId || rating === 0) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sb = supabase as any;
    setSaving(true);
    if (reviewId) {
      await sb.from('reviews').update({ rating, body: review }).eq('id', reviewId);
    } else {
      const { data } = await sb
        .from('reviews')
        .insert({ user_id: userId, trail_id: trailDbId, rating, body: review })
        .select('id')
        .single();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (data) setReviewId((data as any).id);
    }
    setSaving(false);
  };

  if (!loaded && !timedOut) {
    return (
      <div className="animate-pulse space-y-3">
        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-48" />
        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-64" />
      </div>
    );
  }

  if ((!loaded && timedOut) || loadError) {
    return (
      <div className="rounded-xl border border-red-200 dark:border-red-800 p-4 text-sm text-red-700 dark:text-red-400">
        {loadError ?? 'Could not load your trail data.'}
        <button
          onClick={() => { setLoaded(false); setTimedOut(false); setLoadError(null); }}
          className="ml-3 inline-flex items-center gap-1 underline hover:no-underline"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Retry
        </button>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">
          Sign in to save this trail, track completion, and leave a review.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Favourite + completed */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={toggleFav}
          disabled={saving}
          aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
          aria-pressed={isFav}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors disabled:opacity-50 ${
            isFav
              ? 'bg-red-50 dark:bg-red-950 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900'
              : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-red-400 dark:hover:border-red-500'
          }`}
        >
          {isFav ? '❤️ Saved' : '🤍 Save trail'}
        </button>

        <button
          onClick={toggleCompleted}
          disabled={saving}
          aria-label={isCompleted ? 'Unmark as completed' : 'Mark as completed'}
          aria-pressed={isCompleted}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors disabled:opacity-50 ${
            isCompleted
              ? 'bg-green-50 dark:bg-green-950 border-green-400 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900'
              : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-green-400 dark:hover:border-green-500'
          }`}
        >
          {isCompleted ? '✅ Completed' : '🏁 Mark completed'}
        </button>

        {!isCompleted && (
          <input
            type="date"
            value={completedOn}
            onChange={(e) => setCompletedOn(e.target.value)}
            aria-label="Completion date"
            className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        )}
      </div>

      {/* Personal notes */}
      {isCompleted && (
        <div>
          <label
            htmlFor="trail-notes"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Personal notes
          </label>
          <textarea
            id="trail-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={saveNotes}
            rows={3}
            placeholder="Trip conditions, recommendations, memories…"
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
          />
          <p className="text-xs text-gray-400 mt-1">Auto-saved when you click away.</p>
        </div>
      )}

      {/* Rating + review */}
      <div>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your rating</p>
        <StarRating value={rating} onChange={setRating} />
        {rating > 0 && (
          <div className="mt-3">
            <label
              htmlFor="trail-review"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Short review (optional)
            </label>
            <textarea
              id="trail-review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={2}
              placeholder="What stood out? Any tips for other hikers?"
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
            />
            <button
              onClick={saveReview}
              disabled={saving}
              className="mt-2 px-4 py-1.5 bg-green-700 hover:bg-green-800 text-white text-sm rounded-lg transition-colors disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Save review'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface TrailDetailClientProps {
  trail: Trail;
  similarTrails: Trail[];
  trailDbId: string | null;
  supabaseConfigured: boolean;
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function TrailDetailClient({
  trail,
  similarTrails,
  trailDbId,
  supabaseConfigured,
}: TrailDetailClientProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [lat, lng] = [trail.startCoords[1], trail.startCoords[0]];
  const googleMapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;
  const osmAndUrl = `https://osmand.net/go?lat=${lat}&lon=${lng}`;

  const elevationData = useMemo(() => buildElevationData(trail), [trail]);

  const minAlt = elevationData.length > 0 ? Math.min(...elevationData.map((p) => p.altM)) : 0;
  const maxAlt = elevationData.length > 0 ? Math.max(...elevationData.map((p) => p.altM)) : 0;
  const startAlt = elevationData.length > 0 ? elevationData[0].altM : 0;
  const endAlt = elevationData.length > 0 ? elevationData[elevationData.length - 1].altM : 0;

  // Single-trail list for the map
  const mapTrails = useMemo(() => [trail], [trail]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* ------------------------------------------------------------------ */}
      {/* Back nav */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-12 flex items-center gap-3">
          <Link
            href="/explore"
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors flex items-center gap-1"
          >
            ← Explore
          </Link>
          <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">
            /
          </span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
            {trail.name}
          </span>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Hero */}
      {/* ------------------------------------------------------------------ */}
      <div
        className={`relative h-72 md:h-96 w-full bg-gradient-to-br ${GRADIENT_BY_DIFFICULTY[trail.difficulty]} overflow-hidden`}
      >
        {/* Photo from Wikimedia Commons, or inline SVG mountain illustration.
            Shown only when image_approved = true on the trail record. */}
        {trail.imageUrl && trail.imageApproved === true && !heroImgFailed ? (
          <Image
            src={trail.imageUrl}
            alt={`${trail.name} — ${trail.region}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            onError={() => setHeroImgFailed(true)}
          />
        ) : (
          <MountainIllustration
            difficulty={trail.difficulty}
            className="absolute inset-0 w-full h-full"
            ariaLabel={`Mountain landscape for ${trail.name}`}
          />
        )}

        {/* Dark gradient overlay so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Difficulty tint */}
        <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${GRADIENT_BY_DIFFICULTY[trail.difficulty]}`} />

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="max-w-5xl mx-auto">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white">
                {trail.region}, {trail.country}
              </span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DIFFICULTY_COLORS[trail.difficulty]}`}>
                {trail.difficulty}
              </span>
              {trail.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-xs px-2 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/80">
                  {tag}
                </span>
              ))}
            </div>

            {/* Trail name */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-2">
              {trail.name}
            </h1>

            {/* Why it's famous (hero fact) — hidden entirely when absent */}
            {trail.heroFact && (
              <div className="flex items-center gap-1.5 text-sm text-white/80 mb-3">
                <Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Why it&apos;s famous: {trail.heroFact}</span>
              </div>
            )}

            {/* Action row */}
            <div className="flex flex-wrap gap-2">
              <BookmarkHeroButton trail={trail} />
              <ShareButton trail={trail} />
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-sm font-medium transition-colors backdrop-blur-sm">
                <MapPin className="w-4 h-4" aria-hidden="true" /> Google Maps
              </a>
              <a href={osmAndUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-sm font-medium transition-colors backdrop-blur-sm">
                <Map className="w-4 h-4" aria-hidden="true" /> Open in OsmAnd
              </a>
            </div>
          </div>
        </div>

        {/* Photo attribution (only when a Wikimedia photo is used) */}
        {trail.imageUrl && trail.imageCredit && (
          <div className="absolute bottom-1 right-2 z-10">
            <a href={trail.imageSourceUrl ?? '#'} target="_blank" rel="noopener noreferrer"
              className="text-[10px] text-white/60 hover:text-white/90 backdrop-blur-sm transition-colors">
              Photo: {trail.imageCredit}{trail.imageLicense ? `, ${trail.imageLicense}` : ''}, via Wikimedia Commons
            </a>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Key stats strip */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="grid grid-cols-5 gap-2 text-center">
            {[
              { icon: <Ruler className="w-5 h-5" aria-hidden="true" />, label: 'Distance', value: `${trail.distanceKm} km` },
              { icon: <TrendingUp className="w-5 h-5" aria-hidden="true" />, label: 'Elevation gain', value: `${trail.elevationGainM.toLocaleString()} m` },
              { icon: <Mountain className="w-5 h-5" aria-hidden="true" />, label: 'Max altitude', value: `${trail.maxAltitudeM.toLocaleString()} m` },
              { icon: <Clock className="w-5 h-5" aria-hidden="true" />, label: 'Duration', value: `${trail.durationDays} days` },
              { icon: <Zap className="w-5 h-5" aria-hidden="true" />, label: 'Difficulty', value: trail.difficulty },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-gray-50 dark:bg-gray-700">
                <span className="text-forest-600 dark:text-forest-400">{icon}</span>
                <span className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">{value}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Main content */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        {/* Description */}
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
          {trail.description}
        </p>

        {/* ---- Map ---- */}
        <Section id="map" title="Route map" icon="🗺️">
          <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
            <TrailMap
              trails={mapTrails}
              selectedTrailSlug={trail.slug}
              showLayerSwitcher={true}
              height="400px"
            />
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            Route is{' '}
            {trail.dataSource.toLowerCase().includes('approx') ? 'approximate' : 'indicative'} —{' '}
            {trail.dataSource}
          </p>
        </Section>

        {/* ---- Elevation profile ---- */}
        {elevationData.length >= 2 && (
          <Section id="elevation" title="Elevation profile" icon="📈">
            <div className="rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex flex-wrap gap-4 mb-3 text-xs font-medium text-gray-600 dark:text-gray-400">
                <span>🏁 Start: {startAlt.toLocaleString()} m</span>
                <span>🏔️ Max: {maxAlt.toLocaleString()} m</span>
                <span>⬇️ Min: {minAlt.toLocaleString()} m</span>
                <span>🎯 End: {endAlt.toLocaleString()} m</span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart
                  data={elevationData}
                  margin={{ top: 10, right: 20, left: 10, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="distKm"
                    tickFormatter={(v: number) => `${v} km`}
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[minAlt - 100, maxAlt + 100]}
                    tickFormatter={(v: number) => `${v}m`}
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    axisLine={false}
                    tickLine={false}
                    width={55}
                  />
                  <Tooltip
                    formatter={(value) =>
                      value !== undefined && value !== null
                        ? [`${Number(value).toLocaleString()} m`, 'Altitude' as string]
                        : ['', 'Altitude' as string]
                    }
                    labelFormatter={(label) =>
                      label !== undefined && label !== null ? `${String(label)} km from start` : ''
                    }
                    contentStyle={{
                      fontSize: 12,
                      borderRadius: 8,
                      border: '1px solid #e5e7eb',
                      padding: '6px 10px',
                    }}
                  />
                  {/* Annotation lines for named waypoints */}
                  {elevationData
                    .filter((p) => p.name)
                    .map((p) => (
                      <ReferenceLine
                        key={p.distKm}
                        x={p.distKm}
                        stroke="#9ca3af"
                        strokeDasharray="4 2"
                        label={{
                          value: p.name,
                          position: 'insideTopRight',
                          fontSize: 10,
                          fill: '#6b7280',
                        }}
                      />
                    ))}
                  <Area
                    type="monotone"
                    dataKey="altM"
                    stroke="#16a34a"
                    strokeWidth={2}
                    fill="url(#elevGrad)"
                    dot={false}
                    activeDot={{ r: 4, fill: '#16a34a', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Section>
        )}

        {/* ---- Weather ---- */}
        <Section id="weather" title="Weather forecast" icon="🌤️">
          <WeatherWidget lat={lat} lng={lng} trailName={trail.name} />
        </Section>

        {/* ---- Itinerary ---- */}
        {trail.itinerary.length > 0 && (
          <Section id="itinerary" title="Day-by-day itinerary" icon={<CalendarDays className="w-5 h-5" />}>
            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800 text-left">
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-200 w-14">
                      Day
                    </th>
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-200">
                      Route
                    </th>
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-200 text-right whitespace-nowrap">
                      Dist
                    </th>
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-200 text-right whitespace-nowrap">
                      Alt
                    </th>
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-200">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {trail.itinerary.map((day) => (
                    <tr
                      key={day.day}
                      className="bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <td className="px-4 py-3 font-bold text-gray-500 dark:text-gray-500">
                        D{day.day}
                      </td>
                      <td className="px-4 py-3 text-gray-800 dark:text-gray-200 whitespace-nowrap">
                        {day.from} → {day.to}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-right whitespace-nowrap">
                        {day.distanceKm > 0 ? `${day.distanceKm} km` : '—'}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-right whitespace-nowrap">
                        {day.elevationM.toLocaleString()} m
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-sm">
                        {day.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        )}

        {/* ---- Trip planner ---- */}
        <Section id="trip-planner" title="Plan your trip" icon={<Wallet className="w-5 h-5" />}>
          <TripPlanner trail={trail} />
        </Section>

        {/* ---- Two-column: Best season + Permits ---- */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Best season */}
          <Section id="best-season" title="Best season" icon={<CalendarDays className="w-5 h-5" />}>
            <div className="grid grid-cols-6 gap-1.5">
              {ALL_MONTHS.map((month, i) => {
                const active = trail.bestMonths.includes(month);
                return (
                  <div
                    key={month}
                    title={month}
                    aria-label={`${month}: ${active ? 'recommended' : 'not recommended'}`}
                    className={`flex flex-col items-center gap-1 py-2 rounded-lg text-xs font-medium transition-colors ${
                      active
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border border-green-300 dark:border-green-700'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 border border-transparent'
                    }`}
                  >
                    {MONTHS_SHORT[i]}
                    {active && (
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-green-400" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Highlighted months are generally recommended.
            </p>
          </Section>

          {/* Permits & logistics */}
          <Section id="permits" title="Permits & logistics" icon={<FileText className="w-5 h-5" />}>
            <div className="space-y-3">
              <div className="rounded-lg bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 p-3">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-1">
                  Permit info
                </p>
                <p className="text-sm text-amber-800 dark:text-amber-200">{trail.permitInfo}</p>
              </div>
              <div className="rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 space-y-2">
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-0.5">
                    Nearest town
                  </p>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{trail.nearestTown}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-0.5">
                    How to reach
                  </p>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{trail.howToReach}</p>
                </div>
              </div>
              {/* Altitude sickness advice */}
              <div className="rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 p-3">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-1">
                  🩺 Altitude sickness (AMS)
                </p>
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Ascend gradually — no more than 300–500 m of sleeping-altitude gain per day
                  above 3000 m. Drink 3–4 L of water daily. Descend immediately if you develop
                  persistent headache, nausea, confusion, or difficulty breathing. Consult your
                  doctor about Diamox (acetazolamide) before the trek.
                </p>
              </div>
            </div>
          </Section>
        </div>

        {/* ---- Packing checklist ---- */}
        <Section id="packing" title="Packing checklist" icon="🎒">
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5">
            <PackingChecklist trailSlug={trail.slug} />
          </div>
        </Section>

        {/* ---- Safety notes ---- */}
        {trail.safetyNotes.length > 0 && (
          <Section id="safety" title="Safety notes" icon="⚠️">
            <div className="space-y-3">
              {trail.safetyNotes.map((note, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800"
                >
                  <span className="text-orange-500 flex-shrink-0 mt-0.5" aria-hidden="true">
                    ⚠️
                  </span>
                  <p className="text-sm text-orange-800 dark:text-orange-200">{note}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* ---- GPX download ---- */}
        <Section id="gpx" title="GPX download" icon="gpx">
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => downloadGPX(trail)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-lg font-medium transition-colors shadow-sm"
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              Download {trail.slug}.gpx
            </button>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              GPX 1.1 file with {trail.route.coordinates.length} track points and{' '}
              {trail.waypoints.length} waypoints. Import into Garmin, OsmAnd, or any GPS app.
            </p>
          </div>
        </Section>

        {/* ---- User features ---- */}
        {supabaseConfigured && (
          <Section id="user-features" title="Your trail" icon="👤">
            <UserTrailFeatures trail={trail} trailDbId={trailDbId} />
          </Section>
        )}

        {/* ---- Similar trails ---- */}
        {similarTrails.length > 0 && (
          <Section id="similar" title="Similar trails" icon="🏕️">
            <div className="grid md:grid-cols-3 gap-4">
              {similarTrails.map((t) => (
                <TrailCard key={t.slug} trail={t} variant="full" />
              ))}
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}
