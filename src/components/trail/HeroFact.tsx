import React from 'react';
import { Sparkles } from 'lucide-react';

/**
 * "Why it's famous" hero fact line (hero_fact column, PHASE 4).
 * Renders nothing at all when the fact is missing, so the hero shows no
 * empty gap.
 */
export default function HeroFact({ fact }: { fact?: string | null }) {
  if (!fact) return null;

  return (
    <div className="flex items-center gap-1.5 text-sm text-white/80 mb-3">
      <Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />
      <span>Why it&apos;s famous: {fact}</span>
    </div>
  );
}
