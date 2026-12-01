'use client';

import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Database } from '@/lib/supabase/types';

export interface Review {
  stars: number;
  text: string;
}

export interface UseUserFeaturesReturn {
  // Favorites
  isFavorite: boolean;
  favoriteLoading: boolean;
  toggleFavorite: () => Promise<void>;

  // Completed
  isCompleted: boolean;
  completionDate: string | null;
  completedLoading: boolean;
  markCompleted: (date: string) => Promise<void>;
  unmarkCompleted: () => Promise<void>;

  // Notes
  notes: string;
  notesLoading: boolean;
  saveNotes: (text: string) => Promise<void>;

  // Review
  review: Review | null;
  reviewLoading: boolean;
  saveReview: (stars: number, text: string) => Promise<void>;
}

function noop(): Promise<void> {
  return Promise.resolve();
}

type TrailRow = Database['public']['Tables']['trails']['Row'];
type CompletedHikeRow = Database['public']['Tables']['completed_hikes']['Row'];
type ReviewRow = Database['public']['Tables']['reviews']['Row'];

// Cast to any to avoid `never` from Supabase's overloaded .from() signature
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function db(supabase: NonNullable<ReturnType<typeof createClient>>): any {
  return supabase;
}

export function useUserFeatures(trailSlug: string): UseUserFeaturesReturn {
  const supabase = createClient();
  const configured = supabase !== null;

  const [userId, setUserId] = useState<string | null>(null);
  const [trailId, setTrailId] = useState<string | null>(null);

  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  const [isCompleted, setIsCompleted] = useState(false);
  const [completionDate, setCompletionDate] = useState<string | null>(null);
  const [completedLoading, setCompletedLoading] = useState(false);

  const [notes, setNotes] = useState('');
  const [notesLoading, setNotesLoading] = useState(false);

  const [review, setReview] = useState<Review | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  // Get current user
  useEffect(() => {
    if (!configured || !supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id ?? null);
    });
  // supabase reference is stable when configured
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured]);

  // Resolve trail UUID from slug
  useEffect(() => {
    if (!configured || !supabase || !trailSlug) return;
    db(supabase)
      .from('trails')
      .select('id')
      .eq('slug', trailSlug)
      .single()
      .then(({ data }: { data: Pick<TrailRow, 'id'> | null }) => {
        setTrailId(data?.id ?? null);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured, trailSlug]);

  // Load all user data for this trail once userId + trailId are known
  useEffect(() => {
    if (!configured || !supabase || !userId || !trailId) return;

    async function load() {
      const client = db(supabase!);

      setFavoriteLoading(true);
      const { data: fav } = await client
        .from('favorites')
        .select('id')
        .eq('user_id', userId)
        .eq('trail_id', trailId)
        .maybeSingle();
      setIsFavorite(!!(fav as { id: string } | null));
      setFavoriteLoading(false);

      setCompletedLoading(true);
      const { data: hike } = await client
        .from('completed_hikes')
        .select('completed_on, notes')
        .eq('user_id', userId)
        .eq('trail_id', trailId)
        .maybeSingle();
      const hikeRow = hike as Pick<CompletedHikeRow, 'completed_on' | 'notes'> | null;
      setIsCompleted(!!hikeRow);
      setCompletionDate(hikeRow?.completed_on ?? null);
      setNotes(hikeRow?.notes ?? '');
      setCompletedLoading(false);

      setReviewLoading(true);
      const { data: rev } = await client
        .from('reviews')
        .select('rating, body')
        .eq('user_id', userId)
        .eq('trail_id', trailId)
        .maybeSingle();
      const revRow = rev as Pick<ReviewRow, 'rating' | 'body'> | null;
      setReview(revRow ? { stars: revRow.rating, text: revRow.body ?? '' } : null);
      setReviewLoading(false);
    }

    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured, userId, trailId]);

  const toggleFavorite = useCallback(async () => {
    if (!configured || !supabase || !userId || !trailId) return;
    setFavoriteLoading(true);
    if (isFavorite) {
      await db(supabase)
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('trail_id', trailId);
      setIsFavorite(false);
    } else {
      await db(supabase)
        .from('favorites')
        .insert({ user_id: userId, trail_id: trailId });
      setIsFavorite(true);
    }
    setFavoriteLoading(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured, userId, trailId, isFavorite]);

  const markCompleted = useCallback(
    async (date: string) => {
      if (!configured || !supabase || !userId || !trailId) return;
      setCompletedLoading(true);
      await db(supabase)
        .from('completed_hikes')
        .upsert(
          { user_id: userId, trail_id: trailId, completed_on: date, notes },
          { onConflict: 'user_id,trail_id' },
        );
      setIsCompleted(true);
      setCompletionDate(date);
      setCompletedLoading(false);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [configured, userId, trailId, notes],
  );

  const unmarkCompleted = useCallback(async () => {
    if (!configured || !supabase || !userId || !trailId) return;
    setCompletedLoading(true);
    await db(supabase)
      .from('completed_hikes')
      .delete()
      .eq('user_id', userId)
      .eq('trail_id', trailId);
    setIsCompleted(false);
    setCompletionDate(null);
    setNotes('');
    setCompletedLoading(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured, userId, trailId]);

  const saveNotes = useCallback(
    async (text: string) => {
      if (!configured || !supabase || !userId || !trailId) return;
      setNotesLoading(true);
      setNotes(text);
      await db(supabase)
        .from('completed_hikes')
        .update({ notes: text })
        .eq('user_id', userId)
        .eq('trail_id', trailId);
      setNotesLoading(false);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [configured, userId, trailId],
  );

  const saveReview = useCallback(
    async (stars: number, text: string) => {
      if (!configured || !supabase || !userId || !trailId) return;
      setReviewLoading(true);
      await db(supabase)
        .from('reviews')
        .upsert(
          { user_id: userId, trail_id: trailId, rating: stars, body: text },
          { onConflict: 'user_id,trail_id' },
        );
      setReview({ stars, text });
      setReviewLoading(false);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [configured, userId, trailId],
  );

  // If not configured, return stable no-ops (all state is default falsy)
  if (!configured) {
    return {
      isFavorite: false,
      favoriteLoading: false,
      toggleFavorite: noop,
      isCompleted: false,
      completionDate: null,
      completedLoading: false,
      markCompleted: noop,
      unmarkCompleted: noop,
      notes: '',
      notesLoading: false,
      saveNotes: noop,
      review: null,
      reviewLoading: false,
      saveReview: noop,
    };
  }

  return {
    isFavorite,
    favoriteLoading,
    toggleFavorite,
    isCompleted,
    completionDate,
    completedLoading,
    markCompleted,
    unmarkCompleted,
    notes,
    notesLoading,
    saveNotes,
    review,
    reviewLoading,
    saveReview,
  };
}
