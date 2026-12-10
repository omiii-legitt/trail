/**
 * Trip cost estimation for the Trail Explorer trip planner.
 * Pure module — no side effects, fully unit-testable.
 */
import {
  BUS_RATES, TRAIN_RATES, FLIGHT_BANDS,
  AIRPORT_TRANSFER_PER_KM, TREK_DAILY,
  CONTINGENCY, LOCAL_TRANSFER_DEFAULT,
} from '@/data/costAssumptions';
import type { TrailLogistics } from '@/data/tripLogistics';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ComfortLevel = 'Budget' | 'Standard' | 'Comfort';

export interface LegEstimate {
  mode: string;
  label: string;
  minPerPerson: number;
  maxPerPerson: number;
  travelTimeHours: number;
  badge?: 'cheapest' | 'fastest';
  note?: string;
}

export interface TripBreakdown {
  legsThere: LegEstimate[];
  localTransferCostPerPerson: number;
  permitFeePerPerson: number;
  trekCostPerPerson: number;
  legsBack: LegEstimate[];
  contingencyPerPerson: number;
  totalPerPersonMin: number;
  totalPerPersonMax: number;
  totalGroupMin: number;
  totalGroupMax: number;
}

// ---------------------------------------------------------------------------
// Haversine distance (km)
// ---------------------------------------------------------------------------

export function haversineKm(
  lat1: number, lng1: number,
  lat2: number, lng2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Road distance = haversine × 1.3 fallback multiplier */
export function estimateRoadKm(
  lat1: number, lng1: number,
  lat2: number, lng2: number,
): number {
  return haversineKm(lat1, lng1, lat2, lng2) * 1.3;
}

// ---------------------------------------------------------------------------
// Flight fare lookup
// ---------------------------------------------------------------------------

export function flightFare(distKm: number): { min: number; max: number } {
  const band = FLIGHT_BANDS.find((b) => distKm <= b.maxKm) ?? FLIGHT_BANDS[FLIGHT_BANDS.length - 1];
  return { min: band.min, max: band.max };
}

// ---------------------------------------------------------------------------
// Leg A: origin city → base town
// ---------------------------------------------------------------------------

export function computeLegsToBase(
  roadKmToRailhead: number | undefined,
  roadKmToAirport: number | undefined,
  airportRoadKmToBase: number,
  originToRailheadKm: number,       // straight-line × 1.3 from OSRM or fallback
  originToAirportKm: number,
  railheadExists: boolean,
  airportExists: boolean,
  railheadCity?: string,
): LegEstimate[] {
  const legs: LegEstimate[] = [];

  // --- Bus ---
  const busRoadKm = roadKmToRailhead ?? (originToRailheadKm * 1.1);
  legs.push({
    mode: 'bus-ordinary',
    label: BUS_RATES.ordinary.label,
    minPerPerson: Math.round(busRoadKm * BUS_RATES.ordinary.perKm),
    maxPerPerson: Math.round(busRoadKm * BUS_RATES.volvo.perKm),
    travelTimeHours: Math.round(busRoadKm / 45),
  });

  // --- Train (only if railhead exists within reach) ---
  if (railheadExists && originToRailheadKm > 0) {
    const trainKm = originToRailheadKm;
    const noteBase = railheadCity ? `Train to ${railheadCity}, then road` : undefined;
    const roadExtra = roadKmToRailhead ?? 0;
    const roadCost = Math.round(roadExtra * BUS_RATES.ordinary.perKm);
    legs.push({
      mode: 'train',
      label: 'Train + road',
      minPerPerson: Math.round(trainKm * TRAIN_RATES.sleeper.perKm) + roadCost,
      maxPerPerson: Math.round(trainKm * TRAIN_RATES.ac2.perKm) + roadCost,
      travelTimeHours: Math.round(trainKm / 70 + (roadExtra / 45)),
      note: noteBase,
    });
  }

  // --- Flight (only if airport within ~6 hr road) ---
  if (airportExists && originToAirportKm > 0) {
    const fare = flightFare(originToAirportKm);
    const transferCost = Math.round(airportRoadKmToBase * AIRPORT_TRANSFER_PER_KM);
    legs.push({
      mode: 'flight',
      label: 'Flight + transfer',
      minPerPerson: fare.min + transferCost,
      maxPerPerson: fare.max + transferCost + 500, // taxi premium
      travelTimeHours: Math.round(originToAirportKm / 700 + 2 + airportRoadKmToBase / 45), // approx
    });
  }

  if (legs.length === 0) return legs;

  // Assign badges
  const minCostLeg = [...legs].sort((a, b) => a.minPerPerson - b.minPerPerson)[0];
  const fastestLeg = [...legs].sort((a, b) => a.travelTimeHours - b.travelTimeHours)[0];

  legs.forEach((l) => {
    if (l === minCostLeg) l.badge = 'cheapest';
    // only award fastest if it's different from cheapest
    else if (l === fastestLeg) l.badge = 'fastest';
  });

  return legs;
}

// ---------------------------------------------------------------------------
// Full trip cost breakdown
// ---------------------------------------------------------------------------

export interface ComputeTripInput {
  logistics: TrailLogistics | undefined;
  durationDays: number;
  travellers: number;
  comfort: ComfortLevel;
  /** Road distance from origin to railhead (km), from OSRM or haversine */
  originToRailheadKm: number;
  /** Road distance from origin to nearest airport (km) */
  originToAirportKm: number;
}

export function computeTrip(input: ComputeTripInput): TripBreakdown {
  const { logistics, durationDays, travellers, comfort } = input;

  const railheadExists = !!logistics?.nearestRailhead;
  const airportExists  = !!logistics?.nearestAirport;
  const railheadCity   = logistics?.nearestRailhead?.city;
  const roadToRailhead = logistics?.nearestRailhead?.roadKm;
  const airportRoad    = logistics?.nearestAirport?.roadKm ?? 0;

  const legsOne = computeLegsToBase(
    roadToRailhead,
    logistics?.nearestAirport?.roadKm,
    airportRoad,
    input.originToRailheadKm,
    input.originToAirportKm,
    railheadExists,
    airportExists,
    railheadCity,
  );
  const legsBack = legsOne.map((l) => ({ ...l })); // mirror

  const localTransfer = LOCAL_TRANSFER_DEFAULT;
  const permitFee     = logistics?.permitFeeInr ?? 0;

  const daily  = TREK_DAILY[comfort] ?? TREK_DAILY['Standard'];
  const trekCost = (daily.accommodation + daily.food) * durationDays;

  // Use cheapest leg for per-person base
  const cheapestLeg = legsOne.length > 0
    ? legsOne.reduce((a, b) => a.minPerPerson < b.minPerPerson ? a : b)
    : { minPerPerson: 0, maxPerPerson: 0 };

  const baseMin = cheapestLeg.minPerPerson;
  const baseMax = legsOne.length > 0
    ? legsOne.reduce((a, b) => a.maxPerPerson > b.maxPerPerson ? a : b).maxPerPerson
    : 0;

  const subtotalMin = baseMin * 2 + localTransfer * 2 + permitFee + trekCost;
  const subtotalMax = baseMax * 2 + localTransfer * 2 + permitFee + trekCost;

  const contingencyPerPerson = Math.round(subtotalMin * CONTINGENCY);

  const totalPerPersonMin = Math.round(subtotalMin + contingencyPerPerson);
  const totalPerPersonMax = Math.round(subtotalMax + Math.round(subtotalMax * CONTINGENCY));

  return {
    legsThere: legsOne,
    localTransferCostPerPerson: localTransfer,
    permitFeePerPerson: permitFee,
    trekCostPerPerson: trekCost,
    legsBack,
    contingencyPerPerson,
    totalPerPersonMin,
    totalPerPersonMax,
    totalGroupMin:  totalPerPersonMin * travellers,
    totalGroupMax:  totalPerPersonMax * travellers,
  };
}
