/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * PHASE 5 / PHASE 6 - Completion date input.
 *
 * - The date input is capped at today (max attribute) so future dates are
 *   rejected, and defaults to the recorded completion date (today when newly
 *   completed).
 * - An accepted date is stored through toggleCompleted, i.e. upserted into
 *   trail_logs as completed_on.
 */
import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import UserTrailFeatures from '@/components/trail/UserTrailPanel';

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
// Supabase mock client (load path only needs the two selects)
// ---------------------------------------------------------------------------

interface MockOptions {
  savedRow?: unknown;
  logRow?: { completed?: boolean; completed_on?: string | null; rating?: number | null } | null;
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
        data: { user: { id: 'user-1' } },
        error: null,
      })),
    },
    from: vi.fn((table: string) => {
      const chain: any = {
        select: () => chain,
        eq: () => chain,
        maybeSingle: () => {
          if (table === 'saved_trails') {
            return Promise.resolve({ data: opts.savedRow ?? null, error: null });
          }
          return Promise.resolve({ data: opts.logRow ?? null, error: null });
        },
        upsert: (payload: unknown, options: unknown) => {
          calls.push({ table, op: 'upsert', payload, options });
          return Promise.resolve({ error: null });
        },
        delete: () => chain,
      };
      return chain;
    }),
  };
  return { client, calls };
}

function trailLogsUpserts(calls: RecordedCall[]): RecordedCall[] {
  return calls.filter((c) => c.table === 'trail_logs' && c.op === 'upsert');
}

const TRAIL = { slug: 'kedarkantha', name: 'Kedarkantha Peak' };

async function renderPanel() {
  render(<UserTrailFeatures trail={TRAIL} />);
  await screen.findByRole('button', { name: 'Save this trail' });
}

function todayIso(): string {
  return new Date().toISOString().split('T')[0];
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('completion date input', () => {
  beforeEach(() => {
    mocks.push.mockReset();
  });

  it('renders a date input capped at today when the trail is completed', async () => {
    const { client } = makeClient({
      logRow: { completed: true, completed_on: '2024-03-05', rating: 3 },
    });
    mocks.client = client;
    await renderPanel();

    const input = screen.getByLabelText('Completion date') as HTMLInputElement;
    expect(input.type).toBe('date');
    expect(input.getAttribute('max')).toBe(todayIso());
    expect(input.value).toBe('2024-03-05');
  });

  it('renders no date input when the trail is not completed', async () => {
    const { client } = makeClient({ logRow: { completed: false, completed_on: null, rating: null } });
    mocks.client = client;
    await renderPanel();

    expect(screen.queryByLabelText('Completion date')).toBeNull();
  });

  it('records today as the completion date when the trail is newly marked completed', async () => {
    const { client, calls } = makeClient({ logRow: null });
    mocks.client = client;
    await renderPanel();

    fireEvent.click(screen.getByRole('button', { name: 'Mark as completed' }));

    const input = (await screen.findByLabelText('Completion date')) as HTMLInputElement;
    // Date defaults to today and cannot be a future date.
    expect(input.value).toBe(todayIso());
    expect(input.getAttribute('max')).toBe(todayIso());

    const upserts = trailLogsUpserts(calls);
    expect(upserts).toHaveLength(1);
    expect(upserts[0].payload).toMatchObject({
      user_id: 'user-1',
      trail_slug: 'kedarkantha',
      completed: true,
      completed_on: todayIso(),
    });
    expect(upserts[0].options).toEqual({ onConflict: 'user_id,trail_slug' });
  });

  it('stores an accepted date by upserting it as completed_on', async () => {
    const { client, calls } = makeClient({
      logRow: { completed: true, completed_on: '2024-03-05', rating: null },
    });
    mocks.client = client;
    await renderPanel();

    const input = screen.getByLabelText('Completion date') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '2024-02-01' } });

    // completedOn state updates: the input keeps the accepted date.
    await waitFor(() => {
      expect((screen.getByLabelText('Completion date') as HTMLInputElement).value).toBe(
        '2024-02-01',
      );
    });

    const upserts = trailLogsUpserts(calls);
    expect(upserts).toHaveLength(1);
    expect(upserts[0].payload).toMatchObject({
      user_id: 'user-1',
      trail_slug: 'kedarkantha',
      completed: true,
      completed_on: '2024-02-01',
    });
    expect(upserts[0].options).toEqual({ onConflict: 'user_id,trail_slug' });
  });
});
