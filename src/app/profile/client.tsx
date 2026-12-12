'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/client';
import TrailCard from '@/components/trail/TrailCard';
import type { Trail } from '@/types/trail';

// Avoid `never` inference from Supabase's overloaded .from() signature
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function db(supabase: NonNullable<ReturnType<typeof createClient>>): any {
  return supabase;
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

// The trail page writes these two tables (see useTrailLog), keyed by slug.
interface SavedRow {
  trail_slug: string;
}

interface LogRow {
  trail_slug: string;
  completed: boolean;
  completed_on: string | null;
  rating: number | null;
}

type Tab = 'saved' | 'completed' | 'rated';

function Stars({ value }: { value: number }) {
  return (
    <span className="text-amber-400 text-sm" role="img" aria-label={`${value} out of 5 stars`}>
      {'★'.repeat(value)}
      <span className="text-gray-300 dark:text-gray-600">{'★'.repeat(5 - value)}</span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Stat card
// ---------------------------------------------------------------------------

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 text-center">
      <div className="text-2xl font-bold text-green-700 dark:text-green-400">{value}</div>
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main profile client component
// ---------------------------------------------------------------------------

export default function ProfileClient({ trails }: { trails: Trail[] }) {
  const supabase = useMemo(() => createClient(), []);
  const configured = supabase !== null;

  const [user, setUser] = useState<User | null>(null);
  const [saved, setSaved] = useState<SavedRow[]>([]);
  const [logs, setLogs] = useState<LogRow[]>([]);
  const [loading, setLoading] = useState(configured);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('saved');

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;

    async function load() {
      const { data: authData } = await supabase!.auth.getUser();
      if (cancelled) return;
      const u = authData.user;
      setUser(u ?? null);
      if (!u) {
        setLoading(false);
        return;
      }

      const client = db(supabase!);
      const [savedRes, logRes] = await Promise.all([
        client
          .from('saved_trails')
          .select('trail_slug')
          .eq('user_id', u.id)
          .order('created_at', { ascending: false }),
        client
          .from('trail_logs')
          .select('trail_slug, completed, completed_on, rating')
          .eq('user_id', u.id)
          .order('updated_at', { ascending: false }),
      ]);
      if (cancelled) return;

      const failed = savedRes.error ?? logRes.error;
      if (failed) {
        console.error('[profile] load failed', failed);
        setError(`Could not load your trails. (${failed.message})`);
      }
      setSaved((savedRes.data as SavedRow[]) ?? []);
      setLogs((logRes.data as LogRow[]) ?? []);
      setLoading(false);
    }

    load().catch((err: unknown) => {
      if (cancelled) return;
      console.error('[profile] load failed', err);
      setError('Could not load your trails.');
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [supabase]);

  const removeSaved = useCallback(
    async (slug: string) => {
      if (!supabase || !user) return;
      const { error: deleteError } = await db(supabase)
        .from('saved_trails')
        .delete()
        .eq('user_id', user.id)
        .eq('trail_slug', slug);
      if (deleteError) {
        setError(`Could not remove that trail. (${deleteError.message})`);
        return;
      }
      setSaved((prev) => prev.filter((r) => r.trail_slug !== slug));
    },
    [supabase, user],
  );

  const bySlug = useMemo(() => new Map(trails.map((t) => [t.slug, t])), [trails]);

  if (!configured) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-xl p-6 text-sm">
          Profile not available — configure Supabase to enable accounts.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 animate-pulse space-y-4" aria-busy="true">
        <div className="h-20 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-48" />
        <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-4">You are not signed in.</p>
        <Link
          href="/auth/login"
          className="inline-block px-6 py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-lg font-medium text-sm transition-colors"
        >
          Sign in
        </Link>
      </div>
    );
  }

  const savedTrails = saved.flatMap((r) => bySlug.get(r.trail_slug) ?? []);
  const withTrail = (rows: LogRow[]) =>
    rows.flatMap((r) => {
      const trail = bySlug.get(r.trail_slug);
      return trail ? [{ ...r, trail }] : [];
    });
  const completed = withTrail(logs.filter((r) => r.completed));
  const rated = withTrail(logs.filter((r) => r.rating !== null));

  const totalKm = completed.reduce((sum, r) => sum + r.trail.distanceKm, 0);
  const totalElevation = completed.reduce((sum, r) => sum + r.trail.elevationGainM, 0);

  const displayName =
    (user.user_metadata?.full_name as string | undefined) ??
    user.email?.split('@')[0] ??
    'Hiker';
  const initials = displayName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  const avatarUrl = user.user_metadata?.avatar_url as string | undefined;
  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
    : '';

  const TABS: { key: Tab; label: string }[] = [
    { key: 'saved', label: `Saved (${savedTrails.length})` },
    { key: 'completed', label: `Completed (${completed.length})` },
    { key: 'rated', label: `Rated (${rated.length})` },
  ];

  const empty = (message: string) => (
    <p className="text-sm text-gray-500 dark:text-gray-400">
      {message}{' '}
      <Link href="/explore" className="text-green-700 dark:text-green-400 hover:underline">
        Explore trails
      </Link>
    </p>
  );

  const logList = (rows: typeof completed) => (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li
          key={r.trail_slug}
          className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-wrap items-center justify-between gap-2"
        >
          <Link
            href={`/trails/${r.trail_slug}`}
            className="font-medium text-gray-900 dark:text-white hover:text-green-700 dark:hover:text-green-400 transition-colors"
          >
            {r.trail.name}
          </Link>
          <span className="flex items-center gap-3">
            {r.rating !== null && <Stars value={r.rating} />}
            {r.completed && r.completed_on && (
              <span className="text-xs text-gray-400 dark:text-gray-500">
                {new Date(r.completed_on).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="w-full min-w-0 max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-5 mb-8">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt={`${displayName} avatar`}
            className="w-20 h-20 rounded-full object-cover ring-2 ring-green-600"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-green-700 flex items-center justify-center text-white text-2xl font-bold ring-2 ring-green-600">
            {initials}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{displayName}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Member since {memberSince}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <StatCard label="km hiked" value={totalKm.toFixed(1)} />
        <StatCard label="elevation gain" value={`${totalElevation.toLocaleString()} m`} />
        <StatCard label="trails completed" value={completed.length} />
        <StatCard label="saved" value={savedTrails.length} />
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 px-3 py-2 text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}

      <div className="flex gap-1 border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === t.key
                ? 'border-green-600 text-green-700 dark:text-green-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
            aria-current={activeTab === t.key ? 'page' : undefined}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'saved' &&
        (savedTrails.length === 0 ? (
          empty('No saved trails yet.')
        ) : (
          <ul className="space-y-3">
            {savedTrails.map((trail) => (
              <li key={trail.slug} className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <TrailCard trail={trail} variant="compact" />
                </div>
                <button
                  onClick={() => void removeSaved(trail.slug)}
                  aria-label={`Remove ${trail.name} from saved trails`}
                  className="mt-1 flex-shrink-0 p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                  title="Remove"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        ))}

      {activeTab === 'completed' &&
        (completed.length === 0 ? empty('No completed hikes yet.') : logList(completed))}

      {activeTab === 'rated' &&
        (rated.length === 0 ? empty('No ratings yet.') : logList(rated))}
    </div>
  );
}
