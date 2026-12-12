export type Difficulty = 'Easy' | 'Moderate' | 'Hard' | 'Expert';

export type TrailTag =
  | 'snow'
  | 'lake'
  | 'pass'
  | 'peak'
  | 'waterfall'
  | 'cultural'
  | 'beginner-friendly'
  | 'glacier'
  | 'forest'
  | 'desert'
  | 'river'
  | 'temple';

export interface GeoJSONLineString {
  type: 'LineString';
  coordinates: [number, number][];
}

export interface TrailWaypoint {
  name: string;
  coords: [number, number];
  altitudeM: number;
}

export interface ItineraryDay {
  day: number;
  from: string;
  to: string;
  distanceKm: number;
  elevationM: number;
  notes: string;
}

export interface Trail {
  slug: string;
  name: string;
  country: 'India' | 'Nepal';
  region: string;
  startCoords: [number, number]; // [lng, lat]
  route: GeoJSONLineString;
  distanceKm: number;
  elevationGainM: number;
  maxAltitudeM: number;
  durationDays: number;
  difficulty: Difficulty;
  bestMonths: string[];
  permitInfo: string;
  nearestTown: string;
  howToReach: string;
  safetyNotes: string[];
  highlights: string[];
  tags: TrailTag[];
  description: string;
  dataSource: string;
  waypoints: TrailWaypoint[];
  itinerary: ItineraryDay[];
  // Optional Wikimedia photo fields — added by scripts/fetch-trail-images.ts
  imageUrl?: string;
  imageThumbUrl?: string;  // 1920px thumb on thumb.wikimedia.org (from image_thumb_url column)
  imageCredit?: string;    // e.g. "Foo Bar"
  imageLicense?: string;   // e.g. "CC BY-SA 4.0"
  imageSourceUrl?: string; // Wikimedia Commons page URL
  imageApproved?: boolean; // true only after manual review via approve-photos.sql
  heroFact?: string | null; // one-line "why it's famous" fact (hero_fact column, PHASE 4)
}
