/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * PHASE 5 / PHASE 6 - useTrailLog (Save trail / Mark completed / rating).
 *
 * - toggleSave upserts into saved_trails (and deletes on unsave).
 * - A failed upsert rolls the optimistic update back and sets saveError.
 * - Signed-out users are routed to the login page with a return path instead
 *   of hitting Supabase.
 * - toggleCompleted and setRating upsert into trail_logs keyed by
 *   (user_id, trail_slug).
 */
import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import { useTrailLog, type TrailRating } from '@/hooks/useTrailLog';

// ---------------------------------------------------------------------------
// Mocks (router + Supabase client)
// ---------------------------------------------------------------------------

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
  client: null as unknown as any,
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mocks.push,
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
    refresh: vi.fn(),
  }),
  useSearchParams: () => ({
    get: () => null,
    getAll: () => [],
    has: () => false,
    toString: () => '',
  }),
  usePathname: () => '/trails/kedarkantha',
  notFound: vi.fn(),
}));

vi.mock('@/lib/supabase/client', () => ({
  createClient: () => mocks.client,
}));

// ---------------------------------------------------------------------------
// Supabase mock client
// ---------------------------------------------------------------------------

interface LogRow {
  completed?: boolean;
  completed_on?: string | null;
  rating?: number | null;
}

interface MockOptions {
  user?: boolean;
  savedRow?: unknown;
  logRow?: LogRow | null;
  upsertErrors?: Record<string, unknown>;
}

interface RecordedCall {
  table: string;
  op: string;
  payload?: unknown;
  options?: unknown;
}

function makeClient(opts: MockOptions = {}) {
  const calls: RecordedCall[] = [];
  const client: any = {
    auth: {
      getUser: vi.fn(async () => ({
        data: { user: opts.user === false ? null : { id: 'user-1' } },
        error: null,
      })),
    },
    from: vi.fn((table: string) => {
      const chain: any = {
        select: () => {
          calls.push({ table, op: 'select' });
          return chain;
        },
        eq: () => {
          calls.push({ table, op: 'eq' });
          return chain;
        },
        maybeSingle: () => {
          calls.push({ table, op: 'maybeSingle' });
          if (table === 'saved_trails') {
            return Promise.resolve({ data: opts.savedRow ?? null, error: null });
          }
          return Promise.resolve({ data: opts.logRow ?? null, error: null });
        },
        upsert: (payload: unknown, options: unknown) => {
          calls.push({ table, op: 'upsert', payload, options });
          return Promise.resolve({ error: opts.upsertErrors?.[table] ?? null });
        },
        delete: () => {
          calls.push({ table, op: 'delete' });
          return chain;
        },
      };
      return chain;
    }),
  };
  return { client, calls };
}

function upsertsOn(calls: RecordedCall[], table: string): RecordedCall[] {
  return calls.filter((c) => c.table === table && c.op === 'upsert');
}

// ---------------------------------------------------------------------------
// Harness component (no JSX: this file is .ts)
// ---------------------------------------------------------------------------

function Harness({ slug }: { slug: string }) {
  const log = useTrailLog(slug);
  return React.createElement(
    'div',
    null,
    React.createElement('button', { onClick: () => void log.toggleSave() }, 'save'),
    React.createElement(
      'button',
      { onClick: () => void log.toggleCompleted('2024-05-01') },
      'completed',
    ),
    React.createElement(
      'button',
      { onClick: () => void log.toggleCompleted() },
      'completed-no-date',
    ),
    React.createElement(
      'button',
      { onClick: () => void log.setRating(4 as TrailRating) },
      'rate',
    ),
    React.createElement('span', { 'data-testid': 'saved' }, String(log.saved)),
    React.createElement('span', { 'data-testid': 'completed' }, String(log.completed)),
    React.createElement('span', { 'data-testid': 'completedOn' }, log.completedOn),
    React.createElement('span', { 'data-testid': 'rating' }, String(log.rating)),
    React.createElement('span', { 'data-testid': 'saveError' }, log.saveError ?? ''),
    React.createElement('span', { 'data-testid': 'loading' }, String(log.loading)),
  );
}

async function renderLoaded() {
  render(React.createElement(Harness, { slug: 'kedarkantha' }));
  await waitFor(() => {
    expect(screen.getByTestId('loading').textContent).toBe('false');
  });
}

// ---------------------------------------------------------------------------
// toggleSave
// ---------------------------------------------------------------------------

describe('useTrailLog - toggleSave', () => {
  beforeEach(() => {
    mocks.push.mockReset();
  });

  it('upserts the (user_id, trail_slug) pair into saved_trails', async () => {
    const { client, calls } = makeClient({ savedRow: null });
    mocks.client = client;
    await renderLoaded();

    fireEvent.click(screen.getByText('save'));

    await waitFor(() => {
      expect(screen.getByTestId('saved').textContent).toBe('true');
    });
    const upserts = upsertsOn(calls, 'saved_trails');
    expect(upserts).toHaveLength(1);
    expect(upserts[0].payload).toEqual({
      user_id: 'user-1',
      trail_slug: 'kedarkantha',
    });
    expect(upserts[0].options).toEqual({ onConflict: 'user_id,trail_slug' });
    // The save never touches trail_logs.
    expect(upsertsOn(calls, 'trail_logs')).toHaveLength(0);
  });

  it('deletes the saved_trails row when un-saving an already saved trail', async () => {
    const { client, calls } = makeClient({ savedRow: { id: 'row-1' } });
    mocks.client = client;
    await renderLoaded();
    expect(screen.getByTestId('saved').textContent).toBe('true');

    fireEvent.click(screen.getByText('save'));

    await waitFor(() => {
      expect(screen.getByTestId('saved').textContent).toBe('false');
    });
    expect(calls.some((c) => c.table === 'saved_trails' && c.op === 'delete')).toBe(true);
    expect(upsertsOn(calls, 'saved_trails')).toHaveLength(0);
  });

  it('rolls the optimistic update back and sets saveError when Supabase fails', async () => {
    const { client } = makeClient({
      savedRow: null,
      upsertErrors: {
        saved_trails: { message: 'row-level security policy violation', code: '42501' },
      },
    });
    mocks.client = client;
    await renderLoaded();

    fireEvent.click(screen.getByText('save'));

    // Optimistic true first, then rolled back to false with a visible error.
    await waitFor(() => {
      expect(screen.getByTestId('saved').textContent).toBe('false');
    });
    await waitFor(() => {
      expect(screen.getByTestId('saveError').textContent).toContain(
        'Could not save this trail.',
      );
    });
    expect(screen.getByTestId('saveError').textContent).toContain('42501');
    expect(screen.getByTestId('saveError').textContent).toContain(
      'row-level security policy violation',
    );
  });

  it('navigates to the login page with the trail as the return path when signed out', async () => {
    const { client, calls } = makeClient({ user: false });
    mocks.client = client;
    await renderLoaded();

    fireEvent.click(screen.getByText('save'));

    await waitFor(() => {
      expect(mocks.push).toHaveBeenCalledTimes(1);
    });
    expect(mocks.push).toHaveBeenCalledWith(
      '/auth/login?redirectTo=%2Ftrails%2Fkedarkantha',
    );
    // Signed out: Supabase is never queried.
    expect(client.from).not.toHaveBeenCalled();
    expect(calls).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// toggleCompleted
// ---------------------------------------------------------------------------

describe('useTrailLog - toggleCompleted', () => {
  it('upserts completed=true with the completion date into trail_logs', async () => {
    const { client, calls } = makeClient({ logRow: null });
    mocks.client = client;
    await renderLoaded();

    fireEvent.click(screen.getByText('completed'));

    await waitFor(() => {
      expect(screen.getByTestId('completed').textContent).toBe('true');
    });
    expect(screen.getByTestId('completedOn').textContent).toBe('2024-05-01');

    const upserts = upsertsOn(calls, 'trail_logs');
    expect(upserts).toHaveLength(1);
    expect(upserts[0].payload).toEqual({
      user_id: 'user-1',
      trail_slug: 'kedarkantha',
      completed: true,
      completed_on: '2024-05-01',
      updated_at: expect.any(String),
    });
    expect(upserts[0].options).toEqual({ onConflict: 'user_id,trail_slug' });
    // Completing a trail never touches saved_trails.
    expect(upsertsOn(calls, 'saved_trails')).toHaveLength(0);
  });

  it('unmarks completion with completed=false and a null date', async () => {
    const { client, calls } = makeClient({
      logRow: { completed: true, completed_on: '2024-03-05', rating: 3 },
    });
    mocks.client = client;
    await renderLoaded();
    expect(screen.getByTestId('completed').textContent).toBe('true');

    fireEvent.click(screen.getByText('completed-no-date'));

    await waitFor(() => {
      expect(screen.getByTestId('completed').textContent).toBe('false');
    });
    expect(screen.getByTestId('completedOn').textContent).toBe('');
    const upserts = upsertsOn(calls, 'trail_logs');
    expect(upserts).toHaveLength(1);
    expect(upserts[0].payload).toMatchObject({ completed: false, completed_on: null });
  });
});

// ---------------------------------------------------------------------------
// setRating
// ---------------------------------------------------------------------------

describe('useTrailLog - setRating', () => {
  it('upserts the star rating into trail_logs', async () => {
    const { client, calls } = makeClient({ logRow: null });
    mocks.client = client;
    await renderLoaded();

    fireEvent.click(screen.getByText('rate'));

    await waitFor(() => {
      expect(screen.getByTestId('rating').textContent).toBe('4');
    });
    const upserts = upsertsOn(calls, 'trail_logs');
    expect(upserts).toHaveLength(1);
    expect(upserts[0].payload).toEqual({
      user_id: 'user-1',
      trail_slug: 'kedarkantha',
      rating: 4,
      updated_at: expect.any(String),
    });
    expect(upserts[0].options).toEqual({ onConflict: 'user_id,trail_slug' });
  });

  it('rolls the rating back when the upsert fails', async () => {
    const { client } = makeClient({
      logRow: { completed: false, completed_on: null, rating: 2 },
      upsertErrors: { trail_logs: { message: 'boom', code: 'XX000' } },
    });
    mocks.client = client;
    await renderLoaded();
    expect(screen.getByTestId('rating').textContent).toBe('2');

    fireEvent.click(screen.getByText('rate'));

    await waitFor(() => {
      expect(screen.getByTestId('rating').textContent).toBe('2');
    });
  });
});
