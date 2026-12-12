'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { X, ChevronRight, Shuffle } from 'lucide-react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface MysteryTrailItem {
  image_url?: string;
  name: string;
  slug: string;
  state?: string;
  max_altitude?: number;
  difficulty?: string;
  days?: number;
  best_months?: number[];
  description?: string;
}

interface MysteryTrailProps {
  trails: MysteryTrailItem[];
  open: boolean;
  onClose: () => void;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const MONTH_NAMES = [
  '', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DIFFICULTY_COLOR: Record<string, string> = {
  Easy: '#22c55e',
  Moderate: '#eab308',
  Hard: '#f97316',
  Expert: '#ef4444',
};

// ---------------------------------------------------------------------------
// Pick a random trail (different from excluded index)
// ---------------------------------------------------------------------------

function pickRandom(total: number, exclude: number): number {
  if (total <= 1) return 0;
  let next: number;
  do {
    next = Math.floor(Math.random() * total);
  } while (next === exclude);
  return next;
}

// ---------------------------------------------------------------------------
// Two-sentence teaser from description
// ---------------------------------------------------------------------------

function twoSentences(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [];
  return sentences.slice(0, 2).join(' ').trim();
}

// ---------------------------------------------------------------------------
// Focus trap hook
// ---------------------------------------------------------------------------

function useFocusTrap(
  containerRef: React.RefObject<HTMLDivElement | null>,
  active: boolean,
) {
  useEffect(() => {
    if (!active || !containerRef.current) return;

    // Focus the first focusable element
    const focusable = containerRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const els = Array.from(
        containerRef.current!.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute('disabled'));
      if (els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [active, containerRef]);
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function MysteryTrail({ trails, open, onClose }: MysteryTrailProps) {
  const [trailIdx, setTrailIdx] = useState<number>(() =>
    trails.length > 0 ? Math.floor(Math.random() * trails.length) : 0,
  );
  const [clueCount, setClueCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(containerRef, open);

  // Esc to close
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  // Prevent scroll on body when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const trail = trails[trailIdx];

  const handleNextClue = useCallback(() => {
    setClueCount((c) => Math.min(c + 1, 3));
  }, []);

  const handleReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  const handleAnother = useCallback(() => {
    const next = pickRandom(trails.length, trailIdx);
    setTrailIdx(next);
    setClueCount(0);
    setRevealed(false);
    setImgFailed(false);
  }, [trails.length, trailIdx]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => { queueMicrotask(() => setMounted(true)); }, []);

  if (!open || !trail) return null;
  if (!mounted) return null;

  const bestMonthsText =
    trail.best_months && trail.best_months.length > 0
      ? trail.best_months
          .map((m) => MONTH_NAMES[m] ?? '')
          .filter(Boolean)
          .join(', ')
      : null;

  const teaser = trail.description ? twoSentences(trail.description) : '';

  return ReactDOM.createPortal(
    <>
      {/* Backdrop */}
      <div
        className="mystery-backdrop"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9998,
          background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        }}
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Dialog */}
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mystery trail"
        style={{
          position: 'fixed',
          zIndex: 9999,
          bottom: 0,
          left: 0,
          right: 0,
          maxHeight: '70vh',
        }}
        className="mystery-dialog"
      >
        <style>{`
          @media (min-width: 768px) {
            .mystery-dialog {
              bottom: auto !important;
              left: 50% !important;
              right: auto !important;
              top: 50% !important;
              transform: translate(-50%, -50%) !important;
              width: 480px !important;
              max-height: 85vh !important;
              border-radius: 1rem !important;
            }
          }
          @media (max-width: 767px) {
            .mystery-dialog {
              border-radius: 1rem 1rem 0 0 !important;
            }
          }
        `}</style>

        <div
          style={{
            background: '#0d1f14',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 'inherit',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: 'inherit',
          }}
        >
          {/* Drag handle (mobile) */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '0.75rem',
              paddingBottom: '0.25rem',
            }}
            aria-hidden="true"
          >
            <div
              style={{
                width: '2.5rem',
                height: '4px',
                borderRadius: '2px',
                background: 'rgba(255,255,255,0.2)',
              }}
            />
          </div>

          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.5rem 1.25rem 0.75rem',
            }}
          >
            <h2
              style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: '#E8D9B5',
                margin: 0,
                fontVariant: 'small-caps',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Mystery Trail
            </h2>
            <button
              onClick={onClose}
              aria-label="Close mystery trail dialog"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'rgba(255,255,255,0.7)',
                flexShrink: 0,
              }}
            >
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable body */}
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {/* Photo — blurred until revealed */}
            {trail.image_url && !imgFailed ? (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/9',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={trail.image_url}
                  alt={revealed ? trail.name : 'Mystery trail photo'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: revealed ? 'blur(0px)' : 'blur(24px)',
                    transform: revealed ? 'scale(1)' : 'scale(1.1)',
                    transition: 'filter 600ms ease, transform 600ms ease',
                  }}
                  onError={() => setImgFailed(true)}
                />
              </div>
            ) : (
              /* No photo: show blurred ridgeline SVG */
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/9',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: '#0b1f14',
                  filter: 'blur(2px)',
                }}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 1440 900"
                  preserveAspectRatio="xMidYMid slice"
                  style={{ width: '100%', height: '100%' }}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0b1f14" />
                      <stop offset="100%" stopColor="#122819" />
                    </linearGradient>
                  </defs>
                  <rect width="1440" height="900" fill="url(#mt-sky)" />
                  <path d="M0 520 L200 440 L360 400 L580 370 L790 340 L1010 310 L1230 320 L1440 300 L1440 900 L0 900 Z" fill="#143d22" opacity="0.9" />
                  <path d="M0 600 L160 550 L320 540 L550 500 L780 470 L1010 450 L1250 440 L1440 440 L1440 900 L0 900 Z" fill="#166534" opacity="0.9" />
                  <path d="M0 680 L200 650 L400 660 L600 630 L800 640 L1000 610 L1200 620 L1440 610 L1440 900 L0 900 Z" fill="#16a34a" opacity="0.7" />
                </svg>
              </div>
            )}

            {/* Clues & content */}
            <div style={{ padding: '1rem 1.25rem 1.5rem' }}>
              {/* Clues area */}
              <div
                aria-live="polite"
                aria-atomic="false"
                style={{ marginBottom: '1rem' }}
              >
                {clueCount >= 1 && (
                  <div style={{ marginBottom: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: '#E8D9B5',
                        display: 'block',
                        marginBottom: '0.15rem',
                      }}
                    >
                      Clue 1 — Altitude
                    </span>
                    <span style={{ fontSize: '0.9rem', color: '#fff' }}>
                      {trail.max_altitude != null
                        ? `${trail.max_altitude.toLocaleString('en-IN')} m`
                        : 'Unknown'}
                    </span>
                  </div>
                )}

                {clueCount >= 2 && (
                  <div style={{ marginBottom: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: '#E8D9B5',
                        display: 'block',
                        marginBottom: '0.15rem',
                      }}
                    >
                      Clue 2 — Duration & Difficulty
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.9rem', color: '#fff' }}>
                        {trail.days != null ? `${trail.days} day${trail.days !== 1 ? 's' : ''}` : 'Unknown'}
                      </span>
                      {trail.difficulty && (
                        <>
                          <span
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: DIFFICULTY_COLOR[trail.difficulty] ?? 'rgba(255,255,255,0.4)',
                              display: 'inline-block',
                              flexShrink: 0,
                            }}
                            aria-hidden="true"
                          />
                          <span style={{ fontSize: '0.9rem', color: '#fff' }}>{trail.difficulty}</span>
                        </>
                      )}
                    </span>
                  </div>
                )}

                {clueCount >= 3 && (
                  <div style={{ marginBottom: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: '#E8D9B5',
                        display: 'block',
                        marginBottom: '0.15rem',
                      }}
                    >
                      Clue 3 — Region & Best Months
                    </span>
                    <span style={{ fontSize: '0.9rem', color: '#fff' }}>
                      {[trail.state, bestMonthsText].filter(Boolean).join(' · ') || 'Unknown'}
                    </span>
                  </div>
                )}
              </div>

              {/* Revealed content — name is ONLY in the DOM after reveal */}
              {revealed && (
                <div style={{ marginBottom: '1rem' }}>
                  <h3
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      color: '#fff',
                      margin: '0 0 0.4rem 0',
                    }}
                  >
                    {trail.name}
                  </h3>
                  {teaser && (
                    <p
                      style={{
                        fontSize: '0.82rem',
                        color: 'rgba(255,255,255,0.7)',
                        lineHeight: 1.5,
                        margin: '0 0 0.75rem 0',
                      }}
                    >
                      {teaser}
                    </p>
                  )}
                  <a
                    href={`/trails/${trail.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: '#E8D9B5',
                      textDecoration: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '0.5rem',
                      background: 'rgba(232,217,181,0.1)',
                      border: '1px solid rgba(232,217,181,0.3)',
                      minHeight: '44px',
                    }}
                  >
                    View trail <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {!revealed && clueCount < 3 && (
                  <button
                    onClick={handleNextClue}
                    style={{
                      flex: 1,
                      minWidth: '120px',
                      minHeight: '44px',
                      padding: '0.6rem 1rem',
                      borderRadius: '0.5rem',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      color: 'rgba(255,255,255,0.85)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Next clue ({clueCount}/3)
                  </button>
                )}

                {!revealed && (
                  <button
                    onClick={handleReveal}
                    style={{
                      flex: 1,
                      minWidth: '120px',
                      minHeight: '44px',
                      padding: '0.6rem 1rem',
                      borderRadius: '0.5rem',
                      background: '#E8D9B5',
                      border: 'none',
                      color: '#0b1f14',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Reveal
                  </button>
                )}

                {revealed && (
                  <button
                    onClick={handleAnother}
                    style={{
                      flex: 1,
                      minWidth: '120px',
                      minHeight: '44px',
                      padding: '0.6rem 1rem',
                      borderRadius: '0.5rem',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      color: 'rgba(255,255,255,0.85)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Shuffle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    Another mystery
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body,
  );
}
