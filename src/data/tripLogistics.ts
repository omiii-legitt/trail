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
  // Maharashtra trails
  'lohagad': {
    baseTown: 'Malavli',
    nearestRailhead: { city: 'Malavli', roadKm: 2 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 65 },
    trailheadTransfer: 'Walk from Malavli station to fort base (~5 km)',
    permitFeeInr: 0,
  },
  'visapur': {
    baseTown: 'Malavli',
    nearestRailhead: { city: 'Malavli', roadKm: 2 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 65 },
    trailheadTransfer: 'Walk from Bhaje village to Visapur base',
    permitFeeInr: 0,
  },
  'tikona': {
    baseTown: 'Kamshet',
    nearestRailhead: { city: 'Kamshet', roadKm: 10 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 60 },
    trailheadTransfer: 'Auto/taxi from Kamshet to Tikona Peth village',
    permitFeeInr: 0,
  },
  'tung-fort': {
    baseTown: 'Kamshet',
    nearestRailhead: { city: 'Kamshet', roadKm: 10 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 60 },
    trailheadTransfer: 'Shared auto/jeep from Kamshet to Tungwadi',
    permitFeeInr: 0,
  },
  'torna': {
    baseTown: 'Velhe',
    nearestRailhead: { city: 'Pune', roadKm: 55 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 55 },
    trailheadTransfer: 'Taxi from Pune to Velhe village (~55 km)',
    permitFeeInr: 0,
  },
  'rajgad': {
    baseTown: 'Gunjavane',
    nearestRailhead: { city: 'Pune', roadKm: 60 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 60 },
    trailheadTransfer: 'Taxi from Pune to Gunjavane (~60 km)',
    permitFeeInr: 0,
  },
  'raigad': {
    baseTown: 'Mahad',
    nearestRailhead: { city: 'Mangaon', roadKm: 35 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 165 },
    trailheadTransfer: 'Taxi from Mahad to Pachad village; ropeway available',
    permitFeeInr: 0,
  },
  'sinhagad': {
    baseTown: 'Pune',
    nearestRailhead: { city: 'Pune', roadKm: 25 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 30 },
    trailheadTransfer: 'Shared jeep from Swargate (Pune) to fort base',
    permitFeeInr: 0,
  },
  'pratapgad': {
    baseTown: 'Mahabaleshwar',
    nearestRailhead: { city: 'Wathar', roadKm: 60 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 120 },
    trailheadTransfer: 'Taxi from Mahabaleshwar to fort parking (~20 km)',
    permitFeeInr: 0,
  },
  'purandar': {
    baseTown: 'Saswad',
    nearestRailhead: { city: 'Pune', roadKm: 40 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 42 },
    trailheadTransfer: 'Taxi from Pune to Narayanpur base (~40 km)',
    permitFeeInr: 0,
  },
  'korigad': {
    baseTown: 'Lonavala',
    nearestRailhead: { city: 'Lonavala', roadKm: 20 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 65 },
    trailheadTransfer: 'Shared taxi from Lonavala to Peth Shahapur village',
    permitFeeInr: 0,
  },
  'kothaligad': {
    baseTown: 'Karjat',
    nearestRailhead: { city: 'Karjat', roadKm: 15 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 90 },
    trailheadTransfer: 'Shared jeep from Karjat to Peth village (~15 km)',
    permitFeeInr: 0,
  },
  'peb-vikatgad': {
    baseTown: 'Neral',
    nearestRailhead: { city: 'Neral', roadKm: 2 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 70 },
    trailheadTransfer: 'Walk from Neral station toward Matheran road',
    permitFeeInr: 0,
  },
  'alang-madan-kulang': {
    baseTown: 'Ambewadi',
    nearestRailhead: { city: 'Igatpuri', roadKm: 50 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 170 },
    trailheadTransfer: 'Shared jeep from Igatpuri to Ambewadi village (~50 km)',
    permitFeeInr: 0,
    guideRequired: true,
  },
  'andharban': {
    baseTown: 'Pimpri (Tamhini)',
    nearestRailhead: { city: 'Lonavala', roadKm: 25 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 70 },
    trailheadTransfer: 'Taxi from Lonavala or Pune to Pimpri village',
    permitFeeInr: 0,
  },
  'devkund-waterfall': {
    baseTown: 'Bhira',
    nearestRailhead: { city: 'Khopoli', roadKm: 40 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 110 },
    trailheadTransfer: 'Taxi from Khopoli to Bhira village (~40 km)',
    permitFeeInr: 50,
  },
  'bhimashankar': {
    baseTown: 'Khandas',
    nearestRailhead: { city: 'Karjat', roadKm: 55 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 110 },
    trailheadTransfer: 'Shared jeep from Karjat to Khandas village (~55 km)',
    permitFeeInr: 0,
  },
  'harihar-fort': {
    baseTown: 'Kotamwadi',
    nearestRailhead: { city: 'Nashik Road', roadKm: 55 },
    nearestAirport:  { city: 'Nashik (ISK)', roadKm: 60 },
    trailheadTransfer: 'Taxi from Nashik to Kotamwadi village (~55 km)',
    permitFeeInr: 0,
  },
  'ratangad': {
    baseTown: 'Ratanwadi',
    nearestRailhead: { city: 'Igatpuri', roadKm: 50 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 165 },
    trailheadTransfer: 'Taxi from Igatpuri to Ratanwadi via Bhandardara (~50 km)',
    permitFeeInr: 0,
  },
  'salher-salota': {
    baseTown: 'Waghembe',
    nearestRailhead: { city: 'Nashik Road', roadKm: 130 },
    nearestAirport:  { city: 'Nashik (ISK)', roadKm: 135 },
    trailheadTransfer: 'Taxi from Nashik to Waghembe via Baglan (~130 km)',
    permitFeeInr: 0,
  },
  'naneghat-pass': {
    baseTown: 'Murbad',
    nearestRailhead: { city: 'Kasara', roadKm: 40 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 95 },
    trailheadTransfer: 'Taxi from Murbad to Vaishakhire village (~30 km)',
    permitFeeInr: 0,
  },
  'kalavantin-durg': {
    baseTown: 'Panvel',
    nearestRailhead: { city: 'Panvel', roadKm: 15 },
    nearestAirport:  { city: 'Mumbai (BOM)', roadKm: 45 },
    trailheadTransfer: 'Taxi from Panvel to Thakurwadi village (~15 km)',
    permitFeeInr: 50,
    guideRequired: true,
  },
  'vasota': {
    baseTown: 'Bamnoli',
    nearestRailhead: { city: 'Karad', roadKm: 60 },
    nearestAirport:  { city: 'Pune (PNQ)', roadKm: 150 },
    trailheadTransfer: 'Boat from Bamnoli across Shivsagar reservoir to Met Indavali',
    permitFeeInr: 50,
  },
  // Other Indian state trails
  'living-root-bridges': {
    baseTown: 'Cherrapunji',
    nearestRailhead: { city: 'Guwahati', roadKm: 160 },
    nearestAirport:  { city: 'Shillong (SHL)', roadKm: 55 },
    trailheadTransfer: 'Taxi from Cherrapunji to Tyrna village (~12 km)',
    permitFeeInr: 50,
  },
  'dzukou-valley': {
    baseTown: 'Kohima',
    nearestRailhead: { city: 'Dimapur', roadKm: 75 },
    nearestAirport:  { city: 'Dimapur (DMU)', roadKm: 75 },
    trailheadTransfer: 'Taxi from Kohima to Zakhama trailhead (~10 km)',
    permitFeeInr: 0,
  },
  'mullayanagiri': {
    baseTown: 'Chikmagalur',
    nearestRailhead: { city: 'Kadur', roadKm: 50 },
    nearestAirport:  { city: 'Mangaluru (IXE)', roadKm: 155 },
    trailheadTransfer: 'Taxi from Chikmagalur to Sarpadaari trailhead (~20 km)',
    permitFeeInr: 0,
  },
  'kumara-parvatha': {
    baseTown: 'Kukke Subramanya',
    nearestRailhead: { city: 'Mangaluru', roadKm: 110 },
    nearestAirport:  { city: 'Mangaluru (IXE)', roadKm: 115 },
    trailheadTransfer: 'Walk from temple town',
    permitFeeInr: 50,
  },
  'agasthyakoodam': {
    baseTown: 'Bonakkad',
    nearestRailhead: { city: 'Thiruvananthapuram', roadKm: 32 },
    nearestAirport:  { city: 'Thiruvananthapuram (TRV)', roadKm: 35 },
    trailheadTransfer: 'Taxi from Neyyar Dam to Bonakkad forest camp',
    permitFeeInr: undefined,
    guideRequired: true,
  },
  'kolukkumalai': {
    baseTown: 'Kurangani',
    nearestRailhead: { city: 'Bodinayakanur', roadKm: 30 },
    nearestAirport:  { city: 'Madurai (IXM)', roadKm: 85 },
    trailheadTransfer: 'Jeep or walk from Kurangani to estate (~10 km)',
    permitFeeInr: 50,
  },
  'velliangiri-hills': {
    baseTown: 'Poondi',
    nearestRailhead: { city: 'Coimbatore', roadKm: 40 },
    nearestAirport:  { city: 'Coimbatore (CJB)', roadKm: 42 },
    trailheadTransfer: 'Taxi from Coimbatore to Poondi pilgrimage base (~40 km)',
    permitFeeInr: 0,
  },
  'girnar': {
    baseTown: 'Junagadh',
    nearestRailhead: { city: 'Junagadh', roadKm: 5 },
    nearestAirport:  { city: 'Rajkot (RAJ)', roadKm: 100 },
    trailheadTransfer: 'Auto from Junagadh station to Girnar Taleti (~5 km)',
    permitFeeInr: 0,
  },
  'guru-shikhar-mount-abu': {
    baseTown: 'Mount Abu',
    nearestRailhead: { city: 'Abu Road', roadKm: 28 },
    nearestAirport:  { city: 'Udaipur (UDR)', roadKm: 160 },
    trailheadTransfer: 'Taxi from Mount Abu town to Guru Shikhar road-head (~15 km)',
    permitFeeInr: 0,
  },
  'asola-aravalli-trail': {
    baseTown: 'Tughlakabad',
    nearestRailhead: { city: 'Delhi', roadKm: 20 },
    nearestAirport:  { city: 'Delhi (DEL)', roadKm: 22 },
    trailheadTransfer: 'Metro to Badarpur + taxi to Asola gate (~5 km)',
    permitFeeInr: 50,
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
