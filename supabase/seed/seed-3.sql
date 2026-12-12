-- Seed batch 3 / 6 — 20 trails.
-- Idempotent: ON CONFLICT (slug) DO NOTHING.
-- Run schema.sql first; run batches in order seed-1.sql … seed-6.sql
BEGIN;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tung-fort',
  'Tung Fort (Kathingad)',
  'India',
  'Maharashtra',
  $json$[73.44,18.66]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.44,18.66],[73.45,18.67],[73.46,18.67]]}$json$::jsonb,
  7,
  550,
  1075,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required.',
  'Lonavala',
  'Drive from Lonavala to Tungwadi village at the base (about 20 km).',
  ARRAY['Very narrow summit ridge; not for vertigo sufferers.', 'Steep rocky stairs, slippery in monsoon.']::text[],
  ARRAY['Narrow bottle-shaped summit ridge', 'Panorama of Pawna backwaters on three sides', 'Maratha-era water cisterns']::text[],
  ARRAY['cultural', 'lake']::text[],
  'Tung (Kathingad) is a steep, narrow fort rising like a spike above Pawna lake. The top is a tight ridge with barely 20m of width, giving unmatched views of the water on three sides.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Tungwadi","coords":[73.44,18.66],"altitudeM":700},{"name":"Rock steps","coords":[73.45,18.67],"altitudeM":950},{"name":"Tung summit","coords":[73.46,18.67],"altitudeM":1075}]$json$::jsonb,
  $json$[{"day":1,"from":"Tungwadi","to":"Summit and return","distanceKm":7,"elevationM":1075,"notes":"Half-day; start early."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'torna',
  'Torna Fort (Prachandagad)',
  'India',
  'Maharashtra',
  $json$[73.62,18.28]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.62,18.28],[73.61,18.29],[73.62,18.3]]}$json$::jsonb,
  12,
  800,
  1403,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No permit required.',
  'Pune',
  'Drive from Pune to Velhe village at the base (about 50 km).',
  ARRAY['The Bini Darwaja to Budhala Machi stretch is exposed.', 'Monsoon rockfall risk on scree slopes.']::text[],
  ARRAY['The first fort captured by Shivaji in 1646', 'Budhala Machi, a towering natural bastion', 'Kedareshwar temple and Toranjai shrine']::text[],
  ARRAY['cultural', 'temple', 'beginner-friendly']::text[],
  'Torna, or Prachandagad, at 1403m is the largest fort in the Pune district and the first Shivaji captured, at age 16. The route from Velhe passes the Menghai Devi temple to the twin gates, with the spectacular Budhala Machi column on the flank.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Velhe","coords":[73.62,18.28],"altitudeM":700},{"name":"Menghai Devi temple","coords":[73.61,18.29],"altitudeM":1000},{"name":"Torna summit","coords":[73.62,18.3],"altitudeM":1403}]$json$::jsonb,
  $json$[{"day":1,"from":"Velhe","to":"Torna and return","distanceKm":12,"elevationM":1403,"notes":"Day hike; can descend to Rajgad."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'rajgad',
  'Rajgad Fort',
  'India',
  'Maharashtra',
  $json$[73.68,18.25]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.68,18.25],[73.68,18.26],[73.68,18.27],[73.69,18.28]]}$json$::jsonb,
  16,
  900,
  1376,
  2,
  'Hard',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No permit required.',
  'Pune',
  'Drive from Pune to Gunjavane village (about 60 km).',
  ARRAY['Chor Darwaja route is steep and exposed.', 'Sanjeevani Machi ridge is narrow and dizzying in wind.']::text[],
  ARRAY['Shivaji''s capital for 26 years before Raigad', 'Triple machis: Suvela, Padmavati and Sanjeevani', 'Sanjeevani Machi''s cobra-hood ramparts']::text[],
  ARRAY['cultural', 'beginner-friendly']::text[],
  'Rajgad, the King of Forts, was Shivaji''s capital for over two decades. Its three machis (spurs) jut out like ramparts, with the Sanjeevani Machi resembling a cobra''s hood. The full traverse across all machis is a solid two-day walk.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Gunjavane","coords":[73.68,18.25],"altitudeM":680},{"name":"Chor Darwaja","coords":[73.68,18.26],"altitudeM":1100},{"name":"Padmavati Machi","coords":[73.68,18.27],"altitudeM":1300},{"name":"Balekilla","coords":[73.69,18.28],"altitudeM":1376}]$json$::jsonb,
  $json$[{"day":1,"from":"Gunjavane","to":"Padmavati Machi","distanceKm":8,"elevationM":1300,"notes":"Camp overnight at Padmavati."},{"day":2,"from":"Padmavati","to":"All machis and descend","distanceKm":8,"elevationM":1376,"notes":"Traverse Sanjeevani and Suvela machis."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'raigad',
  'Raigad Fort',
  'India',
  'Maharashtra',
  $json$[73.44,18.23]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.44,18.23],[73.44,18.24],[73.44,18.25]]}$json$::jsonb,
  12,
  700,
  820,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'ASI-protected site. Ropeway available from the base.',
  'Mahad',
  'Drive from Mumbai or Pune to Pachad village; 1700 steps or the ropeway to the top.',
  ARRAY['The 1700-step monolith stairway is tiring; carry water.', 'Monsoon steps are mossy.']::text[],
  ARRAY['Shivaji''s coronation fort and capital', 'Maha Darwaja, the grand entrance gate', 'Hirakani Buruj and Takmak Tok viewpoints']::text[],
  ARRAY['cultural', 'temple']::text[],
  'Raigad was the capital of the Maratha empire after Shivaji''s coronation in 1674. The hilltop plateau holds the ruins of the royal court, the Maha Darwaja, and the Takmak Tok execution point. A famous ropeway serves the fort today.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Pachad","coords":[73.44,18.23],"altitudeM":300},{"name":"Maha Darwaja","coords":[73.44,18.24],"altitudeM":750},{"name":"Raigad throne","coords":[73.44,18.25],"altitudeM":820}]$json$::jsonb,
  $json$[{"day":1,"from":"Pachad","to":"Raigad top and return","distanceKm":12,"elevationM":820,"notes":"Steps or ropeway; full fort circuit on top."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'japfu-peak-nagaland',
  'Japfu Peak Trek',
  'India',
  'Nagaland',
  $json$[94.03,25.57]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[94.03,25.57],[94.03,25.54],[94.02,25.52]]}$json$::jsonb,
  24,
  1500,
  3048,
  2,
  'Hard',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'Inner Line Permit (ILP) mandatory for all Indian nationals visiting Nagaland; apply online at nagalandilp.com or at Nagaland House offices in Delhi, Kolkata and other cities. Foreign nationals need a Protected Area Permit in addition to ILP.',
  'Kohima',
  'Fly or drive to Kohima via Dimapur (74 km). Japfu ridge is accessible from Zakhama village, about 10 km south of Kohima.',
  ARRAY['ILP checks are strict; carry original permit and photocopies.', 'Cold and snowy November-February at summit; thermal layers essential.', 'Dense forest section to base camp has leeches in monsoon.']::text[],
  ARRAY['Highest peak in Nagaland at 3048 m', 'One of the largest rhododendron forests in India below the summit', '360-degree Naga Hills panorama including peaks into Manipur and Myanmar']::text[],
  ARRAY['peak', 'snow', 'forest']::text[],
  'Japfu, at 3048 m the highest point in Nagaland, looms directly south of Kohima. The two-day trek climbs through one of India''s finest rhododendron forests before emerging onto the exposed summit ridge. On clear days the view extends across the Naga Hills to peaks on the Myanmar border.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Zakhama village","coords":[94.03,25.57],"altitudeM":1500},{"name":"Rhododendron camp","coords":[94.03,25.54],"altitudeM":2400},{"name":"Japfu summit","coords":[94.02,25.52],"altitudeM":3048}]$json$::jsonb,
  $json$[{"day":1,"from":"Zakhama","to":"Rhododendron camp","distanceKm":10,"elevationM":2400,"notes":"Dense forest with leeches in season; camp on the ridge."},{"day":2,"from":"Camp","to":"Japfu summit and return to Kohima","distanceKm":14,"elevationM":3048,"notes":"Summit push; return to Zakhama and drive to Kohima."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'phawngpui-blue-mountain',
  'Phawngpui (Blue Mountain) Trek',
  'India',
  'Mizoram',
  $json$[92.95,22.13]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[92.95,22.13],[92.94,22.17],[92.93,22.2]]}$json$::jsonb,
  20,
  1000,
  2157,
  2,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'Inner Line Permit (ILP) mandatory for all Indian nationals visiting Mizoram. Obtain from Mizoram House in New Delhi, Kolkata, Silchar, Shillong or Guwahati. Phawngpui National Park additional forest entry fee at the park office in Lunglei.',
  'Lunglei',
  'Fly to Aizawl (Lengpui Airport), then drive about 250 km south to Lunglei (8-9 hrs on mountain roads). The park is about 90 km further south-east from Lunglei.',
  ARRAY['Road from Aizawl to Lunglei is a long mountain drive; allow a full day.', 'Cold nights at the summit; warm gear needed.', 'Limited accommodation; camping is the main option near the park.']::text[],
  ARRAY['Highest peak in Mizoram at 2157 m', 'Dense bamboo and rhododendron forest', 'Sacred peak in Mizo cultural tradition; sweeping views into Myanmar']::text[],
  ARRAY['peak', 'forest', 'cultural']::text[],
  'Phawngpui, known as the Blue Mountain of Mizoram, is the state''s highest summit at 2157 m. Its slopes are covered in bamboo and rhododendron forest, and the peak is sacred in Mizo culture. The two-day trek through Phawngpui National Park is one of the most remote and rewarding in Northeast India.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Park office / Lunglei approach","coords":[92.95,22.13],"altitudeM":1200},{"name":"Forest camp","coords":[92.94,22.17],"altitudeM":1700},{"name":"Phawngpui summit","coords":[92.93,22.2],"altitudeM":2157}]$json$::jsonb,
  $json$[{"day":1,"from":"Park entry","to":"Forest camp","distanceKm":10,"elevationM":1700,"notes":"Bamboo forest walk; camp below the summit zone."},{"day":2,"from":"Forest camp","to":"Summit and return to park entry","distanceKm":10,"elevationM":2157,"notes":"Early summit push; return to vehicle by afternoon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'reiek-mizoram',
  'Reiek Heritage Trail',
  'India',
  'Mizoram',
  $json$[92.65,23.68]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[92.65,23.68],[92.64,23.67],[92.64,23.66]]}$json$::jsonb,
  10,
  500,
  1465,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'Inner Line Permit (ILP) required for all Indian nationals in Mizoram. No additional permit for Reiek; small entry fee at the Reiek Tlang eco-tourism site.',
  'Aizawl',
  'Drive about 29 km west from Aizawl on the NH 54 toward Reiek village. The trailhead and heritage village are well signposted.',
  ARRAY['Steep sections on the descent; trekking poles helpful.', 'Strong winds on the summit ridge; carry a wind layer.', 'Roads around Aizawl can be congested; allow extra travel time.']::text[],
  ARRAY['Reiek heritage village reconstructed in traditional Mizo style', 'Open summit ridge with panoramic views of the Aizawl hills', 'Accessible day trek from the state capital']::text[],
  ARRAY['peak', 'cultural', 'beginner-friendly', 'forest']::text[],
  'Reiek Tlang, 29 km from Aizawl, is a popular day trek combining a cultural heritage village in traditional Mizo architectural style with a walk to the 1465 m summit. The ridge gives wide views over the Aizawl valley and the surrounding bamboo hills.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Reiek village","coords":[92.65,23.68],"altitudeM":1100},{"name":"Heritage village","coords":[92.64,23.67],"altitudeM":1200},{"name":"Reiek summit","coords":[92.64,23.66],"altitudeM":1465}]$json$::jsonb,
  $json$[{"day":1,"from":"Reiek village","to":"Summit and return","distanceKm":10,"elevationM":1465,"notes":"Half-day hike; visit heritage village on the way back."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'jampui-hills-tripura',
  'Jampui Hills Walk',
  'India',
  'Tripura',
  $json$[92.3,24.17]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[92.3,24.17],[92.3,24.2],[92.29,24.22]]}$json$::jsonb,
  12,
  500,
  977,
  1,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No ILP required for Tripura. No trekking permit. Jampui Hills are accessible via North Tripura district; no special permit needed.',
  'Dharmanagar',
  'Fly to Agartala, then drive about 200 km north to Dharmanagar (5-6 hrs). From Dharmanagar, local transport to Jampui Hills (about 50 km).',
  ARRAY['Roads to the hills are narrow and steep; take local advice on road conditions in monsoon.', 'Orange-growing season (November-December) is the most scenic time.', 'Limited accommodation; advance booking needed.']::text[],
  ARRAY['Tripura''s highest range, famous for orange orchards', 'Views across the Tripura hills into Bangladesh and Mizoram', 'Reang (Bru) tribal villages and traditional weaving']::text[],
  ARRAY['cultural', 'forest', 'beginner-friendly']::text[],
  'Jampui Hills, in the northernmost corner of Tripura, is a ridge of gentle green hills famous for its orange orchards and tea gardens, rising to nearly 1000 m. Easy walks between Reang tribal villages pass through forest and orchards with views across the Bengal plains into Bangladesh.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Vanghmun village","coords":[92.3,24.17],"altitudeM":600},{"name":"Orange orchard viewpoint","coords":[92.3,24.2],"altitudeM":850},{"name":"Highest point","coords":[92.29,24.22],"altitudeM":977}]$json$::jsonb,
  $json$[{"day":1,"from":"Vanghmun","to":"Ridge walk and return","distanceKm":12,"elevationM":977,"notes":"Full day walking between villages; visit orange gardens."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'mawryngkhang-bamboo-trek',
  'Mawryngkhang Bamboo Trek',
  'India',
  'Meghalaya',
  $json$[92.08,25.44]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[92.08,25.44],[92.07,25.44],[92.06,25.44]]}$json$::jsonb,
  6,
  300,
  1200,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'Village entry fee at Wahkhen. No ILP for Meghalaya. Guide recommended; most visitors hire one from the village.',
  'Nongstoin',
  'Drive about 90 km from Shillong toward Nongstoin, then to Wahkhen village. Shared taxis from Shillong to Nongstoin with onward local vehicle.',
  ARRAY['The bamboo walkways over cliffs are narrow; do not lean on the railings.', 'Wet conditions make bamboo surfaces very slippery; non-slip footwear essential.', 'Vertigo risk at the cliff sections.']::text[],
  ARRAY['Bamboo bridges and walkways suspended over steep gorge cliffs', 'One of Meghalaya''s most photographed treks', 'Wahkhen village weaving culture']::text[],
  ARRAY['cultural', 'forest', 'river']::text[],
  'Mawryngkhang, near the Wahkhen village in West Khasi Hills, is a short but thrilling trek across bamboo walkways and ladders clinging to sheer cliff faces above the Nongkhnum river. It is one of Meghalaya''s most photographed hikes and a feat of local engineering comparable in spirit to the living root bridges.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Wahkhen village","coords":[92.08,25.44],"altitudeM":1100},{"name":"Bamboo walkway start","coords":[92.07,25.44],"altitudeM":950},{"name":"Viewpoint at far end","coords":[92.06,25.44],"altitudeM":1000}]$json$::jsonb,
  $json$[{"day":1,"from":"Wahkhen village","to":"Mawryngkhang circuit and return","distanceKm":6,"elevationM":1200,"notes":"Half-day; take a guide from the village."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'laitlum-canyons',
  'Laitlum Canyons Walk',
  'India',
  'Meghalaya',
  $json$[91.97,25.49]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[91.97,25.49],[91.97,25.5],[91.96,25.5]]}$json$::jsonb,
  8,
  400,
  1450,
  1,
  'Easy',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'No ILP or permit required for Indian nationals. Small parking/entry fee at Laitlum village viewpoint.',
  'Shillong',
  'Drive about 25 km east from Shillong toward Smit village and Laitlum. Easily combined with a Shillong day trip.',
  ARRAY['No safety railings on the canyon rim; keep children close.', 'Steps into the canyon are steep and can be slippery in wet conditions.', 'Early morning is clearest; mist descends by mid-morning in many months.']::text[],
  ARRAY['Stunning canyon viewpoint overlooking the deep Khasi gorge', 'Morning mist rolling through the canyon for dramatic photographs', 'Easy access from Shillong for a half-day visit']::text[],
  ARRAY['beginner-friendly', 'cultural', 'forest']::text[],
  'Laitlum means ''end of the hills'' in Khasi, and from the canyon rim the land drops away in a dramatic escarpment into the deep gorge below Shillong. The 25 km drive from the state capital and the short walk to the viewpoint make it one of the most accessible dramatic landscapes in Northeast India.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Laitlum village","coords":[91.97,25.49],"altitudeM":1450},{"name":"Canyon rim viewpoint","coords":[91.97,25.5],"altitudeM":1420},{"name":"Canyon floor path","coords":[91.96,25.5],"altitudeM":1100}]$json$::jsonb,
  $json$[{"day":1,"from":"Laitlum village","to":"Canyon rim and optional descent","distanceKm":8,"elevationM":1450,"notes":"Half-day; sunrise visit recommended for best views."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'nohkalikai-falls-trek',
  'Nohkalikai Falls Area Trek',
  'India',
  'Meghalaya',
  $json$[91.68,25.3]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[91.68,25.3],[91.68,25.29],[91.68,25.28]]}$json$::jsonb,
  10,
  600,
  1300,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No ILP or permit required. Viewpoint entry fee collected at the main Nohkalikai viewpoint area managed by Meghalaya Tourism.',
  'Cherrapunji',
  'Drive 7 km from Cherrapunji (Sohra) to the falls viewpoint. The extended trek into the canyon starts from the same point.',
  ARRAY['The descent into the canyon is steep and can be dangerous in wet conditions; go with a guide.', 'Cherrapunji receives some of the world''s highest rainfall; pack full waterproofs.', 'Leech-proof socks recommended in the forest sections.']::text[],
  ARRAY['Nohkalikai Falls at 340 m, the tallest plunge waterfall in India', 'Brilliant turquoise plunge pool at the base visible from the rim', 'One of the rainiest places on Earth: green, dramatic landscape year-round']::text[],
  ARRAY['waterfall', 'forest']::text[],
  'Nohkalikai, at 340 m, is the tallest plunge waterfall in India, dropping off the edge of the Cherrapunji plateau. The main viewpoint is accessible by vehicle, but a trail descends into the canyon for a closer view of the turquoise pool at the base. Cherrapunji''s fame as one of the wettest places on Earth gives the landscape its extraordinary lushness.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Viewpoint car park","coords":[91.68,25.3],"altitudeM":1300},{"name":"Canyon descent trail","coords":[91.68,25.29],"altitudeM":900},{"name":"Pool viewpoint","coords":[91.68,25.28],"altitudeM":950}]$json$::jsonb,
  $json$[{"day":1,"from":"Cherrapunji","to":"Falls viewpoint and canyon trail","distanceKm":10,"elevationM":1300,"notes":"Morning half-day; combine with other Cherrapunji viewpoints."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tawang-sela-pass-trek',
  'Sela Pass and Tawang Plateau Walk',
  'India',
  'Arunachal Pradesh',
  $json$[92.08,27.59]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[92.08,27.59],[92.07,27.6],[91.86,27.58]]}$json$::jsonb,
  14,
  600,
  4170,
  2,
  'Moderate',
  ARRAY['May', 'June', 'September', 'October']::text[],
  'Inner Line Permit (ILP) mandatory for all Indian nationals visiting Arunachal Pradesh; apply online at arunachalilp.com or at Arunachal Pradesh House in Delhi, Kolkata, Guwahati. Foreign nationals require a Protected Area Permit from MHA in addition to ILP. Sela Pass area is a military sensitive zone; photography of defence installations prohibited.',
  'Tawang',
  'Fly to Guwahati or Tezpur, then road via Bomdila and Sela Pass to Tawang (380-400 km from Guwahati, 2 days with an overnight in Bomdila recommended). Road opens after snowmelt, usually by April.',
  ARRAY['Sela Pass at 4170 m; altitude sickness common. Acclimatise in Bomdila and Dirang for 1-2 days before ascending.', 'Pass can close at any time in heavy snow even in summer; check road status.', 'Army convoys use this road; expect traffic delays.']::text[],
  ARRAY['Sela Pass at 4170 m with frozen lakes and high-altitude scenery', 'Tawang monastery, Asia''s largest Buddhist monastery complex', 'Ptso Lake (Paradise Lake) near the pass']::text[],
  ARRAY['pass', 'snow', 'lake', 'cultural', 'temple']::text[],
  'Sela Pass at 4170 m connects Bomdila to Tawang in far western Arunachal Pradesh and is one of the highest motorable passes in the world. The plateau walks around the pass and the glacial Ptso Lake offer extraordinary Himalayan scenery. Tawang itself, with its massive 17th-century monastery, is one of India''s most important Buddhist heritage sites.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Sela Pass","coords":[92.08,27.59],"altitudeM":4170},{"name":"Ptso Lake","coords":[92.07,27.6],"altitudeM":4100},{"name":"Tawang town","coords":[91.86,27.58],"altitudeM":2669}]$json$::jsonb,
  $json$[{"day":1,"from":"Dirang","to":"Sela Pass and Ptso Lake walk","distanceKm":6,"elevationM":4170,"notes":"Drive to pass; walk around lake. Drive to Tawang."},{"day":2,"from":"Tawang","to":"Monastery and valley walks","distanceKm":8,"elevationM":2800,"notes":"Walk around Tawang monastery complex and surrounding meadows."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'ziro-valley-arunachal',
  'Ziro Valley and Pine Forest Walk',
  'India',
  'Arunachal Pradesh',
  $json$[93.84,27.54]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[93.84,27.54],[93.82,27.57],[93.8,27.6]]}$json$::jsonb,
  16,
  400,
  1780,
  2,
  'Easy',
  ARRAY['March', 'April', 'May', 'September', 'October', 'November']::text[],
  'Inner Line Permit (ILP) mandatory for all Indian nationals; apply online at arunachalilp.com. No Protected Area Permit required for Ziro. Register at the entry check-post.',
  'Ziro',
  'Fly to Lilabari (North Lakhimpur) or Itanagar, then drive about 170 km to Ziro (5-6 hrs). Direct daily flight Kolkata-Ziro (Daporijo Airport) is sometimes available; check schedules.',
  ARRAY['Ziro is a UNESCO World Heritage Site nomination area; respect Apatani tribal customs.', 'Roads can be difficult in monsoon June-August.', 'Cold evenings year-round; carry warm layer.']::text[],
  ARRAY['Apatani tribal culture, one of Arunachal''s most distinctive ethnic groups', 'Rice paddy and pine forest landscape on the Ziro plateau', 'Talley Valley Wildlife Sanctuary pine forests']::text[],
  ARRAY['cultural', 'forest', 'beginner-friendly']::text[],
  'Ziro Valley, home to the Apatani tribal people, is one of Northeast India''s most striking cultural and natural landscapes — a flat plateau at 1700 m ringed by pine-clad hills. The gentle valley walks pass Apatani villages, fish ponds and terraced fields. Ziro is a UNESCO tentative World Heritage Site for its cultural landscape.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Ziro town","coords":[93.84,27.54],"altitudeM":1700},{"name":"Apatani village Hong","coords":[93.82,27.57],"altitudeM":1720},{"name":"Pine forest viewpoint","coords":[93.8,27.6],"altitudeM":1780}]$json$::jsonb,
  $json$[{"day":1,"from":"Ziro town","to":"Village circuit walk","distanceKm":8,"elevationM":1750,"notes":"Walk to Apatani villages; visit traditional bamboo houses."},{"day":2,"from":"Ziro","to":"Talley Valley pine forest walk","distanceKm":8,"elevationM":1780,"notes":"Walk to pine forest and valley viewpoint."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'neora-valley-trek',
  'Neora Valley Trek',
  'India',
  'West Bengal',
  $json$[88.77,27.07]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[88.77,27.07],[88.74,27.1],[88.72,27.14],[88.71,27.17]]}$json$::jsonb,
  32,
  2500,
  3500,
  4,
  'Hard',
  ARRAY['April', 'May', 'October', 'November']::text[],
  'Neora Valley National Park entry permit required; issued at the forest check-post at Lava. Overnight camping inside the park needs prior permission from the forest department in Kalimpong. Guide mandatory.',
  'Lava',
  'Drive from New Jalpaiguri (NJP) or Siliguri to Lava (about 100 km, 4 hrs). Lava is the entry point for Neora Valley.',
  ARRAY['Neora is one of the last red panda habitats; no noise, no plastic.', 'Trail is unmarked in sections; guide essential.', 'Monsoon June-September: leeches everywhere and trails flood.']::text[],
  ARRAY['One of the biodiversity-richest parks in the Indian Himalayan foothills', 'Red panda habitat in the temperate oak and rhododendron forest', 'Views of Kanchenjunga from the high ridges on clear days']::text[],
  ARRAY['forest', 'peak', 'snow']::text[],
  'Neora Valley National Park in Kalimpong district is considered the most biodiverse protected area in West Bengal, with habitat ranging from subtropical forest at the base to temperate and subalpine zones near the Sikkim border. The multi-day trek climbs through some of the best red panda habitat in India.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Lava","coords":[88.77,27.07],"altitudeM":2100},{"name":"Kolakham","coords":[88.74,27.1],"altitudeM":1830},{"name":"Upper ridge camp","coords":[88.72,27.14],"altitudeM":3000},{"name":"High point","coords":[88.71,27.17],"altitudeM":3500}]$json$::jsonb,
  $json$[{"day":1,"from":"Lava","to":"Kolakham","distanceKm":8,"elevationM":1830,"notes":"Forest trail descent to Kolakham hamlet."},{"day":2,"from":"Kolakham","to":"Forest camp inside park","distanceKm":8,"elevationM":2600,"notes":"Enter national park; dense oak-rhododendron forest."},{"day":3,"from":"Forest camp","to":"High ridge camp","distanceKm":8,"elevationM":3000,"notes":"Steep ascent; views open."},{"day":4,"from":"High camp","to":"Summit ridge and return to Lava","distanceKm":8,"elevationM":3500,"notes":"Summit push; long descent to Lava."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tonglu-tumling-kalimpong',
  'Tonglu-Tumling Ridge Trek',
  'India',
  'West Bengal',
  $json$[88.07,27.05]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[88.07,27.05],[88.03,27.07],[88,27.1],[87.97,27.14]]}$json$::jsonb,
  24,
  1600,
  3070,
  3,
  'Moderate',
  ARRAY['March', 'April', 'October', 'November', 'December']::text[],
  'Singalila National Park entry permit required from the forest check-post at Maneybhanjang; fee applies for Indians and foreigners. The route crosses into Nepal near Tumling; a Nepal trekking permit is not required for this day walk but passport or ID is needed.',
  'Maneybhanjang',
  'Drive or take shared jeep from Darjeeling (26 km) to Maneybhanjang. The trail starts from the check-post.',
  ARRAY['High winds and cold at Tonglu (3070 m) in winter; carry warm gear.', 'Trail runs near the India-Nepal border; carry ID.', 'Leeches prevalent on forest sections June-September.']::text[],
  ARRAY['Tonglu summit at 3070 m with sunrise over the Kanchenjunga range', 'Rhododendron forests ablaze in spring bloom (March-April)', 'The famous Singalila ridge walk, precursor to Sandakphu']::text[],
  ARRAY['peak', 'snow', 'forest']::text[],
  'The Tonglu-Tumling section of the Singalila ridge is a shorter, quieter alternative to the full Sandakphu-Phalut traverse. The ridge walk from Maneybhanjang climbs through superb rhododendron forest to Tonglu (3070 m) with Kanchenjunga views, and continues to the Nepal border village of Tumling.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Maneybhanjang","coords":[88.07,27.05],"altitudeM":2134},{"name":"Chitrey","coords":[88.03,27.07],"altitudeM":2440},{"name":"Tonglu","coords":[88,27.1],"altitudeM":3070},{"name":"Tumling","coords":[87.97,27.14],"altitudeM":2970}]$json$::jsonb,
  $json$[{"day":1,"from":"Maneybhanjang","to":"Chitrey","distanceKm":8,"elevationM":2440,"notes":"Gradual ascent through forest."},{"day":2,"from":"Chitrey","to":"Tonglu","distanceKm":8,"elevationM":3070,"notes":"Steep ascent to ridge; panoramic views."},{"day":3,"from":"Tonglu","to":"Tumling and return or continue to Maneybhanjang","distanceKm":8,"elevationM":2970,"notes":"Ridge walk to Tumling, then descend."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'maenam-hill-sikkim',
  'Maenam Hill Trek',
  'India',
  'Sikkim',
  $json$[88.49,27.39]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[88.49,27.39],[88.49,27.42],[88.49,27.43]]}$json$::jsonb,
  14,
  1100,
  3302,
  1,
  'Moderate',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Sikkim Protected Area Permit required; available online at sikkimtourism.gov.in or at Rangpo entry check-post. No separate inner-line needed for most of Sikkim. Maenam Wildlife Sanctuary entry at the forest gate.',
  'Ravangla',
  'Drive from Gangtok (65 km) or New Jalpaiguri to Ravangla. The trailhead is about 8 km from Ravangla town.',
  ARRAY['Start by 7 AM to reach summit before afternoon cloud sets in.', 'Cold at the summit year-round; carry a wind layer.', 'Red panda habitat; stay on the trail.']::text[],
  ARRAY['Summit at 3302 m with views of Kanchenjunga, Pandim and Narshing', 'Maenam Wildlife Sanctuary dense temperate forest', 'Ani Gompa Buddhist nunnery near the summit']::text[],
  ARRAY['peak', 'forest', 'temple', 'cultural']::text[],
  'Maenam Hill at 3302 m rises behind Ravangla in South Sikkim and is one of the most accessible high-altitude day treks in the state. The trail climbs through dense temperate forest in the Maenam Wildlife Sanctuary to a small Buddhist nunnery and an open summit with a spectacular Kanchenjunga panorama.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Forest gate","coords":[88.49,27.39],"altitudeM":2200},{"name":"Ani Gompa","coords":[88.49,27.42],"altitudeM":3100},{"name":"Maenam summit","coords":[88.49,27.43],"altitudeM":3302}]$json$::jsonb,
  $json$[{"day":1,"from":"Forest gate","to":"Summit and return","distanceKm":14,"elevationM":3302,"notes":"Start early; cold summit. Return by early afternoon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tendong-hill-sikkim',
  'Tendong Hill Trek',
  'India',
  'Sikkim',
  $json$[88.45,27.26]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[88.45,27.26],[88.44,27.28],[88.44,27.29]]}$json$::jsonb,
  10,
  700,
  2623,
  1,
  'Moderate',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Sikkim Protected Area Permit required. No additional permit for Tendong.',
  'Namchi',
  'Drive from Namchi (13 km) or Jorethang to the Tendong forest gate. Namchi is accessible by road from Gangtok (78 km).',
  ARRAY['Trail is in forest; leeches active after rain.', 'Mist sets in by mid-morning in spring and autumn; start early.', 'Some sections are steep; trekking poles helpful.']::text[],
  ARRAY['Sacred hill revered by Lepchas as the refuge peak during floods', 'Dense primeval forest with oak, magnolia and rhododendron', 'Views of the Teesta valley and distant Kanchenjunga']::text[],
  ARRAY['peak', 'forest', 'cultural', 'temple']::text[],
  'Tendong Hill at 2623 m is sacred to the Lepcha people, who regard it as the refuge from which their ancestors survived a great flood. The trek through the Tendong forest reserve passes through some of the best-preserved primeval forest in South Sikkim, with an ancient monastery near the summit.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Forest gate","coords":[88.45,27.26],"altitudeM":1900},{"name":"Mid-forest camp","coords":[88.44,27.28],"altitudeM":2300},{"name":"Tendong summit","coords":[88.44,27.29],"altitudeM":2623}]$json$::jsonb,
  $json$[{"day":1,"from":"Forest gate","to":"Summit and return","distanceKm":10,"elevationM":2623,"notes":"Start early; monastery visit at summit."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'siroy-hills-manipur',
  'Siroy Hills Trek',
  'India',
  'Manipur',
  $json$[94.01,25.08]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[94.01,25.08],[94.03,25.06],[94.04,25.05]]}$json$::jsonb,
  14,
  800,
  2835,
  2,
  'Moderate',
  ARRAY['April', 'May', 'October', 'November']::text[],
  'Inner Line Permit mandatory for all Indian nationals visiting Manipur; apply online at manipurilponline.mn.gov.in or at Manipur House in Delhi and other cities. Check current travel advisories for Manipur before visiting.',
  'Ukhrul',
  'Fly to Imphal, then drive about 85 km north-east to Ukhrul. Ukhrul is the district headquarters and the base for Siroy.',
  ARRAY['Check current travel advisories before visiting Manipur.', 'ILP checks are strict; carry original permit.', 'April-May is the best time to see the Siroy lily in bloom.']::text[],
  ARRAY['Siroy Lily (Lilium mackliniae), endemic to this hill and found nowhere else', 'Summit views across the Naga-Manipur border hills', 'Tangkhul Naga tribal culture and village homestays']::text[],
  ARRAY['peak', 'forest', 'cultural']::text[],
  'Siroy Hills in Ukhrul district is the only place on earth where the Siroy lily (Lilium mackliniae) grows wild. The trek to the 2835 m summit passes through Tangkhul Naga villages to open grassland slopes carpeted with the rare lily in April-May. The summit view extends across the Naga Hills toward Myanmar.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Ukhrul town","coords":[94.01,25.08],"altitudeM":1800},{"name":"Forest camp","coords":[94.03,25.06],"altitudeM":2400},{"name":"Siroy summit","coords":[94.04,25.05],"altitudeM":2835}]$json$::jsonb,
  $json$[{"day":1,"from":"Ukhrul","to":"Forest camp","distanceKm":7,"elevationM":2400,"notes":"Drive and walk to camp near the lily zone."},{"day":2,"from":"Forest camp","to":"Summit and return to Ukhrul","distanceKm":7,"elevationM":2835,"notes":"Summit push; return to Ukhrul."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kedarkantha',
  'Kedarkantha Peak',
  'India',
  'Uttarakhand',
  $json$[78.1,31.1]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[78.1,31.1],[78.11,31.12],[78.13,31.15],[78.14,31.18],[78.15,31.2]]}$json$::jsonb,
  12,
  1800,
  3800,
  6,
  'Moderate',
  ARRAY['December', 'January', 'February', 'March', 'April']::text[],
  'Forest permit required at Sankri; available at the forest department check-post. Fee approx ₹150 per person.',
  'Sankri',
  'Fly or take a train to Dehradun, then a shared jeep/taxi (~7 hrs) to Sankri via Purola and Mori. Overnight buses from Delhi to Dehradun are common.',
  ARRAY['Trail is snow-covered Dec–Mar; carry micro-spikes and gaiters.', 'Summit day starts at 2–3 AM; carry headlamps and warm layers.', 'Acclimatise at Sankri (1900m) before ascending.', 'Weather can deteriorate quickly in winter; descend if visibility drops.']::text[],
  ARRAY['360° Himalayan panorama from summit including Swargarohini, Bandarpunch, and Black Peak', 'Dense oak and rhododendron forests blanketed in snow', 'Clear skies in winter provide spectacular star-gazing at camps', 'Relatively short approach makes it ideal for first winter snow treks']::text[],
  ARRAY['snow', 'peak', 'beginner-friendly', 'forest']::text[],
  'Kedarkantha is one of the most popular winter summit treks in India, rising to 3800m in the Govind Wildlife Sanctuary. The trail winds through snow-laden pine and oak forests before opening onto sweeping Himalayan ridges. The summit rewards trekkers with a 360-degree panorama of peaks including Swargarohini, Bandarpunch, and Kala Nag. Its manageable altitude gain and well-marked trail make it perfect for trekkers attempting their first snow peak. Clear winter skies above Juda Ka Talab campsite offer some of the finest star-gazing in the region.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Sankri","coords":[78.1,31.1],"altitudeM":1950},{"name":"Juda Ka Talab","coords":[78.13,31.15],"altitudeM":2708},{"name":"Kedarkantha Base","coords":[78.14,31.18],"altitudeM":3200},{"name":"Kedarkantha Summit","coords":[78.15,31.2],"altitudeM":3800}]$json$::jsonb,
  $json$[{"day":1,"from":"Dehradun","to":"Sankri","distanceKm":0,"elevationM":1950,"notes":"Drive day (~200 km, 7 hrs). Acclimatise and gear check."},{"day":2,"from":"Sankri","to":"Juda Ka Talab","distanceKm":4,"elevationM":2708,"notes":"Gradual ascent through pine forest. Camp beside a frozen lake in winter."},{"day":3,"from":"Juda Ka Talab","to":"Kedarkantha Base","distanceKm":3,"elevationM":3200,"notes":"Short hike with views of Har Ki Dun valley. Rest afternoon."},{"day":4,"from":"Kedarkantha Base","to":"Summit and back to Sankri","distanceKm":5,"elevationM":3800,"notes":"Summit push starts 2 AM. Return to Sankri via Hargaon after summit."},{"day":5,"from":"Sankri","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back. Buffer day for weather delays."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'hampta-pass',
  'Hampta Pass',
  'India',
  'Himachal Pradesh',
  $json$[77.19,32.27]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.19,32.27],[77.22,32.26],[77.26,32.24],[77.3,32.22],[77.35,32.19]]}$json$::jsonb,
  26,
  2200,
  4270,
  5,
  'Moderate',
  ARRAY['June', 'July', 'August', 'September']::text[],
  'No specific trek permit required. Entry to Chandratal area requires a permit obtainable in Kaza (₹50). Camping near Chandratal lake is restricted to designated sites.',
  'Manali',
  'Fly to Kullu-Manali Airport (Bhuntar) or take overnight bus from Delhi to Manali. Drive to Jobra (12 km from Manali) where the trek begins.',
  ARRAY['The pass crossing is usually snow-free by June but can close in heavy snowfall.', 'River crossings can be dangerous during monsoon; hire a local guide if water levels are high.', 'Chandratal is at 4300m; acclimatise in Manali (2050m) for at least one day.', 'Sun is intense; use SPF 50+ sunscreen and UV-protection sunglasses.']::text[],
  ARRAY['Dramatic landscape change from green Kullu valley to barren Spiti moonscape', 'Chandratal (Moon Lake) with its turquoise waters', 'Views of Deo Tibba and Indrasan peaks', 'Camping at Shea Goru with starry skies over Spiti']::text[],
  ARRAY['pass', 'lake', 'snow', 'glacier']::text[],
  'Hampta Pass at 4270m is one of the most scenic crossover treks in Himachal Pradesh, linking the lush Kullu valley with the arid Spiti desert. Over five days trekkers move from dense forests and cascading streams to high-altitude meadows and finally to the stark, moon-like landscape of Lahaul. The route is most popular when extended to Chandratal, a turquoise glacial lake that is one of the most photographed sites in the Indian Himalaya. The contrast in terrain and vegetation within a single trek is unparalleled in the region.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Jobra","coords":[77.19,32.27],"altitudeM":2900},{"name":"Chika","coords":[77.22,32.26],"altitudeM":3100},{"name":"Balu Ka Ghera","coords":[77.26,32.24],"altitudeM":3600},{"name":"Hampta Pass","coords":[77.3,32.22],"altitudeM":4270},{"name":"Shea Goru","coords":[77.35,32.19],"altitudeM":3800}]$json$::jsonb,
  $json$[{"day":1,"from":"Manali","to":"Jobra / Chika","distanceKm":5,"elevationM":3100,"notes":"Short drive to Jobra, trek through forest to Chika meadow."},{"day":2,"from":"Chika","to":"Balu Ka Ghera","distanceKm":7,"elevationM":3600,"notes":"Gradual ascent along Rani Nala stream. First glacier views."},{"day":3,"from":"Balu Ka Ghera","to":"Shea Goru (via Hampta Pass)","distanceKm":8,"elevationM":4270,"notes":"Cross the pass. Steep descent into Lahaul. Views of Spiti range."},{"day":4,"from":"Shea Goru","to":"Chandratal","distanceKm":6,"elevationM":4300,"notes":"Optional extension to Chandratal lake. Camp at designated sites only."},{"day":5,"from":"Chandratal","to":"Manali","distanceKm":0,"elevationM":2050,"notes":"Drive back to Manali via Rohtang Pass or Atal Tunnel."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

COMMIT;
