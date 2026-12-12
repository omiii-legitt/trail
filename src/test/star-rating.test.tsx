/**
 * PHASE 5 / PHASE 6 - Star rating accessibility.
 *
 * The rating is a real radiogroup: arrow keys move focus between stars,
 * Enter (or click) selects the focused star, aria-checked reflects the
 * selected value, and clicking the already selected star clears the rating.
 */
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import StarRating from '@/components/trail/StarRating';

function star(n: number): HTMLElement {
  return screen.getByRole('radio', { name: `${n} star${n > 1 ? 's' : ''}` });
}

describe('StarRating', () => {
  it('exposes role=radiogroup on the container with 5 role=radio stars', () => {
    render(<StarRating value={3} onChange={vi.fn()} />);
    const group = screen.getByRole('radiogroup');
    expect(group).toHaveAttribute('aria-label', 'Rate this trail');
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(5);
    // Each radio is one of the five stars.
    for (let n = 1; n <= 5; n++) {
      expect(star(n)).toBeInTheDocument();
    }
  });

  it('marks aria-checked only on the stars up to the selected value', () => {
    render(<StarRating value={3} onChange={vi.fn()} />);
    for (let n = 1; n <= 5; n++) {
      expect(star(n).getAttribute('aria-checked')).toBe(n <= 3 ? 'true' : 'false');
    }
  });

  it('marks no star checked when the rating is null', () => {
    render(<StarRating value={null} onChange={vi.fn()} />);
    for (let n = 1; n <= 5; n++) {
      expect(star(n).getAttribute('aria-checked')).toBe('false');
    }
  });

  it('ArrowRight moves focus to the next star, ArrowLeft to the previous', () => {
    render(<StarRating value={3} onChange={vi.fn()} />);
    const group = screen.getByRole('radiogroup');

    star(3).focus();
    expect(document.activeElement).toBe(star(3));

    fireEvent.keyDown(group, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(star(4));

    fireEvent.keyDown(group, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(star(5));

    // Clamped at the last star.
    fireEvent.keyDown(group, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(star(5));

    fireEvent.keyDown(group, { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(star(4));
  });

  it('starts keyboard navigation from the first star when nothing is rated', () => {
    render(<StarRating value={null} onChange={vi.fn()} />);
    const group = screen.getByRole('radiogroup');

    star(1).focus();
    fireEvent.keyDown(group, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(star(2));
  });

  it('Enter selects the focused star', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<StarRating value={3} onChange={onChange} />);

    star(4).focus();
    await user.keyboard('{Enter}');

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('clicking a different star selects it', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<StarRating value={3} onChange={onChange} />);

    await user.click(star(5));

    expect(onChange).toHaveBeenCalledWith(5);
  });

  it('clicking the already selected star clears the rating', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<StarRating value={3} onChange={onChange} />);

    await user.click(star(3));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(null);
  });
});
