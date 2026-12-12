-- Seed batch 2 / 6 — 20 trails.
-- Idempotent: ON CONFLICT (slug) DO NOTHING.
-- Run schema.sql first; run batches in order seed-1.sql … seed-6.sql
BEGIN;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'asola-aravalli-trail',
  'Asola Bhatti Aravalli Trail',
  'India',
  'Delhi',
  $json$[77.29,28.47]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.29,28.47],[77.28,28.45],[77.27,28.43]]}$json$::jsonb,
  12,
  150,
  320,
  1,
  'Easy',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Asola Bhatti Wildlife Sanctuary entry token at the gate; Delhi''s only real forest sanctuary.',
  'New Delhi',
  'Drive to the Asola sanctuary gate near Tughlakabad, about 25 km from Connaught Place.',
  ARRAY['Summer heat is dangerous; walk only Oct-Mar.', 'Blue bull (nilgai) and jackals are common; keep distance.']::text[],
  ARRAY['Delhi''s last stretch of the Aravalli hills', 'Leopards are occasionally sighted at the waterholes', 'Old Bhatti mine lakes with winter birds']::text[],
  ARRAY['forest', 'lake', 'beginner-friendly', 'cultural']::text[],
  'The Asola Bhatti sanctuary preserves the northernmost tail of the Aravalli range inside Delhi, with ridged trails, old quarry lakes and winter birdlife. It is the NCR''s most accessible real-forest day walk.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Sanctuary gate","coords":[77.29,28.47],"altitudeM":240},{"name":"Bhatti mines lakes","coords":[77.28,28.45],"altitudeM":280},{"name":"Aravalli high point","coords":[77.27,28.43],"altitudeM":320}]$json$::jsonb,
  $json$[{"day":1,"from":"Gate","to":"Lakes loop and return","distanceKm":12,"elevationM":320,"notes":"Winter walk; carry water."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'sinhagad',
  'Sinhagad Fort',
  'India',
  'Maharashtra',
  $json$[73.75,18.37]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.75,18.37],[73.76,18.36],[73.76,18.37]]}$json$::jsonb,
  5,
  350,
  1317,
  1,
  'Easy',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Entry fee at the fort gate for vehicles; trekking free.',
  'Pune',
  'Drive 25 km southwest of Pune to the Sinhagad base; jeeps also run from Swargate.',
  ARRAY['Steps are well-built but slippery in monsoon.', 'Road traffic on weekends near the gate.']::text[],
  ARRAY['Site of the 1670 Battle of Sinhagad (Tanaji''s legendary ascent', 'Kalyan Darwaja and Pune Darwaja gates', 'Kanda bhaji and pithla-bhakri stalls on top']::text[],
  ARRAY['cultural', 'beginner-friendly']::text[],
  'Sinhagad, the Lion Fort, guards the Bhuleshwar range above Pune and is famous for Tanaji Malusare''s daring night ascent in 1670. A short, busy walk reaches ramparts with views of Khadakwasla lake and the Pune plains.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Sinhagad base","coords":[73.75,18.37],"altitudeM":1000},{"name":"Pune Darwaja","coords":[73.76,18.36],"altitudeM":1280},{"name":"Kalyan Darwaja","coords":[73.76,18.37],"altitudeM":1317}]$json$::jsonb,
  $json$[{"day":1,"from":"Base","to":"Fort and return","distanceKm":5,"elevationM":1317,"notes":"Half-day; popular sunrise hike."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'pratapgad',
  'Pratapgad Fort',
  'India',
  'Maharashtra',
  $json$[73.63,17.94]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.63,17.94],[73.62,17.93],[73.62,17.94]]}$json$::jsonb,
  10,
  500,
  1081,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required. Bhavani temple on the summit.',
  'Mahabaleshwar',
  'Drive 20 km from Mahabaleshwar on the Amba road to the fort parking.',
  ARRAY['Lower and upper fort connected by steep rock-cut stairs.', 'Fog can reduce visibility after noon.']::text[],
  ARRAY['Site of Shivaji''s encounter with Afzal Khan in 1659', 'Bhavani Mata temple within the fort', 'Viewpoint over the Konkan coastal plain']::text[],
  ARRAY['cultural', 'temple']::text[],
  'Pratapgad, at 1081m in the Satara hills, is the dramatic setting of Shivaji''s famous 1659 meeting with Afzal Khan. The hilltop Bhavani temple and the sheer drop to the Konkan make it one of the most historic and scenic Maratha forts.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Parking","coords":[73.63,17.94],"altitudeM":800},{"name":"Maha Darwaja","coords":[73.62,17.93],"altitudeM":1000},{"name":"Balekilla","coords":[73.62,17.94],"altitudeM":1081}]$json$::jsonb,
  $json$[{"day":1,"from":"Parking","to":"Fort circuit and return","distanceKm":10,"elevationM":1081,"notes":"Half-day; combine with Mahabaleshwar."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'purandar',
  'Purandar Fort',
  'India',
  'Maharashtra',
  $json$[74.05,18.28]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[74.05,18.28],[74.06,18.27],[74.06,18.26]]}$json$::jsonb,
  12,
  600,
  1350,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Army area nearby; the fort itself needs no permit.',
  'Saswad',
  'Drive from Pune to Purandar base village Narayanpur (40 km).',
  ARRAY['Upper fort stairs are steep and exposed in wind.', 'Avoid the restricted military zone south of the fort.']::text[],
  ARRAY['Birthplace of Sambhaji, Shivaji''s son', 'Kedareshwar temple on the summit', 'Twin fort Vajragad across the saddle']::text[],
  ARRAY['cultural', 'temple']::text[],
  'Purandar (1350m) rises south of Pune with its twin Vajragad. Sambhaji was born here and the fort saw fierce Anglo-Maratha fighting. The Kedareshwar temple and the rampart walk between the twins are the chief draws.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Narayanpur","coords":[74.05,18.28],"altitudeM":750},{"name":"Sarai Darwaja","coords":[74.06,18.27],"altitudeM":1150},{"name":"Purandar summit","coords":[74.06,18.26],"altitudeM":1350}]$json$::jsonb,
  $json$[{"day":1,"from":"Narayanpur","to":"Purandar and return","distanceKm":12,"elevationM":1350,"notes":"Day hike; Vajragad traverse optional."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'korigad',
  'Korigad Fort',
  'India',
  'Maharashtra',
  $json$[73.43,18.62]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.43,18.62],[73.44,18.61],[73.44,18.62]]}$json$::jsonb,
  6,
  300,
  929,
  1,
  'Easy',
  ARRAY['June', 'July', 'August', 'September', 'October', 'November']::text[],
  'No permit required.',
  'Lonavala',
  'Drive from Lonavala to Peth Shahapur village near Aamby Valley (20 km).',
  ARRAY['Flat plateau top; watch children near the edges.', 'Monsoon path via the waterfall is slippery.']::text[],
  ARRAY['Nearly 1 km of intact rampart walls', 'Two Buddhist caves and a Korai Devi temple', 'Views over Aamby Valley township']::text[],
  ARRAY['cultural', 'temple', 'beginner-friendly', 'lake']::text[],
  'Korigad is a friendly, flat-topped fort near Lonavala with an almost complete wall circuit that makes a lovely sunset walk. The Korai Devi temple and two small caves sit on the plateau.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Peth Shahapur","coords":[73.43,18.62],"altitudeM":640},{"name":"Fort gate","coords":[73.44,18.61],"altitudeM":850},{"name":"Korigad plateau","coords":[73.44,18.62],"altitudeM":929}]$json$::jsonb,
  $json$[{"day":1,"from":"Peth Shahapur","to":"Fort and return","distanceKm":6,"elevationM":929,"notes":"Easy half-day; rampart walk."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kothaligad',
  'Kothaligad (Peth Fort)',
  'India',
  'Maharashtra',
  $json$[73.33,19.22]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.33,19.22],[73.34,19.21],[73.34,19.22]]}$json$::jsonb,
  8,
  350,
  460,
  1,
  'Moderate',
  ARRAY['June', 'July', 'August', 'September', 'October', 'November', 'December']::text[],
  'No permit required.',
  'Karjat',
  'Train to Karjat, then shared jeep to Peth village at the base (15 km).',
  ARRAY['The carved rock-stair chimney inside the pinnacle is single-file.', 'Carry a torch; the chimney is dark.']::text[],
  ARRAY['Rock-cut spiral staircase tunnelled inside the pinnacle', 'Bhimshankar-range views from the top', 'Monsoon streams all around the base']::text[],
  ARRAY['cultural', 'beginner-friendly']::text[],
  'Kothaligad, the fort of Peth village, is a small pinnacle whose summit is reached through a remarkable spiral rock-cut staircase carved inside the column itself. The tunnel ascent is a unique Sahyadri experience.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Peth village","coords":[73.33,19.22],"altitudeM":200},{"name":"Bhatti","coords":[73.34,19.21],"altitudeM":350},{"name":"Pinnacle top","coords":[73.34,19.22],"altitudeM":460}]$json$::jsonb,
  $json$[{"day":1,"from":"Peth","to":"Pinnacle and return","distanceKm":8,"elevationM":460,"notes":"Carry a torch for the chimney."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'peb-vikatgad',
  'Peb (Vikatgad) Fort',
  'India',
  'Maharashtra',
  $json$[73.13,19.06]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.13,19.06],[73.14,19.05],[73.14,19.04]]}$json$::jsonb,
  9,
  400,
  610,
  1,
  'Moderate',
  ARRAY['June', 'July', 'August', 'September', 'October', 'November']::text[],
  'No permit required.',
  'Neral',
  'Train to Neral, then walk to Matheran road and ascend via the Peb route.',
  ARRAY['Two rock-cut steps sections with chains; care in rain.', 'Do not descend toward Matheran after dark.']::text[],
  ARRAY['Monsoon waterfalls on the Matheran-facing flank', 'Smuggling-era caves and a Ganesh shrine', 'Direct view of Matheran''s cliffs']::text[],
  ARRAY['cultural', 'forest', 'waterfall']::text[],
  'Peb (Vikatgad) sits on the ridge opposite Matheran and is usually climbed from Neral as a forest walk with two small chain-guarded rock sections. The monsoon route passes waterfalls and ends in caves carved for monsoon shelter.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Neral","coords":[73.13,19.06],"altitudeM":100},{"name":"Cave midway","coords":[73.14,19.05],"altitudeM":400},{"name":"Peb top","coords":[73.14,19.04],"altitudeM":610}]$json$::jsonb,
  $json$[{"day":1,"from":"Neral","to":"Peb and return","distanceKm":9,"elevationM":610,"notes":"Half-day; start early."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'alang-madan-kulang',
  'Alang-Madan-Kulang (AMK) Traverse',
  'India',
  'Maharashtra',
  $json$[73.72,19.68]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.72,19.68],[73.71,19.7],[73.72,19.71],[73.73,19.72]]}$json$::jsonb,
  22,
  1600,
  1464,
  2,
  'Expert',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required. Local guide strongly advised.',
  'Igatpuri',
  'Train to Igatpuri, then jeep to Ambewadi or Kuwaliwadi base village.',
  ARRAY['Rock climbing sections on Alang need ropes and a guide; do not attempt in rain.', 'The traverse between forts crosses exposed plateau; carry 3+ litres of water.', 'Madan descent involves cave-dwelling steps carved in rock.']::text[],
  ARRAY['Three forts on one of the hardest Sahyadri traverses', 'Alang''s 60-foot rock-cut steps to cave shelters', 'Kulang''s 1464m summit, the highest of the trio']::text[],
  ARRAY['peak', 'cultural']::text[],
  'The AMK traverse linking Alang, Madan and Kulang is the toughest regular fort trek in the Sahyadri, with rock-cut steps, chimney climbing and a long exposed traverse. Kulang''s summit at 1464m is the loftiest of the three.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Ambewadi","coords":[73.72,19.68],"altitudeM":800},{"name":"Alang","coords":[73.71,19.7],"altitudeM":1430},{"name":"Madan","coords":[73.72,19.71],"altitudeM":1340},{"name":"Kulang","coords":[73.73,19.72],"altitudeM":1464}]$json$::jsonb,
  $json$[{"day":1,"from":"Ambewadi","to":"Alang to Madan","distanceKm":10,"elevationM":1430,"notes":"Rope sections; camp near Madan."},{"day":2,"from":"Madan","to":"Kulang and descend","distanceKm":12,"elevationM":1464,"notes":"Long traverse; descend to Kuwaliwadi."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'andharban',
  'Andharban (Dark Forest) Trail',
  'India',
  'Maharashtra',
  $json$[73.66,18.43]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.66,18.43],[73.68,18.45],[73.7,18.47]]}$json$::jsonb,
  13,
  200,
  1150,
  1,
  'Moderate',
  ARRAY['June', 'July', 'August', 'September', 'October', 'November']::text[],
  'No permit required. Local guide recommended in monsoon.',
  'Lonavala',
  'Drive from Lonavala to the starting point near Pimpri village on the Tamhini road.',
  ARRAY['The trail is a descending forest walk; leeches are common in monsoon.', 'Several stream crossings become impassable in heavy rain; start early.', 'Navigation is hard in fog; go with someone who knows the route.']::text[],
  ARRAY['Continuous dark dense forest for 13 km', 'Glimpses of Kundalika valley and Bhira dam', 'One of the best monsoon forest walks in Maharashtra']::text[],
  ARRAY['forest', 'river', 'beginner-friendly']::text[],
  'Andharban, the dark forest, is a 13 km descending monsoon walk through some of the densest forest in the Sahyadri, from the Tamhini ridge down to Bhira dam. It is famed for its green tunnel of trees, leeches included.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Start (Pimpri)","coords":[73.66,18.43],"altitudeM":1150},{"name":"Forest midsection","coords":[73.68,18.45],"altitudeM":850},{"name":"Bhira dam","coords":[73.7,18.47],"altitudeM":600}]$json$::jsonb,
  $json$[{"day":1,"from":"Pimpri","to":"Bhira dam","distanceKm":13,"elevationM":600,"notes":"One-way downhill; pre-arrange pickup."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'devkund-waterfall',
  'Devkund Waterfall Trek',
  'India',
  'Maharashtra',
  $json$[73.34,18.84]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.34,18.84],[73.32,18.83],[73.31,18.82]]}$json$::jsonb,
  10,
  150,
  150,
  1,
  'Easy',
  ARRAY['June', 'July', 'August', 'September', 'October']::text[],
  'Forest entry fee at the checkpoint; guide compulsory.',
  'Bhira',
  'Drive from Mumbai or Pune to Bhira village near the Mulshi backwaters.',
  ARRAY['Swimming near the plunge pool is restricted after past accidents; obey guards.', 'Boulder hopping en route is slippery in monsoon.']::text[],
  ARRAY['A white plume of water falling into a green pool', 'Kundalika river headwaters', 'Easy monsoon walk suitable for beginners']::text[],
  ARRAY['waterfall', 'river', 'forest', 'beginner-friendly']::text[],
  'Devkund is a beloved monsoon destination: a single wide waterfall pouring off a rock shelf into a emerald plunge pool amid dense forest near Bhira. The walk is short and nearly flat, making it the classic beginner monsoon trek.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Bhira","coords":[73.34,18.84],"altitudeM":80},{"name":"Kundalika crossing","coords":[73.32,18.83],"altitudeM":110},{"name":"Devkund pool","coords":[73.31,18.82],"altitudeM":150}]$json$::jsonb,
  $json$[{"day":1,"from":"Bhira","to":"Devkund and return","distanceKm":10,"elevationM":150,"notes":"Half-day; forest guide required."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'bhimashankar',
  'Bhimashankar (Ganpati-Ghats route)',
  'India',
  'Maharashtra',
  $json$[73.53,19.07]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.53,19.07],[73.55,19.08],[73.54,19.07]]}$json$::jsonb,
  24,
  1100,
  1000,
  2,
  'Hard',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No trekking permit. Wildlife sanctuary entry applies to the forest route.',
  'Karjat',
  'Train to Karjat, then jeep to Khandas village, the trek base.',
  ARRAY['The Ganpati Ghat route is long with a steep final climb; carry ample water.', 'Sanctuary rules forbid plastic; carry out all waste.']::text[],
  ARRAY['One of the 12 Jyotirlinga shrines of Shiva', 'Route passes sacred Ghat and Shidi (ladder) passes', 'Shekru (giant squirrel) habitat in the sanctuary']::text[],
  ARRAY['temple', 'cultural', 'forest', 'beginner-friendly']::text[],
  'Bhimashankar, home to one of the twelve Jyotirlingas, is a revered hilltop shrine deep in the Bhimashankar Wildlife Sanctuary. Walking the old Ganpati Ghat pilgrim route from Khandas is a classic two-day Sahyadri trek ending at the temple.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Khandas","coords":[73.53,19.07],"altitudeM":400},{"name":"Ganpati Ghat","coords":[73.55,19.08],"altitudeM":800},{"name":"Bhimashankar temple","coords":[73.54,19.07],"altitudeM":1000}]$json$::jsonb,
  $json$[{"day":1,"from":"Khandas","to":"Bhimashankar","distanceKm":12,"elevationM":1000,"notes":"Steep forest route; stay at the top."},{"day":2,"from":"Bhimashankar","to":"Khandas","distanceKm":12,"elevationM":400,"notes":"Descend via Shidi Ghat for variety."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'harihar-fort',
  'Harihar Fort (Harshagad)',
  'India',
  'Maharashtra',
  $json$[73.48,19.92]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.48,19.92],[73.49,19.91],[73.5,19.9]]}$json$::jsonb,
  9,
  500,
  1120,
  1,
  'Hard',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required.',
  'Trimbakeshwar',
  'Drive from Nashik to Kotamwadi village near Trimbakeshwar (about 40 km).',
  ARRAY['The 60-70 degree rock stairway to the summit is the most exposed of its kind in the Sahyadri; do not go in rain or with vertigo.', 'Only one person on the stairway at a time.']::text[],
  ARRAY['One of the most photographed rock-cut stairways in Maharashtra', 'Dolphin-nose shaped trig pillar at the top', 'Views of the Trimbak range and Brahma-Harihara hills']::text[],
  ARRAY['peak', 'cultural']::text[],
  'Harihar (Harshagad) is legendary for its knife-edge rock-cut staircase clinging to the fort''s prow at 60-70 degrees. The short climb is a pure adrenaline walk and the summit views over the Trimbak range are sweeping.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kotamwadi","coords":[73.48,19.92],"altitudeM":700},{"name":"Rock stairway","coords":[73.49,19.91],"altitudeM":950},{"name":"Harihar top","coords":[73.5,19.9],"altitudeM":1120}]$json$::jsonb,
  $json$[{"day":1,"from":"Kotamwadi","to":"Harihar and return","distanceKm":9,"elevationM":1120,"notes":"Dry-season only; one-at-a-time stairs."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'ratangad',
  'Ratangad Fort',
  'India',
  'Maharashtra',
  $json$[73.94,19.97]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.94,19.97],[73.95,19.96],[73.96,19.95]]}$json$::jsonb,
  12,
  700,
  1296,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No permit required.',
  'Bhandardara',
  'Drive to Ratanwadi village behind Bhandardara dam, 25 km from Igatpuri.',
  ARRAY['The Nedhe (natural rock window) edge drops sheer; keep back.', 'Monsoon ladder at the final gate rusts; test before climbing.']::text[],
  ARRAY['Nedhe, a natural hole through the summit rock', 'Amruteshwar Shiva temple, 1200 years old, at the base', 'Views of Bhandardara, Kalsubai and Alang-Madan-Kulang']::text[],
  ARRAY['cultural', 'temple', 'lake']::text[],
  'Ratangad, the jewel fort above the Bhandardara reservoir, combines a beautiful old temple, four gateways and a rare natural rock window (Nedhe) at the top. It looks straight across at Kalsubai, the state''s highest peak.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Ratanwadi","coords":[73.94,19.97],"altitudeM":700},{"name":"Amruteshwar","coords":[73.95,19.96],"altitudeM":750},{"name":"Ratangad top","coords":[73.96,19.95],"altitudeM":1296}]$json$::jsonb,
  $json$[{"day":1,"from":"Ratanwadi","to":"Ratangad and return","distanceKm":12,"elevationM":1296,"notes":"Visit Amruteshwar temple en route."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'salher-salota',
  'Salher and Salota Forts',
  'India',
  'Maharashtra',
  $json$[73.93,20.73]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.93,20.73],[73.94,20.72],[73.95,20.71]]}$json$::jsonb,
  16,
  900,
  1567,
  2,
  'Hard',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required.',
  'Taharabad',
  'Drive from Nashik to Waghembe or Bhalwiri village near Taharabad (about 130 km).',
  ARRAY['Salher is the highest fort in the Sahyadri; carry 4+ litres in summer.', 'The Salota traverse has narrow ridges; avoid in high wind.']::text[],
  ARRAY['Highest fort in the Sahyadri at 1567m', 'Site of the 1672 Battle of Salher, the Marathas'' first open-field victory', 'Twin fort Salota across a narrow ridge']::text[],
  ARRAY['peak', 'cultural']::text[],
  'Salher, at 1567m the tallest fort in the Sahyadri, was the site of the Marathas'' first decisive open-field victory over the Mughals in 1672. Climbing from Baglan''s basalt country to its twin Salota is a serious two-day expedition.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Waghembe","coords":[73.93,20.73],"altitudeM":800},{"name":"Salher base col","coords":[73.94,20.72],"altitudeM":1200},{"name":"Salher summit","coords":[73.95,20.71],"altitudeM":1567}]$json$::jsonb,
  $json$[{"day":1,"from":"Waghembe","to":"Salher","distanceKm":8,"elevationM":1567,"notes":"Camp on the fort plateau."},{"day":2,"from":"Salher","to":"Salota and descend","distanceKm":8,"elevationM":1400,"notes":"Ridge traverse to the twin fort."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'naneghat-pass',
  'Naneghat Pass Trek',
  'India',
  'Maharashtra',
  $json$[73.68,19.29]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.68,19.29],[73.7,19.28],[73.71,19.27]]}$json$::jsonb,
  14,
  800,
  750,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required.',
  'Murbad',
  'Drive from Murbad to Vaishakhire village, the trek base (30 km).',
  ARRAY['Open plateau after the pass has no water; carry enough.', 'The old coin-pot at the pass mouth is a protected monument; do not tamper.']::text[],
  ARRAY['2nd-century BCE Satavahana-era trade pass', 'Stone-cut pot where travelers once paid toll (nane = coin)', 'Sweeping Konkan views from the Jivdhan-Naneghat plateau']::text[],
  ARRAY['cultural', 'pass']::text[],
  'Naneghat is a 2nd-century BCE mountain pass on the old trade route from Junnar to the Konkan, its name from the toll pot (nane-ghat, coin pass) carved in rock. The gentle climb to the pass mouth opens onto a basalt plateau with huge views.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Vaishakhire","coords":[73.68,19.29],"altitudeM":200},{"name":"Naneghat mouth","coords":[73.7,19.28],"altitudeM":700},{"name":"Plateau viewpoint","coords":[73.71,19.27],"altitudeM":750}]$json$::jsonb,
  $json$[{"day":1,"from":"Vaishakhire","to":"Naneghat and return","distanceKm":14,"elevationM":750,"notes":"Can extend to Jivdhan fort."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kalavantin-durg',
  'Kalavantin Durg',
  'India',
  'Maharashtra',
  $json$[73.44,18.92]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.44,18.92],[73.45,18.93],[73.46,18.93]]}$json$::jsonb,
  8,
  500,
  700,
  1,
  'Hard',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'Village fee at Thakurwadi; guide compulsory on the final steps.',
  'Panvel',
  'Drive from Panvel to Thakurwadi village (15 km), the base for Kalavantin and Prabalgad.',
  ARRAY['The bare rock-cut steps to the pinnacle are vertical on both sides; strictly dry-season.', 'Crowds cause queues on the steps; go on a weekday.']::text[],
  ARRAY['Perhaps the most dramatic carved stairway in Maharashtra', 'A knife-edge pinnacle towering over the Mumbai-Pune expressway', 'Adjacent Prabalgad (Murandjan) for a longer day']::text[],
  ARRAY['peak', 'cultural']::text[],
  'Kalavantin Durg is a slender rock tower beside Prabalgad whose near-vertical carved steps have made it one of the most photographed and thrilling short climbs in the Sahyadri. The final stairway demands dry rock and a calm head.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Thakurwadi","coords":[73.44,18.92],"altitudeM":200},{"name":"Prabal plateau col","coords":[73.45,18.93],"altitudeM":500},{"name":"Kalavantin top","coords":[73.46,18.93],"altitudeM":700}]$json$::jsonb,
  $json$[{"day":1,"from":"Thakurwadi","to":"Kalavantin and return","distanceKm":8,"elevationM":700,"notes":"Dry season only; guide for the steps."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'vasota',
  'Vasota Fort (Kamalgad)',
  'India',
  'Maharashtra',
  $json$[73.62,17.58]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.62,17.58],[73.63,17.59],[73.64,17.6]]}$json$::jsonb,
  12,
  600,
  1170,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Koyna Wildlife Sanctuary permits required; boating crossing at Bamnoli; sanctuary closed in monsoon.',
  'Satara',
  'Drive from Satara to Bamnoli, then a boat across the Koyna backwaters to Met Indavali, the base.',
  ARRAY['Sanctuary rules: no plastic, no loud noise, stick to the trail.', 'Leopards are present; do not linger after dusk.']::text[],
  ARRAY['Jungle fort reached only by a lake crossing', 'Babu Kada, an awe-inspiring 300m cliff on the far side', 'Old Hanuman shrine and dense Koyna forest']::text[],
  ARRAY['forest', 'cultural', 'lake', 'temple']::text[],
  'Vasota, a jungle fort in Koyna Wildlife Sanctuary, is reached by boat across the Shivsagar reservoir and a climb through thick forest. Its Babu Kada cliff over the Koyna backwaters is one of the great viewpoints of the Sahyadri.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Met Indavali","coords":[73.62,17.58],"altitudeM":600},{"name":"Forest ridge","coords":[73.63,17.59],"altitudeM":950},{"name":"Vasota top","coords":[73.64,17.6],"altitudeM":1170}]$json$::jsonb,
  $json$[{"day":1,"from":"Bamnoli","to":"Vasota and return","distanceKm":12,"elevationM":1170,"notes":"Boat crossing first; sanctuary permits needed."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'lohagad',
  'Lohagad Fort',
  'India',
  'Maharashtra',
  $json$[73.48,18.71]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.48,18.71],[73.47,18.73],[73.48,18.74]]}$json$::jsonb,
  10,
  500,
  1033,
  1,
  'Easy',
  ARRAY['June', 'July', 'August', 'September', 'October', 'November', 'December', 'January']::text[],
  'ASI-protected monument. No trekking permit.',
  'Lonavala',
  'Train to Malavli station, then a 5 km walk to the base village Lohagadwadi.',
  ARRAY['Vinchu Kata (scorpion tail) ridge is narrow with a steep drop; care in monsoon mist.', 'Steps are worn and slippery when wet.']::text[],
  ARRAY['Vinchu Kata, the scorpion-tail ridge', 'Four large entrance gates intact', 'Bhaja caves en route']::text[],
  ARRAY['cultural', 'beginner-friendly']::text[],
  'Lohagad (Iron Fort) at 1033m is one of the best-preserved hill forts of the Maratha era, an easy walk from Malavali station. Its signature Vinchu Kata spur extends like a scorpion''s tail. Nearby Bhaja caves add a 2nd-century BCE Buddhist stop.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Malavli","coords":[73.48,18.71],"altitudeM":580},{"name":"Lohagadwadi","coords":[73.47,18.73],"altitudeM":800},{"name":"Lohagad summit","coords":[73.48,18.74],"altitudeM":1033}]$json$::jsonb,
  $json$[{"day":1,"from":"Malavli","to":"Lohagad and return","distanceKm":10,"elevationM":1033,"notes":"Half-day hike; visit Bhaja caves nearby."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'visapur',
  'Visapur Fort',
  'India',
  'Maharashtra',
  $json$[73.47,18.72]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.47,18.72],[73.46,18.73],[73.47,18.75]]}$json$::jsonb,
  11,
  600,
  1084,
  1,
  'Moderate',
  ARRAY['June', 'July', 'August', 'September', 'October', 'November', 'December']::text[],
  'No permit required.',
  'Lonavala',
  'Train to Malavli, then walk to Bhaje village and take the Visapur trail.',
  ARRAY['Waterfall route is dangerous in heavy monsoon flow.', 'Loose rocks on the upper sections.']::text[],
  ARRAY['Higher twin of Lohagad at 1084m', 'Old fort walls, arches and a Hanuman statue', 'Views over Lohagad and Pawna lake']::text[],
  ARRAY['cultural', 'waterfall']::text[],
  'Visapur, the larger and higher twin of Lohagad, at 1084m, has extensive ruined walls, arches and an old Hanuman carving. The trail from Bhaje passes a seasonal waterfall that becomes a major feature in monsoon.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Bhaje village","coords":[73.47,18.72],"altitudeM":600},{"name":"Waterfall section","coords":[73.46,18.73],"altitudeM":850},{"name":"Visapur plateau","coords":[73.47,18.75],"altitudeM":1084}]$json$::jsonb,
  $json$[{"day":1,"from":"Bhaje","to":"Visapur and return","distanceKm":11,"elevationM":1084,"notes":"Can be combined with Lohagad the same day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tikona',
  'Tikona Fort',
  'India',
  'Maharashtra',
  $json$[73.47,18.68]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.47,18.68],[73.46,18.69],[73.46,18.7]]}$json$::jsonb,
  8,
  500,
  1066,
  1,
  'Easy',
  ARRAY['June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required.',
  'Kamshet',
  'Train to Kamshet or Lonavala, then drive to Tikona Peth village.',
  ARRAY['Final ascent is a steep rock-cut stair with a chain; care in rain.', 'Strong winds on the triangular summit.']::text[],
  ARRAY['Triangular pyramid-shaped fort', '360-degree views of Pawna lake, Tung and Lohagad', 'Buddhist-era caves and water tanks']::text[],
  ARRAY['cultural', 'beginner-friendly', 'lake']::text[],
  'Tikona, the triangle fort, is a distinctive pyramid-shaped hill above Pawna lake. A short, easy climb with a steep final chain-guarded step rewards you with a 360-degree view of the lake and neighbouring forts.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Tikona Peth","coords":[73.47,18.68],"altitudeM":640},{"name":"Cave midway","coords":[73.46,18.69],"altitudeM":900},{"name":"Tikona summit","coords":[73.46,18.7],"altitudeM":1066}]$json$::jsonb,
  $json$[{"day":1,"from":"Tikona Peth","to":"Summit and return","distanceKm":8,"elevationM":1066,"notes":"Short half-day hike."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

COMMIT;
