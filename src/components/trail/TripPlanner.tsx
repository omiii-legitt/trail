'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Bus, Train, Plane, Wallet, Users, Calendar,
  ChevronDown, ChevronUp, ExternalLink, Printer, Share2,
  MapPin, Info, RefreshCw, Bookmark, Loader2, AlertCircle,
} from 'lucide-react';
import type { Trail } from '@/types/trail';
import { TRIP_LOGISTICS } from '@/data/tripLogistics';
import { LAST_REVIEWED } from '@/data/costAssumptions';
import {
  computeTrip, estimateRoadKm,
  type ComfortLevel, type LegEstimate, type TripBreakdown,
} from '@/lib/tripCost';
import { createClient } from '@/lib/supabase/client';

// ---------------------------------------------------------------------------
// City geocoding (Open-Meteo, keyless)
// ---------------------------------------------------------------------------
export interface GeoResult {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

export async function geocodeCity(q: string): Promise<GeoResult[]> {
  if (q.trim().length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`;
  const r = await fetch(url); // throws on network error — caller handles
  if (!r.ok) throw new Error(`Geocoding API returned ${r.status}`);
  const d = await r.json() as { results?: GeoResult[] };
  return d.results ?? [];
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
interface CityInputProps {
  onSelect: (c: GeoResult) => void;
  onTypedText: (text: string) => void;
  error?: string;
}

function CityInput({ onSelect, onTypedText, error }: CityInputProps) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const search = async (text: string) => {
    if (text.trim().length < 2) { setResults([]); setOpen(false); return; }
    setSearching(true);
    setSearchError('');
    try {
      const r = await geocodeCity(text);
      setResults(r);
      setOpen(true);
      if (r.length === 0) setSearchError('No matching city found — check the spelling.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setSearchError(`City lookup failed: ${msg}`);
      console.error('[TripPlanner] geocodeCity error:', err);
    } finally {
      setSearching(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQ(val);
    onTypedText(val);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => search(val), 350);
  };

  const pickResult = (r: GeoResult) => {
    setQ(`${r.name}${r.admin1 ? `, ${r.admin1}` : ''}, ${r.country}`);
    setOpen(false);
    setResults([]);
    setSearchError('');
    onSelect(r);
  };

  return (
    <div className="relative">
      <div className="relative">
        <input
          type="text"
          value={q}
          onChange={handleChange}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          placeholder="e.g. Delhi, Mumbai, Bangalore"
          aria-label="Starting city"
          aria-invalid={!!error}
          className={`w-full px-3 py-2 pr-8 text-sm rounded-lg border bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500 ${
            error ? 'border-red-400' : 'border-[var(--border)]'
          }`}
        />
        {searching && (
          <Loader2 className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] animate-spin" />
        )}
      </div>

      {/* Dropdown suggestions */}
      {open && results.length > 0 && (
        <ul className="absolute z-20 left-0 right-0 mt-1 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg overflow-hidden text-sm">
          {results.map((r, i) => (
            <li key={i}>
              <button
                type="button"
                className="w-full text-left px-3 py-2 hover:bg-[var(--sidebar)] text-[var(--foreground)]"
                onMouseDown={() => pickResult(r)}
              >
                <span className="font-medium">{r.name}</span>
                <span className="text-[var(--muted)] ml-2 text-xs">
                  {r.admin1 ? `${r.admin1}, ` : ''}{r.country}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Inline messages */}
      {searchError && (
        <p className="mt-1 text-xs text-red-600 dark:text-red-400">{searchError}</p>
      )}
      {error && !searchError && (
        <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>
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
            <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-1.5 py-0.5 rounded-full">
              Cheapest
            </span>
          )}
          {leg.badge === 'fastest' && (
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded-full">
              Fastest
            </span>
          )}
        </div>
        <p className="text-xs text-[var(--muted)] mt-0.5">~{leg.travelTimeHours} hr</p>
        {leg.note && <p className="text-xs text-[var(--muted)] mt-0.5 italic">{leg.note}</p>}
      </div>
      <div className="text-right flex-shrink-0">
        <div className="font-semibold text-sm text-[var(--foreground)]">
          ₹{fmt(leg.minPerPerson)}–{fmt(leg.maxPerPerson)}
        </div>
        <div className="text-xs text-[var(--muted)]">per person</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function TripPlanner({ trail }: { trail: Trail }) {
  const logistics = TRIP_LOGISTICS[trail.slug]; // may be undefined — handled below

  // Resolved city (from suggestion click OR on-click geocode fallback)
  const [resolvedCity, setResolvedCity] = useState<GeoResult | null>(null);
  // Raw text the user has typed (used as fallback if no suggestion selected)
  const [typedCityText, setTypedCityText] = useState('');
  // Confirmation message shown after on-click geocode
  const [cityConfirmMsg, setCityConfirmMsg] = useState('');

  const [startDate, setStartDate] = useState('');
  const [travellers, setTravellers] = useState(2);
  const [comfort, setComfort] = useState<ComfortLevel>('Standard');
  const [result, setResult] = useState<TripBreakdown | null>(null);
  const [showAssumptions, setShowAssumptions] = useState(false);

  const [computing, setComputing] = useState(false);
  const [computeError, setComputeError] = useState('');
  const [cityInputError, setCityInputError] = useState('');

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null));
  }, [supabase]);

  // ----- resolve the starting city (suggestion selected OR typed text fallback) -----
  const resolveCity = useCallback(async (): Promise<GeoResult | null> => {
    if (resolvedCity) return resolvedCity;
    if (!typedCityText.trim()) return null;
    // Auto-geocode the typed text and use the top result
    try {
      const results = await geocodeCity(typedCityText);
      if (results.length > 0) {
        const top = results[0];
        setResolvedCity(top);
        setCityConfirmMsg(
          `Using: ${top.name}${top.admin1 ? `, ${top.admin1}` : ''}, ${top.country}`
        );
        return top;
      }
      return null;
    } catch (err) {
      console.error('[TripPlanner] fallback geocode failed:', err);
      return null;
    }
  }, [resolvedCity, typedCityText]);

  // ----- main compute handler -----
  const compute = useCallback(async () => {
    setCityInputError('');
    setComputeError('');
    setCityConfirmMsg('');

    // Validate travellers
    const tNum = Math.max(1, Math.min(50, Math.round(travellers)));

    // Resolve city
    setComputing(true);
    let city: GeoResult | null = null;
    try {
      city = await resolveCity();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[TripPlanner] resolveCity error:', err);
      setComputeError(`City lookup failed: ${msg}. Check your connection and try again.`);
      setComputing(false);
      return;
    }

    if (!city) {
      setCityInputError('Please enter a starting city.');
      setComputing(false);
      return;
    }

    const [trailLng, trailLat] = trail.startCoords;

    try {
      const originToRailheadKm = estimateRoadKm(city.latitude, city.longitude, trailLat, trailLng);
      const originToAirportKm  = estimateRoadKm(city.latitude, city.longitude, trailLat, trailLng) * 1.05;

      const breakdown = computeTrip({
        logistics, // may be undefined — computeTrip handles gracefully
        durationDays: trail.durationDays,
        travellers: tNum,
        comfort,
        originToRailheadKm,
        originToAirportKm,
      });

      setResult(breakdown);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[TripPlanner] computeTrip error:', err);
      setComputeError(`Estimation failed: ${msg}`);
    } finally {
      setComputing(false);
    }
  }, [resolveCity, trail, logistics, travellers, comfort]);

  const handleRetry = () => {
    setComputeError('');
    setResult(null);
  };

  const saveItinerary = async () => {
    if (!supabase || !userId || !result) return;
    setSaving(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('saved_itineraries').insert({
      user_id: userId,
      trail_slug: trail.slug,
      origin_city: resolvedCity ? `${resolvedCity.name}, ${resolvedCity.country}` : typedCityText,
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
    if (navigator.share) { try { await navigator.share({ url }); } catch { /* cancelled */ } }
    else { await navigator.clipboard.writeText(url); }
  };

  // Build itinerary timeline
  const itineraryDays = useMemo(() => {
    if (!result || !startDate) return [];
    const base = new Date(startDate);
    const days: { date: string; label: string; cost: string }[] = [];
    days.push({
      date: fmtDate(base, 0),
      label: 'Travel day — journey to base town',
      cost: `₹${fmt(result.legsThere[0]?.minPerPerson ?? 0)}–${fmt(result.legsThere[0]?.maxPerPerson ?? 0)}`,
    });
    trail.itinerary.forEach((day, i) => {
      days.push({
        date: fmtDate(base, i + 1),
        label: `Day ${day.day}: ${day.from} → ${day.to}`,
        cost: `₹${fmt(Math.round(result.trekCostPerPerson / trail.durationDays))}`,
      });
    });
    days.push({
      date: fmtDate(base, trail.durationDays + 1),
      label: 'Return day — journey home',
      cost: `₹${fmt(result.legsBack[0]?.minPerPerson ?? 0)}–${fmt(result.legsBack[0]?.maxPerPerson ?? 0)}`,
    });
    return days;
  }, [result, startDate, trail]);

  const baseTown = logistics?.baseTown ?? trail.nearestTown ?? 'base town';
  const isApprox = !logistics;

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <p className="text-xs text-[var(--muted)] bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2 flex items-start gap-2">
        <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-amber-600" aria-hidden="true" />
        Estimates only. Actual fares vary by date, demand and operator.
        {isApprox && (
          <span className="ml-1 font-medium text-amber-700 dark:text-amber-400">
            Base town not on file — using trail coordinates as destination.
          </span>
        )}
      </p>

      {/* Inputs */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">
            Starting city <span className="text-red-500">*</span>
          </label>
          <CityInput
            onSelect={(c) => { setResolvedCity(c); setCityInputError(''); }}
            onTypedText={(t) => { setTypedCityText(t); setResolvedCity(null); setCityConfirmMsg(''); }}
            error={cityInputError}
          />
          {cityConfirmMsg && (
            <p className="mt-1 text-xs text-forest-600 dark:text-forest-400">
              ✓ {cityConfirmMsg} —{' '}
              <button
                type="button"
                className="underline hover:no-underline"
                onClick={() => { setResolvedCity(null); setCityConfirmMsg(''); }}
              >
                change
              </button>
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">
            Trip start date <span className="text-[var(--muted)] font-normal">(optional)</span>
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Travellers</label>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[var(--muted)]" aria-hidden="true" />
            <input
              type="number"
              min={1}
              max={50}
              value={travellers}
              onChange={(e) => setTravellers(Math.max(1, Math.min(50, Math.round(Number(e.target.value)))))}
              className="w-20 px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--muted)] mb-1">Comfort level</label>
          <div className="flex gap-2">
            {(['Budget', 'Standard', 'Comfort'] as ComfortLevel[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setComfort(c)}
                className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${
                  comfort === c
                    ? 'bg-forest-600 text-white border-forest-600'
                    : 'border-[var(--border)] text-[var(--muted)] hover:border-forest-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Compute button — disabled ONLY while a request is in flight */}
      <button
        onClick={compute}
        disabled={computing}
        className="w-full py-2.5 bg-forest-600 hover:bg-forest-700 disabled:opacity-60 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
      >
        {computing
          ? <><Loader2 className="w-4 h-4 animate-spin" /> Estimating…</>
          : <><Wallet className="w-4 h-4" /> Estimate trip cost</>
        }
      </button>

      {/* Compute-level error */}
      {computeError && (
        <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 p-3 flex items-start gap-2 text-sm text-red-700 dark:text-red-400">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            {computeError}
            <button
              onClick={handleRetry}
              className="ml-2 underline hover:no-underline"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-5">
          {/* Total banner */}
          <div className="rounded-xl bg-forest-600 text-white p-4">
            <div className="text-xs font-semibold opacity-80 mb-1">Estimated total (per person)</div>
            <div className="text-2xl font-bold">
              ₹{fmt(result.totalPerPersonMin)} – ₹{fmt(result.totalPerPersonMax)}
            </div>
            {travellers > 1 && (
              <div className="text-sm opacity-80 mt-1">
                Group of {travellers}: ₹{fmt(result.totalGroupMin)} – ₹{fmt(result.totalGroupMax)}
              </div>
            )}
            {isApprox && (
              <div className="text-xs opacity-70 mt-1 italic">
                Approximate — base town data not on file, used trail start coordinates.
              </div>
            )}
          </div>

          {/* Legs there */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-forest-500" aria-hidden="true" />
              Travel options to {baseTown}
            </h4>
            <div className="space-y-2">
              {result.legsThere.map((l, i) => <LegCard key={i} leg={l} />)}
              {result.legsThere.length === 0 && (
                <p className="text-sm text-[var(--muted)]">
                  No transport estimates available — check locally for options to {baseTown}.
                </p>
              )}
            </div>
          </div>

          {/* Cost breakdown */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--sidebar)] divide-y divide-[var(--border)] text-sm">
            {[
              {
                label: 'Local transfer (base → trailhead)',
                value: `₹${fmt(result.localTransferCostPerPerson)} approx`,
              },
              {
                label: 'Permits / entry fees',
                value: result.permitFeePerPerson > 0
                  ? `₹${fmt(result.permitFeePerPerson)}`
                  : logistics?.permitFeeInr === 0 ? 'Free' : 'Check locally',
              },
              {
                label: `On-trek (${trail.durationDays} days, ${comfort})`,
                value: `₹${fmt(result.trekCostPerPerson)} approx`,
              },
              {
                label: 'Return journey',
                value: `₹${fmt(result.legsBack[0]?.minPerPerson ?? 0)}–₹${fmt(result.legsBack[0]?.maxPerPerson ?? 0)}`,
              },
              {
                label: 'Contingency (10%)',
                value: `₹${fmt(result.contingencyPerPerson)}`,
              },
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
              {[
                { href: 'https://www.irctc.co.in', icon: <Train className="w-3.5 h-3.5" />, label: 'IRCTC' },
                { href: 'https://www.redbus.in', icon: <Bus className="w-3.5 h-3.5" />, label: 'redBus' },
                { href: 'https://www.google.com/flights', icon: <Plane className="w-3.5 h-3.5" />, label: 'Google Flights' },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors"
                >
                  {icon} {label} <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>

          {/* Timeline */}
          {itineraryDays.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-forest-500" aria-hidden="true" /> Full trip timeline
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

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors print:hidden"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" /> Share link
            </button>
            {userId ? (
              <button
                onClick={saveItinerary}
                disabled={saving || saved}
                className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-60 ${
                  saved
                    ? 'border-forest-500 text-forest-600'
                    : 'border-[var(--border)] hover:border-forest-400 text-[var(--foreground)]'
                }`}
              >
                {saving
                  ? <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  : <Bookmark className="w-3.5 h-3.5" />
                }
                {saved ? 'Saved!' : 'Save plan'}
              </button>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-forest-400 text-[var(--foreground)] transition-colors"
              >
                <Bookmark className="w-3.5 h-3.5" /> Sign in to save
              </Link>
            )}
          </div>

          {/* How we estimate */}
          <div>
            <button
              onClick={() => setShowAssumptions((o) => !o)}
              className="flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {showAssumptions
                ? <ChevronUp className="w-3.5 h-3.5" />
                : <ChevronDown className="w-3.5 h-3.5" />
              }
              How we estimate
            </button>
            {showAssumptions && (
              <div className="mt-2 p-3 rounded-lg bg-[var(--sidebar)] text-xs text-[var(--muted)] space-y-1">
                <p>Last reviewed: {LAST_REVIEWED}</p>
                <p>Bus: ₹0.70–1.80/km · Train: ₹0.40–1.50/km · Flights: distance-band ranges.</p>
                <p>Road distance = straight-line × 1.3 (OSRM fallback).</p>
                <p>All amounts in INR. Contingency = 10% of subtotal.</p>
                <p className="text-amber-600 dark:text-amber-400">
                  These are rough estimates. Always verify on IRCTC, redBus or your preferred booking site.
                </p>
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
