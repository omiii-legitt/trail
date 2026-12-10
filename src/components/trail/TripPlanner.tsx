'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Bus, Train, Plane, Wallet, Users, Calendar,
  ChevronDown, ChevronUp, ExternalLink, Printer, Share2,
  MapPin, Info, RefreshCw, Bookmark,
} from 'lucide-react';
import type { Trail } from '@/types/trail';
import { TRIP_LOGISTICS } from '@/data/tripLogistics';
import { LAST_REVIEWED } from '@/data/costAssumptions';
import {
  computeTrip, estimateRoadKm, haversineKm,
  type ComfortLevel, type LegEstimate, type TripBreakdown,
} from '@/lib/tripCost';
import { createClient } from '@/lib/supabase/client';

// ---------------------------------------------------------------------------
// City geocoding (Open-Meteo, keyless)
// ---------------------------------------------------------------------------
interface GeoResult { name: string; latitude: number; longitude: number; country: string; admin1?: string }

async function geocodeCity(q: string): Promise<GeoResult[]> {
  if (q.trim().length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`;
  try {
    const r = await fetch(url);
    if (!r.ok) return [];
    const d = await r.json() as { results?: GeoResult[] };
    return d.results ?? [];
  } catch { return []; }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function fmt(n: number) { return n.toLocaleString('en-IN'); }
function ModeIcon({ mode }: { mode: string }) {
  if (mode === 'flight') return <Plane className="w-4 h-4" />;
  if (mode === 'train') return <Train className="w-4 h-4" />;
  return <Bus className="w-4 h-4" />;
}

// ---------------------------------------------------------------------------
// City autocomplete input
// ---------------------------------------------------------------------------
function CityInput({ value, onChange }: { value: string; onChange: (c: GeoResult) => void }) {
  const [q, setQ] = useState(value);
  const [results, setResults] = useState<GeoResult[]>([]);
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQ(e.target.value);
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const r = await geocodeCity(e.target.value);
      setResults(r);
      setOpen(r.length > 0);
    }, 300);
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={q}
        onChange={handleChange}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        placeholder="e.g. Delhi, Mumbai, Bangalore"
        aria-label="Starting city"
        className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
      />
      {open && (
        <ul className="absolute z-20 left-0 right-0 mt-1 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg overflow-hidden text-sm">
          {results.map((r, i) => (
            <li key={i}>
              <button
                type="button"
                className="w-full text-left px-3 py-2 hover:bg-[var(--sidebar)] text-[var(--foreground)]"
                onMouseDown={() => { onChange(r); setQ(`${r.name}, ${r.admin1 ?? r.country}`); setOpen(false); }}
              >
                <span className="font-medium">{r.name}</span>
                <span className="text-[var(--muted)] ml-2 text-xs">{r.admin1 ? `${r.admin1}, ` : ''}{r.country}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Leg card
// ---------------------------------------------------------------------------
function LegCard({ leg }: { leg: LegEstimate }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--card)]">
      <span className="mt-0.5 text-forest-500"><ModeIcon mode={leg.mode} /></span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-[var(--foreground)] text-sm">{leg.label}</span>
          {leg.badge === 'cheapest' && (
            <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded-full">Cheapest</span>
          )}
          {leg.badge === 'fastest' && (
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded-full">Fastest</span>
          )}
        </div>
        <p className="text-xs text-[var(--muted)] mt-0.5">~{leg.travelTimeHours} hr</p>
        {leg.note && <p className="text-xs text-[var(--muted)] mt-0.5 italic">{leg.note}</p>}
      </div>
      <div className="text-right flex-shrink-0">
        <div className="font-semibold text-sm text-[var(--foreground)]">₹{fmt(leg.minPerPerson)}–{fmt(leg.maxPerPerson)}</div>
        <div className="text-xs text-[var(--muted)]">per person</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function TripPlanner({ trail }: { trail: Trail }) {
  const logistics = TRIP_LOGISTICS[trail.slug];

  const [city, setCity] = useState<GeoResult | null>(null);
  const [startDate, setStartDate] = useState('');
  const [travellers, setTravellers] = useState(2);
  const [comfort, setComfort] = useState<ComfortLevel>('Standard');
  const [result, setResult] = useState<TripBreakdown | null>(null);
  const [showAssumptions, setShowAssumptions] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null));
  }, [supabase]);

  const compute = useCallback(() => {
    if (!city) return;
    const [trailLng, trailLat] = trail.startCoords;

    const railLat = 0, railLng = 0; // We use logistics.nearestRailhead.roadKm directly
    const airLat  = 0, airLng  = 0;
    const originToRailheadKm = logistics?.nearestRailhead
      ? estimateRoadKm(city.latitude, city.longitude, trailLat, trailLng) // approx via trail
      : 0;
    const originToAirportKm = logistics?.nearestAirport
      ? haversineKm(city.latitude, city.longitude, trailLat, trailLng) * 1.2
      : 0;

    void railLat; void railLng; void airLat; void airLng;

    const breakdown = computeTrip({
      logistics,
      durationDays: trail.durationDays,
      travellers,
      comfort,
      originToRailheadKm,
      originToAirportKm,
    });
    setResult(breakdown);
  }, [city, trail, logistics, travellers, comfort]);

  const saveItinerary = async () => {
    if (!supabase || !userId || !result || !city) return;
    setSaving(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('saved_itineraries').insert({
      user_id: userId,
      trail_slug: trail.slug,
      origin_city: `${city.name}, ${city.country}`,
      start_date: startDate || null,
      travellers,
      comfort,
      plan: result,
    });
    setSaved(true);
    setSaving(false);
  };

  const handlePrint = () => window.print();
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ url }); } catch { /* user cancelled */ } }
    else { await navigator.clipboard.writeText(url); }
  };

  // Build itinerary days from trip start date
  const itineraryDays = useMemo(() => {
    if (!result || !startDate) return [];
    const base = new Date(startDate);
    const days: { date: string; label: string; cost: string }[] = [];
    days.push({ date: fmtDate(base, 0), label: 'Travel day — journey to base town', cost: `₹${fmt(result.legsThere[0]?.minPerPerson ?? 0)}–${fmt(result.legsThere[0]?.maxPerPerson ?? 0)}` });
    trail.itinerary.forEach((day, i) => {
      days.push({ date: fmtDate(base, i + 1), label: `Day ${day.day}: ${day.from} → ${day.to}`, cost: `₹${fmt(Math.round((result.trekCostPerPerson) / trail.durationDays))}` });
    });
    days.push({ date: fmtDate(base, trail.durationDays + 1), label: 'Return day — journey home', cost: `₹${fmt(result.legsBack[0]?.minPerPerson ?? 0)}–${fmt(result.legsBack[0]?.maxPerPerson ?? 0)}` });
    return days;
  }, [result, startDate, trail]);

  return (
    <div className="space-y-6">
      <p className="text-xs text-[var(--muted)] bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2 flex items-start gap-2">
        <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-amber-600" />
        Estimates only. Actual fares vary by date, demand and operator.
      </p>

      {/* Inputs */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Starting city</label>
          <CityInput value="" onChange={setCity} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Trip start date (optional)</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Travellers</label>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[var(--muted)]" />
            <input type="number" min={1} max={20} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))}
              className="w-20 px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Comfort level</label>
          <div className="flex gap-2">
            {(['Budget', 'Standard', 'Comfort'] as ComfortLevel[]).map((c) => (
              <button key={c} type="button" onClick={() => setComfort(c)}
                className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${comfort === c ? 'bg-forest-600 text-white border-forest-600' : 'border-[var(--border)] text-[var(--muted)] hover:border-forest-400'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button onClick={compute} disabled={!city}
        className="w-full py-2.5 bg-forest-600 hover:bg-forest-700 disabled:opacity-50 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2">
        <Wallet className="w-4 h-4" /> Estimate trip cost
      </button>

      {result && (
        <div className="space-y-5">
          {/* Total banner */}
          <div className="rounded-xl bg-forest-600 text-white p-4">
            <div className="text-xs font-semibold opacity-80 mb-1">Estimated total (per person)</div>
            <div className="text-2xl font-bold">₹{fmt(result.totalPerPersonMin)} – ₹{fmt(result.totalPerPersonMax)}</div>
            {travellers > 1 && (
              <div className="text-sm opacity-80 mt-1">Group of {travellers}: ₹{fmt(result.totalGroupMin)} – ₹{fmt(result.totalGroupMax)}</div>
            )}
          </div>

          {/* Legs */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-forest-500" /> Travel options to {logistics?.baseTown ?? trail.nearestTown}
            </h4>
            <div className="space-y-2">
              {result.legsThere.map((l, i) => <LegCard key={i} leg={l} />)}
              {result.legsThere.length === 0 && (
                <p className="text-sm text-[var(--muted)]">Check locally for transport options to {logistics?.baseTown ?? trail.nearestTown}.</p>
              )}
            </div>
          </div>

          {/* Breakdown */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--sidebar)] divide-y divide-[var(--border)] text-sm">
            {[
              { label: 'Local transfer (base → trailhead)', value: `₹${fmt(result.localTransferCostPerPerson)} approx` },
              { label: `Permits / entry fees`, value: result.permitFeePerPerson > 0 ? `₹${fmt(result.permitFeePerPerson)}` : logistics?.permitFeeInr === 0 ? 'Free' : 'Check locally' },
              { label: `On-trek (${trail.durationDays} days, ${comfort})`, value: `₹${fmt(result.trekCostPerPerson)} approx` },
              { label: 'Return journey', value: `₹${fmt(result.legsBack[0]?.minPerPerson ?? 0)}–₹${fmt(result.legsBack[0]?.maxPerPerson ?? 0)}` },
              { label: 'Contingency (10%)', value: `₹${fmt(result.contingencyPerPerson)}` },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between px-4 py-2.5">
                <span className="text-[var(--muted)]">{label}</span>
                <span className="font-medium text-[var(--foreground)]">{value}</span>
              </div>
            ))}
          </div>

          {/* Check live prices */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2">Check live prices</h4>
            <div className="flex flex-wrap gap-2">
              <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors">
                <Train className="w-3.5 h-3.5" /> IRCTC <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
              <a href={`https://www.redbus.in`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors">
                <Bus className="w-3.5 h-3.5" /> redBus <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
              <a href={`https://www.google.com/flights`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors">
                <Plane className="w-3.5 h-3.5" /> Google Flights <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Itinerary timeline */}
          {itineraryDays.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-forest-500" /> Full trip timeline
              </h4>
              <ol className="relative border-l border-[var(--border)] space-y-3 pl-4">
                {itineraryDays.map((d, i) => (
                  <li key={i} className="relative">
                    <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-forest-500 border-2 border-[var(--card)]" />
                    <div className="text-xs text-[var(--muted)]">{d.date}</div>
                    <div className="text-sm text-[var(--foreground)]">{d.label}</div>
                    <div className="text-xs text-forest-500 font-medium">{d.cost}</div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            <button onClick={handlePrint}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors print:hidden">
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors">
              <Share2 className="w-3.5 h-3.5" /> Share link
            </button>
            {userId ? (
              <button onClick={saveItinerary} disabled={saving || saved}
                className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-60 ${saved ? 'border-forest-500 text-forest-600' : 'border-[var(--border)] hover:border-forest-400 text-[var(--foreground)]'}`}>
                {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Bookmark className="w-3.5 h-3.5" />}
                {saved ? 'Saved!' : 'Save plan'}
              </button>
            ) : (
              <Link href="/login"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors">
                <Bookmark className="w-3.5 h-3.5" /> Sign in to save
              </Link>
            )}
          </div>

          {/* How we estimate */}
          <div>
            <button onClick={() => setShowAssumptions((o) => !o)}
              className="flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
              {showAssumptions ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              How we estimate
            </button>
            {showAssumptions && (
              <div className="mt-2 p-3 rounded-lg bg-[var(--sidebar)] text-xs text-[var(--muted)] space-y-1">
                <p>Last reviewed: {LAST_REVIEWED}</p>
                <p>Bus: ₹0.70–1.80/km · Train: ₹0.40–1.50/km · Flights: distance-band ranges.</p>
                <p>Road distance = straight-line × 1.3 (OSRM fallback).</p>
                <p>All amounts in INR. Contingency = 10% of subtotal.</p>
                <p className="text-amber-600 dark:text-amber-400">These are rough estimates. Always verify on IRCTC, redBus or your preferred booking site.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function fmtDate(base: Date, offsetDays: number): string {
  const d = new Date(base);
  d.setDate(d.getDate() + offsetDays);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}
