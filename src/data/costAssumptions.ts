/**
 * Cost assumptions for the trip planner.
 * Last reviewed: 2025-01-01
 * All figures are ESTIMATES in INR. Actual prices vary by date, operator and demand.
 */
export const LAST_REVIEWED = '2025-01-01';

/** Bus fares per km per person (INR) */
export const BUS_RATES = {
  ordinary:  { perKm: 0.70, label: 'Ordinary bus' },
  ac:        { perKm: 1.20, label: 'AC bus' },
  volvo:     { perKm: 1.80, label: 'Volvo / sleeper' },
};

/** Train fares per km per person (INR) */
export const TRAIN_RATES = {
  sleeper: { perKm: 0.40, label: 'Sleeper (SL)' },
  ac3:     { perKm: 0.95, label: '3A (3-tier AC)' },
  ac2:     { perKm: 1.50, label: '2A (2-tier AC)' },
};

/** Flight fare bands (INR total, one-way, per person) */
export const FLIGHT_BANDS: { maxKm: number; min: number; max: number }[] = [
  { maxKm: 500,  min: 1800,  max: 5000  },
  { maxKm: 1000, min: 2500,  max: 7000  },
  { maxKm: 1500, min: 3500,  max: 9000  },
  { maxKm: 2500, min: 4500,  max: 12000 },
  { maxKm: 9999, min: 6000,  max: 18000 },
];

/** Airport-to-base road transfer (INR per person, shared taxi) */
export const AIRPORT_TRANSFER_PER_KM = 1.5;

/** On-trek daily costs per person (INR) by comfort level */
export const TREK_DAILY: Record<string, { accommodation: number; food: number }> = {
  Budget:   { accommodation: 300,  food: 400  },
  Standard: { accommodation: 700,  food: 700  },
  Comfort:  { accommodation: 1500, food: 1200 },
};

/** Contingency factor applied to total (10%) */
export const CONTINGENCY = 0.10;

/** Local transfer (base town → trailhead) default per person (INR) */
export const LOCAL_TRANSFER_DEFAULT = 500;
