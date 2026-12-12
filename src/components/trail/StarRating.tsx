'use client';

import React, { useRef, useState } from 'react';
import { Star } from 'lucide-react';
import type { TrailRating } from '@/hooks/useTrailLog';

const RATING_STARS: TrailRating[] = [1, 2, 3, 4, 5];

/**
 * Accessible star rating (radiogroup): keyboard arrows move focus, Enter or
 * click selects, clicking the currently selected star clears the rating.
 */
export default function StarRating({
  value,
  onChange,
}: {
  value: TrailRating | null;
  onChange: (n: TrailRating | null) => void;
}) {
  const [hover, setHover] = useState(0);
  const [pulse, setPulse] = useState(0);
  const starRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const activeIdx = starRefs.current.findIndex((el) => el === document.activeElement);
    const base = activeIdx >= 0 ? activeIdx : Math.max((value ?? 1) - 1, 0);
    const nextIdx = Math.min(RATING_STARS.length - 1, Math.max(0, base + dir));
    starRefs.current[nextIdx]?.focus();
  };

  const select = (star: TrailRating) => {
    setPulse(star);
    setTimeout(() => setPulse(0), 150);
    // Clicking the currently selected star clears the rating.
    onChange(value === star ? null : star);
  };

  return (
    <div
      role="radiogroup"
      aria-label="Rate this trail"
      onKeyDown={handleKeyDown}
      className="flex gap-1"
    >
      {RATING_STARS.map((star) => {
        const filled = (hover || value || 0) >= star;
        return (
          <button
            key={star}
            ref={(el) => {
              starRefs.current[star - 1] = el;
            }}
            type="button"
            role="radio"
            aria-checked={value !== null && value >= star}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            tabIndex={value === star || (!value && star === 1) ? 0 : -1}
            onClick={() => select(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            className={`w-11 h-11 grid place-items-center rounded-full focus:outline-none focus:ring-2 focus:ring-green-600 motion-safe:transition-transform motion-safe:duration-[120ms] ${
              pulse === star ? 'motion-safe:scale-110' : 'motion-safe:hover:scale-110'
            }`}
          >
            <Star
              className={`w-7 h-7 ${
                filled ? 'text-amber-500' : 'text-gray-300 dark:text-gray-600'
              }`}
              fill={filled ? '#F59E0B' : 'none'}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
