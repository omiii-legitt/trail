/**
 * Per-trail logistics data for the trip planner.
 * Fields left undefined mean "check locally" — never invent specific details.
 * All data is approximate.
 */
export interface TrailLogistics {
  baseTown: string;
  /** Nearest railhead city and approximate road distance in km */
  nearestRailhead?: { city: string; roadKm: number };
  /** Nearest airport and approximate road distance in km */
  nearestAirport?: { city: string; roadKm: number };
  /** How to get from base town to the trailhead */
  trailheadTransfer?: string;
  /** Entry / permit fee in INR (0 if free, undefined if unknown) */
  permitFeeInr?: number;
  /** Whether a licensed guide is required */
  guideRequired?: boolean;
}

export const TRIP_LOGISTICS: Record<string, TrailLogistics> = {
  'kedarkantha': {
    baseTown: 'Sankri',
    nearestRailhead: { city: 'Dehradun', roadKm: 190 },
    nearestAirport:  { city: 'Dehradun (DED)', roadKm: 200 },
    trailheadTransfer: 'Shared jeep from Sankri to the base (5 km)',
    permitFeeInr: 150,
  },
  'hampta-pass': {
    baseTown: 'Manali',
    nearestRailhead: { city: 'Chandigarh', roadKm: 310 },
    nearestAirport:  { city: 'Kullu-Manali (KUU)', roadKm: 50 },
    trailheadTransfer: 'Taxi from Manali to Jobra (12 km)',
    permitFeeInr: 50,
  },
  'valley-of-flowers': {
    baseTown: 'Govindghat',
    nearestRailhead: { city: 'Haridwar', roadKm: 290 },
    nearestAirport:  { city: 'Dehradun (DED)', roadKm: 310 },
    trailheadTransfer: 'Walk or pony from Govindghat to Ghangaria (13 km)',
    permitFeeInr: 150,
  },
  'roopkund': {
    baseTown: 'Lohajung',
    nearestRailhead: { city: 'Haridwar', roadKm: 250 },
    nearestAirport:  { city: 'Dehradun (DED)', roadKm: 270 },
    trailheadTransfer: 'Walk from Lohajung',
    permitFeeInr: 200,
    guideRequired: true,
  },
  'triund': {
    baseTown: 'McLeod Ganj',
    nearestRailhead: { city: 'Pathankot', roadKm: 90 },
    nearestAirport:  { city: 'Kangra (DHM)', roadKm: 25 },
    trailheadTransfer: 'Walk from Dharamkot (2 km from McLeod Ganj)',
    permitFeeInr: 50,
  },
  'everest-base-camp': {
    baseTown: 'Lukla',
    nearestRailhead: undefined,
    nearestAirport:  { city: 'Kathmandu (KTM)', roadKm: 0 }, // fly KTM→LUA
    trailheadTransfer: 'Mountain flight Kathmandu to Lukla (~35 min)',
    permitFeeInr: undefined, // Nepal permit in USD — check locally
  },
  'annapurna-base-camp': {
    baseTown: 'Pokhara',
    nearestRailhead: undefined,
    nearestAirport:  { city: 'Pokhara (PKR)', roadKm: 5 },
    trailheadTransfer: 'Taxi from Pokhara to Nayapul (45 min)',
    permitFeeInr: undefined,
  },
  'poon-hill': {
    baseTown: 'Pokhara',
    nearestRailhead: undefined,
    nearestAirport:  { city: 'Pokhara (PKR)', roadKm: 5 },
    trailheadTransfer: 'Taxi from Pokhara to Nayapul',
    permitFeeInr: undefined,
  },
  'harishchandragad': {
    baseTown: 'Khireshwar',
    nearestRailhead: { city: 'Kasara', roadKm: 90 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 170 },
    trailheadTransfer: 'Walk from Khireshwar',
    permitFeeInr: 0,
  },
  'rajmachi': {
    baseTown: 'Lonavala',
    nearestRailhead: { city: 'Lonavala', roadKm: 5 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 65 },
    trailheadTransfer: 'Walk or jeep to Udhewadi (10 km)',
    permitFeeInr: 0,
  },
  'kudremukh': {
    baseTown: 'Kudremukh village',
    nearestRailhead: { city: 'Mangaluru', roadKm: 100 },
    nearestAirport:  { city: 'Mangaluru (IXE)', roadKm: 110 },
    trailheadTransfer: 'Walk from village',
    permitFeeInr: 200,
    guideRequired: true,
  },
  'meesapulimala': {
    baseTown: 'Munnar',
    nearestRailhead: { city: 'Ernakulam', roadKm: 130 },
    nearestAirport:  { city: 'Cochin (COK)', roadKm: 135 },
    trailheadTransfer: 'Drive from Munnar to Rajamala (13 km)',
    permitFeeInr: undefined,
    guideRequired: true,
  },
};
