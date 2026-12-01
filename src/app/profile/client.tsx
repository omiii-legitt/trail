'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/client';
import TrailCard from '@/components/trail/TrailCard';
import type { Trail } from '@/types/trail';
import type { Database } from '@/lib/supabase/types';

// Avoid `never` inference from Supabase's overloaded .from() signature
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function db(supabase: NonNullable<ReturnType<typeof createClient>>): any {
  return supabase;
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type CompletedHikeRow = Database['public']['Tables']['completed_hikes']['Row'] & {
  trail: { slug: string; name: string } | null;
};

type FavoriteRow = Database['public']['Tables']['favorites']['Row'] & {
  trail: Trail | null;
};

type ReviewRow = Database['public']['Tables']['reviews']['Row'] & {
  trail: { slug: string; name: string } | null;
};

// ---------------------------------------------------------------------------
// Star rating display
// ---------------------------------------------------------------------------

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange?: (n: number) => void;
}) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange?.(n)}
          className={`text-lg leading-none ${n <= value ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'} ${onChange ? 'hover:text-amber-400 cursor-pointer' : 'cursor-default'}`}
          aria-label={`${n} star${n !== 1 ? 's' : ''}`}
          disabled={!onChange}
        >
          ★
        </button>
      ))}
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
// Inline notes editor
// ---------------------------------------------------------------------------

function NotesEditor({
  hikeId,
  initial,
  onSave,
}: {
  hikeId: string;
  initial: string | null;
  onSave: (id: string, text: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(initial ?? '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave(hikeId, text);
    setSaving(false);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="mt-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
          placeholder="Add personal notes…"
          aria-label="Personal notes"
        />
        <div className="flex gap-2 mt-1">
          <button
            onClick={handleSave}
            disabled={saving}
            className="text-xs px-3 py-1.5 rounded-lg bg-green-700 hover:bg-green-800 text-white font-medium disabled:opacity-60 transition-colors"
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            onClick={() => setEditing(false)}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-2 flex items-start gap-2">
      <p className="flex-1 text-sm text-gray-600 dark:text-gray-300 italic">
        {text || 'No notes yet.'}
      </p>
      <button
        onClick={() => setEditing(true)}
        className="text-xs text-green-700 dark:text-green-400 hover:underline flex-shrink-0"
        aria-label="Edit notes"
      >
        Edit
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Inline review editor
// ---------------------------------------------------------------------------

function ReviewEditor({
  trailId,
  initial,
  onSave,
}: {
  trailId: string;
  initial: { stars: number; text: string } | null;
  onSave: (id: string, stars: number, text: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [stars, setStars] = useState(initial?.stars ?? 0);
  const [text, setText] = useState(initial?.text ?? '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (stars === 0) return;
    setSaving(true);
    await onSave(trailId, stars, text);
    setSaving(false);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="mt-2">
        <StarRating value={stars} onChange={setStars} />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          className="w-full mt-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
          placeholder="Share your thoughts…"
          aria-label="Review text"
        />
        <div className="flex gap-2 mt-1">
          <button
            onClick={handleSave}
            disabled={saving || stars === 0}
            className="text-xs px-3 py-1.5 rounded-lg bg-green-700 hover:bg-green-800 text-white font-medium disabled:opacity-60 transition-colors"
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            onClick={() => setEditing(false)}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  if (!initial) {
    return (
      <button
        onClick={() => setEditing(true)}
        className="mt-2 text-xs text-green-700 dark:text-green-400 hover:underline"
      >
        + Add review
      </button>
    );
  }

  return (
    <div className="mt-2 flex items-start gap-2">
      <div className="flex-1">
        <StarRating value={initial.stars} />
        {initial.text && (
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 italic">
            &ldquo;{initial.text}&rdquo;
          </p>
        )}
      </div>
      <button
        onClick={() => setEditing(true)}
        className="text-xs text-green-700 dark:text-green-400 hover:underline flex-shrink-0"
        aria-label="Edit review"
      >
        Edit
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tab definitions
// ---------------------------------------------------------------------------

type Tab = 'overview' | 'completed' | 'favorites' | 'reviews';

// ---------------------------------------------------------------------------
// Main profile client component
// ---------------------------------------------------------------------------

export default function ProfileClient() {
  const supabase = createClient();
  const configured = supabase !== null;

  const [user, setUser] = useState<User | null>(null);
  const [memberSince, setMemberSince] = useState('');

  const [completedHikes, setCompletedHikes] = useState<CompletedHikeRow[]>([]);
  const [favorites, setFavorites] = useState<FavoriteRow[]>([]);
  const [reviews, setReviews] = useState<ReviewRow[]>([]);

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  useEffect(() => {
    if (!configured || !supabase) {
      void Promise.resolve().then(() => setLoading(false));
      return;
    }

    async function load() {
      const client = db(supabase!);

      const { data: authData } = await supabase!.auth.getUser();
      const u = authData.user;
      setUser(u ?? null);
      if (u?.created_at) {
        setMemberSince(
          new Date(u.created_at).toLocaleDateString('en-IN', {
            month: 'long',
            year: 'numeric',
          }),
        );
      }

      if (!u) {
        setLoading(false);
        return;
      }

      const { data: hikes } = await client
        .from('completed_hikes')
        .select('*, trail:trails(slug, name)')
        .eq('user_id', u.id)
        .order('completed_on', { ascending: false });

      const { data: favs } = await client
        .from('favorites')
        .select('*, trail:trails(*)')
        .eq('user_id', u.id)
        .order('created_at', { ascending: false });

      const { data: revs } = await client
        .from('reviews')
        .select('*, trail:trails(slug, name)')
        .eq('user_id', u.id)
        .order('updated_at', { ascending: false });

      setCompletedHikes((hikes as CompletedHikeRow[]) ?? []);
      setFavorites((favs as FavoriteRow[]) ?? []);
      setReviews((revs as ReviewRow[]) ?? []);
      setLoading(false);
    }

    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured]);

  const saveNotes = useCallback(
    async (hikeId: string, text: string) => {
      if (!supabase) return;
      await db(supabase)
        .from('completed_hikes')
        .update({ notes: text })
        .eq('id', hikeId);
      setCompletedHikes((prev) =>
        prev.map((h) => (h.id === hikeId ? { ...h, notes: text } : h)),
      );
    },
    [supabase],
  );

  const saveReview = useCallback(
    async (reviewId: string, stars: number, text: string) => {
      if (!supabase) return;
      await db(supabase)
        .from('reviews')
        .update({ rating: stars, body: text })
        .eq('id', reviewId);
      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId ? { ...r, rating: stars, body: text } : r,
        ),
      );
    },
    [supabase],
  );

  const removeFavorite = useCallback(
    async (favId: string) => {
      if (!supabase) return;
      await db(supabase).from('favorites').delete().eq('id', favId);
      setFavorites((prev) => prev.filter((f) => f.id !== favId));
    },
    [supabase],
  );

  // Unconfigured guard — after all hooks
  if (!configured) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-xl p-6 text-sm">
          Profile not available — configure Supabase to enable accounts.
        </p>
      </div>
    );
  }

  // Computed stats
  const totalKm = completedHikes.reduce(
    (sum, h) => sum + ((h.trail as unknown as Trail)?.distanceKm ?? 0),
    0,
  );
  const totalElevation = completedHikes.reduce(
    (sum, h) => sum + ((h.trail as unknown as Trail)?.elevationGainM ?? 0),
    0,
  );

  // Avatar initials
  const displayName =
    user?.user_metadata?.full_name as string | undefined ??
    user?.email?.split('@')[0] ??
    'Hiker';
  const initials = displayName
    .split(' ')
    .map((w: string) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined;

  const TABS: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'completed', label: `Completed (${completedHikes.length})` },
    { key: 'favorites', label: `Favorites (${favorites.length})` },
    { key: 'reviews', label: `Reviews (${reviews.length})` },
  ];

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-full w-20 mb-4" />
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-48" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-64" />
          <div className="grid grid-cols-4 gap-4 mt-6">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-200 dark:bg-gray-700 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          You are not signed in.
        </p>
        <Link
          href="/auth/login"
          className="inline-block px-6 py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-lg font-medium text-sm transition-colors"
        >
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* ----------------------------------------------------------------- */}
      {/* Header                                                             */}
      {/* ----------------------------------------------------------------- */}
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
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
            Member since {memberSince}
          </p>
        </div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Stats                                                              */}
      {/* ----------------------------------------------------------------- */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <StatCard label="km hiked" value={totalKm.toFixed(1)} />
        <StatCard
          label="elevation gain"
          value={`${totalElevation.toLocaleString()} m`}
        />
        <StatCard label="trails completed" value={completedHikes.length} />
        <StatCard label="favorites" value={favorites.length} />
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Tabs                                                               */}
      {/* ----------------------------------------------------------------- */}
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

      {/* ----------------------------------------------------------------- */}
      {/* Overview tab                                                       */}
      {/* ----------------------------------------------------------------- */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Recent hikes
            </h2>
            {completedHikes.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No completed hikes yet.{' '}
                <Link href="/explore" className="text-green-700 dark:text-green-400 hover:underline">
                  Explore trails
                </Link>
              </p>
            ) : (
              <ul className="space-y-3">
                {completedHikes.slice(0, 3).map((h) => (
                  <li
                    key={h.id}
                    className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/trails/${h.trail?.slug ?? ''}`}
                        className="font-medium text-gray-900 dark:text-white hover:text-green-700 dark:hover:text-green-400 transition-colors"
                      >
                        {h.trail?.name ?? 'Unknown trail'}
                      </Link>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        {new Date(h.completed_on).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Recent favorites
            </h2>
            {favorites.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400">No favorites yet.</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {favorites.slice(0, 4).map(
                  (f) =>
                    f.trail && (
                      <TrailCard key={f.id} trail={f.trail} variant="compact" />
                    ),
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* Completed tab                                                      */}
      {/* ----------------------------------------------------------------- */}
      {activeTab === 'completed' && (
        <div>
          {completedHikes.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              You have not logged any completed hikes.
            </p>
          ) : (
            <ul className="space-y-4">
              {completedHikes.map((h) => {
                const matchingReview =
                  reviews.find((r) => r.trail?.slug === h.trail?.slug) ?? null;
                return (
                  <li
                    key={h.id}
                    className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/trails/${h.trail?.slug ?? ''}`}
                        className="font-semibold text-gray-900 dark:text-white hover:text-green-700 dark:hover:text-green-400 transition-colors"
                      >
                        {h.trail?.name ?? 'Unknown trail'}
                      </Link>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        {new Date(h.completed_on).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>

                    {/* Notes */}
                    <NotesEditor
                      hikeId={h.id}
                      initial={h.notes}
                      onSave={saveNotes}
                    />

                    {/* Review */}
                    {matchingReview && (
                      <ReviewEditor
                        trailId={matchingReview.id}
                        initial={{ stars: matchingReview.rating, text: matchingReview.body ?? '' }}
                        onSave={saveReview}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* Favorites tab                                                      */}
      {/* ----------------------------------------------------------------- */}
      {activeTab === 'favorites' && (
        <div>
          {favorites.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              You have not saved any favorites.{' '}
              <Link href="/explore" className="text-green-700 dark:text-green-400 hover:underline">
                Explore trails
              </Link>
            </p>
          ) : (
            <ul className="space-y-3">
              {favorites.map(
                (f) =>
                  f.trail && (
                    <li key={f.id} className="flex items-start gap-3">
                      <div className="flex-1">
                        <TrailCard trail={f.trail} variant="compact" />
                      </div>
                      <button
                        onClick={() => removeFavorite(f.id)}
                        aria-label={`Remove ${f.trail.name} from favorites`}
                        className="mt-1 flex-shrink-0 p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                        title="Remove favorite"
                      >
                        ✕
                      </button>
                    </li>
                  ),
              )}
            </ul>
          )}
        </div>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* Reviews tab                                                        */}
      {/* ----------------------------------------------------------------- */}
      {activeTab === 'reviews' && (
        <div>
          {reviews.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              You have not written any reviews yet.
            </p>
          ) : (
            <ul className="space-y-4">
              {reviews.map((r) => (
                <li
                  key={r.id}
                  className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Link
                      href={`/trails/${r.trail?.slug ?? ''}`}
                      className="font-semibold text-gray-900 dark:text-white hover:text-green-700 dark:hover:text-green-400 transition-colors"
                    >
                      {r.trail?.name ?? 'Unknown trail'}
                    </Link>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {new Date(r.updated_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <ReviewEditor
                    trailId={r.id}
                    initial={{ stars: r.rating, text: r.body ?? '' }}
                    onSave={saveReview}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
