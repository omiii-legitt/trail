/**
 * Tests for the two hero bugs:
 *   Bug 1 — Trail of the Day overlap / close button / sessionStorage dismissal
 *   Bug 2 — Filter bar dropdowns render into document.body via portal
 */

import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import TrailOfTheDay from '@/components/hero/TrailOfTheDay';
import FilterBar from '@/components/hero/FilterBar';
import type { TrailOfTheDayPhoto } from '@/components/hero/TrailOfTheDay';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makePhoto(overrides: Partial<TrailOfTheDayPhoto> = {}): TrailOfTheDayPhoto {
  return {
    image_url: 'https://example.com/photo.jpg',
    imageApproved: true,
    name: 'Kedarkantha Peak',
    slug: 'kedarkantha',
    state: 'Uttarakhand',
    max_altitude: 3800,
    difficulty: 'Moderate',
    description: 'A beautiful winter trek in the Govind Pashu Vihar forest.',
    ...overrides,
  };
}

function clearTotdStorage() {
  try {
    sessionStorage.removeItem('totd-dismissed');
  } catch {
    // ignore
  }
}

// ---------------------------------------------------------------------------
// BUG 1: Trail of the Day
// ---------------------------------------------------------------------------

describe('TrailOfTheDay — close button', () => {
  beforeEach(() => {
    clearTotdStorage();
  });
  afterEach(() => {
    clearTotdStorage();
  });

  it('renders a close button with aria-label "Dismiss trail of the day"', async () => {
    render(<TrailOfTheDay photos={[makePhoto()]} />);
    // useEffect (sessionStorage check) must run first
    const btn = await screen.findByRole('button', { name: /dismiss trail of the day/i });
    expect(btn).toBeTruthy();
  });

  it('clicking the close button hides the card and writes "1" to sessionStorage', async () => {
    const user = userEvent.setup();
    render(<TrailOfTheDay photos={[makePhoto()]} />);

    // Wait for mount check
    const btn = await screen.findByRole('button', { name: /dismiss trail of the day/i });

    await act(async () => {
      await user.click(btn);
    });

    // sessionStorage should be set immediately on click
    expect(sessionStorage.getItem('totd-dismissed')).toBe('1');

    // Card should disappear within 500ms
    await waitFor(
      () => {
        expect(screen.queryByRole('button', { name: /dismiss trail of the day/i })).toBeNull();
      },
      { timeout: 500 },
    );
  });

  it('does not render when sessionStorage["totd-dismissed"] is "1" on mount', async () => {
    sessionStorage.setItem('totd-dismissed', '1');
    render(<TrailOfTheDay photos={[makePhoto()]} />);

    // After useEffect, card must be absent
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /dismiss trail of the day/i })).toBeNull();
    });
  });
});

// ---------------------------------------------------------------------------
// BUG 2: Filter bar dropdowns via portal
// ---------------------------------------------------------------------------

describe('FilterBar — portal dropdowns', () => {
  // Helper: get the first (desktop) difficulty trigger
  function getDiffTrigger() {
    const all = screen.getAllByRole('button', { name: /difficulty/i });
    // first one is the desktop trigger (id="fb-difficulty-trigger")
    return all[0];
  }

  it('clicking a filter segment renders a listbox inside document.body (not the hero container)', async () => {
    const user = userEvent.setup();
    const { container } = render(<FilterBar />);

    const trigger = getDiffTrigger();
    await act(async () => {
      await user.click(trigger);
    });

    // The listbox should NOT be inside the FilterBar container
    const listboxInContainer = container.querySelector('[role="listbox"]');
    expect(listboxInContainer).toBeNull();

    // The listbox should be in document.body
    const listboxInBody = document.body.querySelector('[role="listbox"]');
    expect(listboxInBody).not.toBeNull();
  });

  it('selecting an option updates the segment label', async () => {
    const user = userEvent.setup();
    render(<FilterBar />);

    // Open Difficulty
    const trigger = getDiffTrigger();
    await act(async () => {
      await user.click(trigger);
    });

    // Find "Easy" option in document.body
    await waitFor(() => {
      expect(document.body.querySelector('[role="option"][id*="Easy"]')).not.toBeNull();
    });

    const easyOption = document.body.querySelector('[role="option"][id*="Easy"]') as HTMLElement;
    await act(async () => {
      await user.click(easyOption);
    });

    // Trigger button now shows "Easy" in its label
    await waitFor(() => {
      const updated = screen.getAllByRole('button', { name: /difficulty.*easy/i });
      expect(updated.length).toBeGreaterThan(0);
    });
  });

  it('selecting a length option updates the Search count', async () => {
    const user = userEvent.setup();
    render(<FilterBar />);

    // Record initial count
    const searchBtn = () => screen.getAllByRole('button', { name: /search \d+ trails/i })[0];
    const initialText = searchBtn().textContent ?? '';
    const initialCount = parseInt((initialText.match(/\d+/) ?? ['0'])[0], 10);

    // Open Length
    const lengthTriggers = screen.getAllByRole('button', { name: /length/i });
    await act(async () => {
      await user.click(lengthTriggers[0]);
    });

    await waitFor(() => {
      expect(document.body.querySelector('[role="listbox"]')).not.toBeNull();
    });

    // Select "1 day" option (value "1")
    const oneDayOption = document.body.querySelector('[role="option"][id*="opt-1"]') as HTMLElement;
    expect(oneDayOption).not.toBeNull();
    await act(async () => {
      await user.click(oneDayOption);
    });

    // Count should be a valid number
    await waitFor(() => {
      const text = searchBtn().textContent ?? '';
      expect(text).toMatch(/search \d+ trails/i);
      const newCount = parseInt((text.match(/\d+/) ?? ['0'])[0], 10);
      expect(newCount).toBeLessThanOrEqual(initialCount);
    });
  });

  it('Esc closes the panel and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<FilterBar />);

    const trigger = getDiffTrigger();
    await act(async () => {
      await user.click(trigger);
    });

    // Panel is open
    await waitFor(() => {
      expect(document.body.querySelector('[role="listbox"]')).not.toBeNull();
    });

    // Press Escape
    await act(async () => {
      await user.keyboard('{Escape}');
    });

    // Panel should close
    await waitFor(() => {
      expect(document.body.querySelector('[role="listbox"]')).toBeNull();
    });

    // Focus should be back on the trigger
    expect(document.activeElement).toBe(trigger);
  });

  it('only one panel is open at a time — opening a second closes the first', async () => {
    const user = userEvent.setup();
    render(<FilterBar />);

    // Open Difficulty
    const diffTrigger = getDiffTrigger();
    await act(async () => {
      await user.click(diffTrigger);
    });

    await waitFor(() => {
      expect(document.body.querySelectorAll('[role="listbox"]').length).toBe(1);
    });

    // Open Month — should close Difficulty first
    const monthTriggers = screen.getAllByRole('button', { name: /month/i });
    await act(async () => {
      await user.click(monthTriggers[0]);
    });

    await waitFor(() => {
      expect(document.body.querySelectorAll('[role="listbox"]').length).toBe(1);
    });
  });
});
