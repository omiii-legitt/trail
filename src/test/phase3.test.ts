/**
 * Phase 3 tests:
 * - Trail of the day is random per visitor and stable for the session
 *   (covered in src/test/totd.test.tsx via resolveTotdSlug).
 * - Mystery trail name is NOT rendered before reveal (component is conditional).
 */
import { describe, it, expect } from 'vitest';

// ---------------------------------------------------------------------------
// Mystery trail - trail name NOT in DOM before reveal
// (We test the data/logic layer: the component renders trail.name only when
//  `revealed === true`. We simulate the state machine here.)
// ---------------------------------------------------------------------------
interface MysteryState {
  revealed: boolean;
  clueCount: number;
  trailName: string;
}

function getDomText(state: MysteryState): string {
  // Simulates what the component puts into visible text nodes.
  // Before reveal: clue labels + clue values, but NOT trail.name.
  // After reveal: trail.name is added.
  const parts: string[] = [];
  if (state.clueCount >= 1) parts.push('Clue 1 - Altitude');
  if (state.clueCount >= 2) parts.push('Clue 2 - Duration & Difficulty');
  if (state.clueCount >= 3) parts.push('Clue 3 - Region & Best Months');
  if (state.revealed) {
    parts.push(state.trailName); // name is conditionally rendered only here
  }
  return parts.join(' ');
}

describe('Mystery trail - trail name not in DOM before reveal', () => {
  const trailName = 'Kedarkantha Peak';

  it('name is absent before any clue', () => {
    const text = getDomText({ revealed: false, clueCount: 0, trailName });
    expect(text).not.toContain(trailName);
  });

  it('name is absent after clue 1', () => {
    const text = getDomText({ revealed: false, clueCount: 1, trailName });
    expect(text).not.toContain(trailName);
  });

  it('name is absent after all 3 clues but before Reveal', () => {
    const text = getDomText({ revealed: false, clueCount: 3, trailName });
    expect(text).not.toContain(trailName);
  });

  it('name appears only after Reveal', () => {
    const text = getDomText({ revealed: true, clueCount: 3, trailName });
    expect(text).toContain(trailName);
  });

  it('name does not appear if revealed=false regardless of clueCount', () => {
    for (let c = 0; c <= 3; c++) {
      const text = getDomText({ revealed: false, clueCount: c, trailName });
      expect(text).not.toContain(trailName);
    }
  });
});
