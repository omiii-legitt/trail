'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export type TrailRating = 1 | 2 | 3 | 4 | 5;

export interface UseTrailLogReturn {
  saved: boolean;
  completed: boolean;
  completedOn: string;
  rating: TrailRating | null;
  loading: boolean;
  timedOut: boolean;
  loadError: string | null;
  saveError: string | null;
  completedError: string | null;
  ratingError: string | null;
  toggleSave: () => Promise<void>;
  toggleCompleted: (date?: string) => Promise<void>;
  setRating: (n: TrailRating | null) => Promise<void>;
  retryLoad: () => void;
}

/** Tells other useTrailLog instances on the page that a bookmark changed. */
const SAVED_EVENT = 'trail-saved-change';

function announceSaved(slug: string, saved: boolean) {
  window.dispatchEvent(new CustomEvent(SAVED_EVENT, { detail: { slug, saved } }));
}

function todayIso(): string {
  return new Date().toISOString().split('T')[0];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function db(supabase: NonNullable<ReturnType<typeof createClient>>): any {
  return supabase;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function failure(error: any, fallback: string): string {
  console.error('[useTrailLog]', fallback, error);
  return `${fallback} (${error?.code ? `${error.code}: ` : ''}${error?.message ?? 'unknown error'})`;
}

interface SavedTrailRow {
  id: string;
}

interface TrailLogRow {
  completed: boolean;
  completed_on: string | null;
  rating: number | null;
}

/**
 * Slug-keyed user state for a trail page: saved bookmark (saved_trails),
 * completion flag/date and star rating (trail_logs).
 *
 * Signed-out users get redirected to the login page (with a return path)
 * instead of hitting Supabase with a null user_id.
 */
export function useTrailLog(trailSlug: string): UseTrailLogReturn {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  // undefined = auth not resolved yet, null = signed out, string = user id
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [saved, setSaved] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [completedOn, setCompletedOn] = useState('');
  const [rating, setRatingState] = useState<TrailRating | null>(null);

  const [loading, setLoading] = useState(true);
  const [timedOut, setTimedOut] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [completedError, setCompletedError] = useState<string | null>(null);
  const [ratingError, setRatingError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    // Safety net: if loading never settles within 8s, surface a Retry button.
    const timer = setTimeout(() => {
      if (!cancelled) setTimedOut(true);
    }, 8000);

    async function load() {
      if (!supabase) {
        // Supabase not configured: never spin, nothing to load.
        setTimeout(() => {
          if (!cancelled) setLoading(false);
        }, 0);
        return;
      }

      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (cancelled) return;
      if (authError) {
        console.error('[useTrailLog] auth error', authError);
      }
      const uid = authData.user?.id ?? null;
      setUserId(uid);
      if (!uid) {
        setLoading(false);
        clearTimeout(timer);
        return;
      }

      const client = db(supabase);
      const [savedRes, logRes] = await Promise.all([
        client
          .from('saved_trails')
          .select('id')
          .eq('user_id', uid)
          .eq('trail_slug', trailSlug)
          .maybeSingle(),
        client
          .from('trail_logs')
          .select('completed, completed_on, rating')
          .eq('user_id', uid)
          .eq('trail_slug', trailSlug)
          .maybeSingle(),
      ]);
      if (cancelled) return;

      let sawError = false;

      if (savedRes.error) {
        sawError = true;
        if (savedRes.error.code === '42P01') {
          console.error('[useTrailLog] saved_trails table missing', savedRes.error);
          setLoadError(
            'The saved_trails table is missing. Run supabase/migration-saved-trails.sql in Supabase.',
          );
        } else {
          setLoadError(failure(savedRes.error, 'Could not load your saved trails.'));
        }
      } else {
        setSaved(!!(savedRes.data as SavedTrailRow | null));
      }

      if (logRes.error) {
        sawError = true;
        if (logRes.error.code === '42P01') {
          console.error('[useTrailLog] trail_logs table missing', logRes.error);
          setLoadError(
            'The trail_logs table is missing. Run supabase/migration-trail-logs.sql in Supabase.',
          );
        } else {
          setLoadError(failure(logRes.error, 'Could not load your trail log.'));
        }
      } else {
        const row = logRes.data as TrailLogRow | null;
        setCompleted(!!(row?.completed ?? false));
        setCompletedOn(row?.completed_on ?? '');
        const stars = row?.rating ?? null;
        setRatingState(
          stars === 1 || stars === 2 || stars === 3 || stars === 4 || stars === 5
            ? (stars as TrailRating)
            : null,
        );
      }

      if (!sawError) setLoadError(null);
      setLoading(false);
      clearTimeout(timer);
    }

    load().catch((err: unknown) => {
      if (cancelled) return;
      console.error('[useTrailLog] load failed', err);
      setLoadError(err instanceof Error ? err.message : 'Could not load your trail data.');
      setLoading(false);
      clearTimeout(timer);
    });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [supabase, trailSlug, retryCount]);

  useEffect(() => {
    const onChange = (e: Event) => {
      const { detail } = e as CustomEvent<{ slug: string; saved: boolean }>;
      if (detail.slug === trailSlug) setSaved(detail.saved);
    };
    window.addEventListener(SAVED_EVENT, onChange);
    return () => window.removeEventListener(SAVED_EVENT, onChange);
  }, [trailSlug]);

  const goToLogin = useCallback(() => {
    router.push(`/auth/login?redirectTo=${encodeURIComponent(`/trails/${trailSlug}`)}`);
  }, [router, trailSlug]);

  const toggleSave = useCallback(async () => {
    if (userId === null) {
      goToLogin();
      return;
    }
    if (!supabase || !userId) return;

    setSaveError(null);
    const next = !saved;
    setSaved(next); // optimistic

    const client = db(supabase);
    if (next) {
      const { error } = await client
        .from('saved_trails')
        .upsert(
          { user_id: userId, trail_slug: trailSlug },
          { onConflict: 'user_id,trail_slug' },
        );
      if (error) {
        setSaved(!next); // rollback
        setSaveError(failure(error, 'Could not save this trail.'));
      } else {
        announceSaved(trailSlug, next);
      }
    } else {
      const { error } = await client
        .from('saved_trails')
        .delete()
        .eq('user_id', userId)
        .eq('trail_slug', trailSlug);
      if (error) {
        setSaved(!next); // rollback
        setSaveError(failure(error, 'Could not remove this trail from saved.'));
      } else {
        announceSaved(trailSlug, next);
      }
    }
  }, [userId, saved, supabase, trailSlug, goToLogin]);

  const toggleCompleted = useCallback(async (date?: string) => {
    if (userId === null) {
      goToLogin();
      return;
    }
    if (!supabase || !userId) return;

    setCompletedError(null);
    // A date passed while already completed updates the recorded date only.
    const next = date && completed ? true : !completed;
    const nextDate = next ? (date ?? (completedOn || todayIso())) : '';

    setCompleted(next); // optimistic
    setCompletedOn(nextDate);

    const client = db(supabase);
    const { error } = await client.from('trail_logs').upsert(
      {
        user_id: userId,
        trail_slug: trailSlug,
        completed: next,
        completed_on: next ? nextDate : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,trail_slug' },
    );
    if (error) {
      setCompleted(completed); // rollback
      setCompletedOn(completedOn);
      setCompletedError(failure(error, 'Could not update your completion.'));
    }
  }, [userId, completed, completedOn, supabase, trailSlug, goToLogin]);

  const setRating = useCallback(async (n: TrailRating | null) => {
    if (userId === null) {
      goToLogin();
      return;
    }
    if (!supabase || !userId) return;

    setRatingError(null);
    const prev = rating;
    setRatingState(n); // optimistic

    const client = db(supabase);
    const { error } = await client.from('trail_logs').upsert(
      {
        user_id: userId,
        trail_slug: trailSlug,
        rating: n,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,trail_slug' },
    );
    if (error) {
      setRatingState(prev); // rollback
      setRatingError(failure(error, 'Could not save your rating.'));
    }
  }, [userId, rating, supabase, trailSlug, goToLogin]);

  const retryLoad = useCallback(() => {
    setTimedOut(false);
    setLoadError(null);
    setLoading(true);
    setRetryCount((c) => c + 1);
  }, []);

  return {
    saved,
    completed,
    completedOn,
    rating,
    loading,
    timedOut,
    loadError,
    saveError,
    completedError,
    ratingError,
    toggleSave,
    toggleCompleted,
    setRating,
    retryLoad,
  };
}
