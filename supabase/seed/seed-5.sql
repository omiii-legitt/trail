-- Seed batch 5 / 6 — 20 trails.
-- Idempotent: ON CONFLICT (slug) DO NOTHING.
-- Run schema.sql first; run batches in order seed-1.sql … seed-6.sql
BEGIN;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'chadar',
  'Chadar Trek',
  'India',
  'Ladakh',
  $json$[77.46,33.82]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.46,33.82],[77.38,33.78],[77.3,33.74],[77.22,33.7],[77.14,33.66]]}$json$::jsonb,
  62,
  300,
  3200,
  9,
  'Hard',
  ARRAY['January', 'February']::text[],
  'Inner Line Permit required. The route was temporarily banned and periodically restricted; check current regulations with Leh District Collectorate before planning. Registered guide mandatory.',
  'Leh',
  'Drive from Leh to Chilling on the Leh-Srinagar highway (~60 km). Road is fully open in winter. Trek starts from Chilling after crossing the frozen Zanskar river.',
  ARRAY['Temperatures drop to -20–C to -30–C at night; extreme cold weather gear is mandatory.', 'The ice can crack and shift without warning; always probe ahead with a pole.', 'No rescue or communication is possible in the gorge; carry a satellite communicator.', 'Hypothermia is the primary risk; know the symptoms and carry rewarming equipment.']::text[],
  ARRAY['Walking on the frozen Zanskar river through a 300m deep gorge for 62 km', 'Overnight camping in caves carved into the canyon walls', 'Rare chance to reach the normally inaccessible Zanskar villages in winter', 'Some of the most dramatic and otherworldly scenery in the Himalaya']::text[],
  ARRAY['river', 'glacier', 'desert', 'cultural']::text[],
  'The Chadar Trek is one of the world''s most unique and extreme winter treks, following the frozen surface of the Zanskar river through a gorge that becomes completely inaccessible in summer. "Chadar" means sheet, referring to the sheet of ice that forms on the river each January and February. Trekkers walk for days through a canyon of sheer walls rising 300m on either side, sleeping in rock overhangs, in temperatures that can plunge to -30–C. The route was used for centuries as the only winter supply route to the isolated Zanskar kingdom. With climate change, the ice sheet forms later and breaks earlier each year, making the trek increasingly unreliable.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Chilling","coords":[77.46,33.82],"altitudeM":3100},{"name":"Tibb cave","coords":[77.38,33.78],"altitudeM":3100},{"name":"Nyrak village","coords":[77.3,33.74],"altitudeM":3100},{"name":"Lingshed","coords":[77.14,33.66],"altitudeM":3200}]$json$::jsonb,
  $json$[{"day":1,"from":"Leh","to":"Chilling","distanceKm":0,"elevationM":3100,"notes":"Drive to Chilling. Brief training on ice safety. Overnight in camp."},{"day":2,"from":"Chilling","to":"Tibb cave","distanceKm":10,"elevationM":3100,"notes":"First day on the Chadar. Probe ice ahead. Camp in cave."},{"day":3,"from":"Tibb cave","to":"Nyrak","distanceKm":12,"elevationM":3100,"notes":"Walk the frozen river. Pass waterfalls frozen solid."},{"day":4,"from":"Nyrak","to":"Lingshed area","distanceKm":15,"elevationM":3200,"notes":"Deepest gorge section. Spectacular canyon views."},{"day":5,"from":"Lingshed","to":"Camp","distanceKm":10,"elevationM":3100,"notes":"Trek deeper into the gorge."},{"day":6,"from":"Camp","to":"Lingshed return","distanceKm":10,"elevationM":3200,"notes":"Visit Lingshed monastery. Begin return."},{"day":7,"from":"Return Day 1","to":"Nyrak","distanceKm":15,"elevationM":3100,"notes":"Retrace route back."},{"day":8,"from":"Nyrak","to":"Tibb","distanceKm":12,"elevationM":3100,"notes":"Continue return."},{"day":9,"from":"Tibb","to":"Chilling / Leh","distanceKm":10,"elevationM":3524,"notes":"Final stretch. Drive to Leh."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'sandakphu-phalut',
  'Sandakphu–Phalut',
  'India',
  'West Bengal',
  $json$[88.08,27]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[88.08,27],[88,27.07],[87.95,27.1],[87.9,27.14],[87.84,27.17]]}$json$::jsonb,
  57,
  3100,
  3636,
  7,
  'Moderate',
  ARRAY['October', 'November', 'April', 'May']::text[],
  'Entry to Singalila National Park requires a permit obtainable at Maneybhanjang forest office. Fee ?100 for Indians. Foreign nationals ?200.',
  'Darjeeling',
  'Drive or take a shared jeep from Darjeeling to Maneybhanjang (~26 km, 1.5 hrs). The trek starts at Maneybhanjang. Alternatively, drive to Rimbick for a one-way traverse.',
  ARRAY['The ridge trail is very exposed and cold in Oct–Nov; carry windproof layers.', 'Leeches are very common in the forest sections in monsoon season.', 'The land rover jeep track makes a shortcut in emergency but is dusty and rough.']::text[],
  ARRAY['Iconic "Sleeping Buddha" panorama showing Everest, Lhotse, Makalu, and Kanchenjunga from Sandakphu', 'Phalut, the highest point (3636m), with 180– views of the Himalayan arc', 'Rhododendron forest ablaze with colour in April–May', 'The trail follows the India-Nepal border with views into both countries']::text[],
  ARRAY['peak', 'forest', 'snow', 'pass']::text[],
  'The Sandakphu–Phalut ridge trail is the most iconic trek in eastern India, running along the crest of the Singalila ridge on the India-Nepal border. Sandakphu at 3636m is the highest peak in West Bengal and the only place in the world from which four of the world''s five tallest mountains — Everest, Lhotse, Makalu, and Kanchenjunga — are visible simultaneously, a view known as the "Sleeping Buddha." The trail traverses dense rhododendron forests that burst into colour in spring. The route is comfortable with tea houses and lodges all the way, making it a highly accessible high-altitude trek.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Maneybhanjang","coords":[88.08,27],"altitudeM":2130},{"name":"Tonglu","coords":[88,27.07],"altitudeM":3070},{"name":"Sandakphu","coords":[87.95,27.1],"altitudeM":3636},{"name":"Sabarkum","coords":[87.9,27.14],"altitudeM":3200},{"name":"Phalut","coords":[87.84,27.17],"altitudeM":3600}]$json$::jsonb,
  $json$[{"day":1,"from":"Darjeeling","to":"Maneybhanjang to Tonglu","distanceKm":12,"elevationM":3070,"notes":"Drive to Maneybhanjang. Trek to Tonglu."},{"day":2,"from":"Tonglu","to":"Jaubari / Gairibans","distanceKm":11,"elevationM":2600,"notes":"Descend into Nepal then back up. Forest section."},{"day":3,"from":"Gairibans","to":"Sandakphu","distanceKm":10,"elevationM":3636,"notes":"Summit Sandakphu. Sunrise views of Himalayan arc."},{"day":4,"from":"Sandakphu","to":"Sabarkum","distanceKm":11,"elevationM":3200,"notes":"Ridge walk with continuous peak views."},{"day":5,"from":"Sabarkum","to":"Phalut","distanceKm":9,"elevationM":3600,"notes":"Reach Phalut. Best Kanchenjunga views."},{"day":6,"from":"Phalut","to":"Gorkhey","distanceKm":11,"elevationM":2300,"notes":"Steep descent into the Rimbick valley."},{"day":7,"from":"Gorkhey","to":"Rimbick / Darjeeling","distanceKm":7,"elevationM":2286,"notes":"Trek to Rimbick. Drive back to Darjeeling."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'dzongri-goechala',
  'Dzongri–Goechala',
  'India',
  'Sikkim',
  $json$[88.23,27.57]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[88.23,27.57],[88.19,27.55],[88.14,27.52],[88.09,27.5],[88.04,27.48]]}$json$::jsonb,
  90,
  4300,
  4940,
  10,
  'Hard',
  ARRAY['April', 'May', 'October', 'November']::text[],
  'Protected Area Permit (PAP) required for entry to West Sikkim; obtainable at Sikkim Tourism offices. Restricted Area Permit (RAP) required for the Goechala viewpoint area. Minimum 2 person group required.',
  'Yuksom',
  'Drive from Bagdogra or Siliguri to Yuksom via Jorethang (~130 km, 5 hrs). Alternatively, fly to Pakyong airport near Gangtok and drive.',
  ARRAY['Altitude at Goechala (4940m) requires careful pacing; spend two nights at Dzongri (4020m) to acclimatise.', 'The trail to Viewpoint 2 (Goechala upper) involves scrambling on loose rock at altitude.', 'Leeches are present in lower forest sections in monsoon.', 'Permits are strictly checked; carry originals and multiple photocopies.']::text[],
  ARRAY['Goechala at 4940m: front-row view of the entire Kanchenjunga massif from south face', 'Pristine Rathong glacier and Zemathang meadows', 'Dzongri meadow, one of the finest high-altitude camps in India', 'Rhododendron forest in full bloom in April–May']::text[],
  ARRAY['peak', 'glacier', 'pass', 'lake', 'forest']::text[],
  'The Dzongri–Goechala trek is Sikkim''s premier wilderness experience, offering the closest ground-level view of Kanchenjunga''s south face of any trek. From the rhododendron forests above Yuksom, the route ascends past the monastery at Tsokha to the Dzongri plateau at 4020m, with continuous views of the Kanchenjunga massif. The trail continues to Goechala pass at 4940m where, on clear mornings, the full southern face of Kanchenjunga fills the horizon. The Zemathang meadows and Rathong glacier add additional grandeur. The restricted area permit system keeps numbers low and the trail in good condition.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Yuksom","coords":[88.23,27.57],"altitudeM":1780},{"name":"Tsokha","coords":[88.19,27.55],"altitudeM":2985},{"name":"Dzongri","coords":[88.14,27.52],"altitudeM":4020},{"name":"Thangsing","coords":[88.09,27.5],"altitudeM":3930},{"name":"Goechala","coords":[88.04,27.48],"altitudeM":4940}]$json$::jsonb,
  $json$[{"day":1,"from":"Siliguri","to":"Yuksom","distanceKm":0,"elevationM":1780,"notes":"Drive to Yuksom. Overnight."},{"day":2,"from":"Yuksom","to":"Tsokha","distanceKm":11,"elevationM":2985,"notes":"Trek through forest. Camp at Tsokha."},{"day":3,"from":"Tsokha","to":"Dzongri","distanceKm":10,"elevationM":4020,"notes":"Ascent through rhododendron. Reach Dzongri plateau."},{"day":4,"from":"Dzongri","to":"Acclimatisation","distanceKm":5,"elevationM":4200,"notes":"Rest day. Hike to Dzongri top (4200m) for acclimatisation."},{"day":5,"from":"Dzongri","to":"Thangsing","distanceKm":8,"elevationM":3930,"notes":"Descend to Zemathang meadows. Camp at Thangsing."},{"day":6,"from":"Thangsing","to":"Samiti Lake camp","distanceKm":7,"elevationM":4200,"notes":"High camp beside glacial lake."},{"day":7,"from":"Samiti","to":"Goechala viewpoints and return to Thangsing","distanceKm":10,"elevationM":4940,"notes":"Pre-dawn start. Sunrise at Goechala. Return to Thangsing."},{"day":8,"from":"Thangsing","to":"Tsokha","distanceKm":18,"elevationM":2985,"notes":"Full day descent."},{"day":9,"from":"Tsokha","to":"Yuksom","distanceKm":11,"elevationM":1780,"notes":"Final descent to Yuksom."},{"day":10,"from":"Yuksom","to":"Siliguri","distanceKm":0,"elevationM":118,"notes":"Drive back. Buffer day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'chembra-peak',
  'Chembra Peak',
  'India',
  'Kerala',
  $json$[76.07,11.46]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[76.07,11.46],[76.07,11.49],[76.07,11.52],[76.08,11.55]]}$json$::jsonb,
  8,
  700,
  2100,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Entry permit required at the forest check-post in Meppadi. Fee ?100 per person. Mandatory forest guide (?300–400). Timing restricted to 7 AM–12 PM for entry.',
  'Kalpetta',
  'Drive from Calicut (Kozhikode) to Kalpetta (~75 km, 2 hrs), then to Meppadi (10 km) and the forest check-post.',
  ARRAY['Entry is restricted after noon; ensure you start early for summit attempt.', 'The heart-shaped lake near the top is a restricted zone; do not enter.', 'Trail becomes slippery in rain; closed during heavy monsoon.', 'Carry sufficient water as there are no sources on the upper trail.']::text[],
  ARRAY['Heart-shaped lake (Hridaya Thadakam) near the summit', 'Panoramic views of the Wayanad plateau, Ooty hills, and Nilgiris on clear days', 'Shola grassland ecosystem unique to the Western Ghats', 'Highest peak in Wayanad district']::text[],
  ARRAY['peak', 'lake', 'forest']::text[],
  'Chembra Peak at 2100m is the highest point in Wayanad district and one of the most popular day treks in Kerala. The trail from Meppadi passes through shola grasslands and montane forests, typical of the Western Ghats biodiversity hotspot. Near the summit is a heart-shaped lake that reportedly never dries up, a popular landmark. The 360-degree view from the top on a clear day encompasses rolling tea and coffee estates, the Nilgiri hills, and distant reservoirs. The trek is best attempted October through February when conditions are dry.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Meppadi check-post","coords":[76.07,11.46],"altitudeM":1200},{"name":"Heart lake","coords":[76.07,11.52],"altitudeM":1900},{"name":"Chembra Peak","coords":[76.08,11.55],"altitudeM":2100}]$json$::jsonb,
  $json$[{"day":1,"from":"Meppadi","to":"Summit and return","distanceKm":8,"elevationM":2100,"notes":"Start by 7 AM. Reach summit by 10–11 AM. Return by early afternoon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kudremukh',
  'Kudremukh Trek',
  'India',
  'Karnataka',
  $json$[75.14,13.19]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[75.14,13.19],[75.14,13.22],[75.13,13.25],[75.12,13.28]]}$json$::jsonb,
  22,
  1300,
  1894,
  2,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'Forest department permit mandatory; online booking via Karnataka Forest Department portal. Mandatory guide. Limited daily entries to protect the national park.',
  'Kalasa',
  'Drive from Mangalore (~100 km, 2.5 hrs) or Chikmagalur (~75 km) to Kudremukh via Kalasa. Forest office at Kudremukh village.',
  ARRAY['The national park is closed during monsoon (June–September) due to flooding.', 'Wild elephants, leopards, and king cobras inhabit the park; stay on trail and obey guide.', 'Carry all food and water; no resupply inside the forest.']::text[],
  ARRAY['Kudremukh peak (horse-face shape visible from afar) with 360– views of Western Ghats', 'UNESCO World Heritage Site: Shola forests and montane grasslands', 'One of the richest biodiversity spots in India', 'Source of three important rivers: Tunga, Bhadra, and Netravati']::text[],
  ARRAY['peak', 'forest', 'river']::text[],
  'Kudremukh at 1894m is the third-highest peak in Karnataka and the centrepiece of one of India''s most biodiverse national parks. The name means "horse face" in Kannada, a reference to the peak''s shape visible from the plains. The 22km round-trip trail traverses grasslands and dense shola forest, with the chance to spot gaur, lion-tailed macaques, and myriad endemic bird species. The park is a World Heritage Site and one of Asia''s most critical freshwater catchments. The trek requires a mandatory guide and advance permit booking, keeping visitor numbers low.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kudremukh village","coords":[75.14,13.19],"altitudeM":950},{"name":"Forest camp","coords":[75.13,13.25],"altitudeM":1500},{"name":"Kudremukh Peak","coords":[75.12,13.28],"altitudeM":1894}]$json$::jsonb,
  $json$[{"day":1,"from":"Kudremukh village","to":"Forest camp","distanceKm":11,"elevationM":1500,"notes":"Trek into the park. Dense shola forest and grasslands. Overnight in forest rest house or tent."},{"day":2,"from":"Forest camp","to":"Summit and return","distanceKm":11,"elevationM":1894,"notes":"Summit Kudremukh. 360– views. Return to village."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tadiandamol',
  'Tadiandamol',
  'India',
  'Karnataka',
  $json$[75.73,12.42]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[75.73,12.42],[75.73,12.44],[75.72,12.46],[75.72,12.48]]}$json$::jsonb,
  10,
  700,
  1748,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Forest permit required at Kakkabe forest office. Fee approx ?50 per person. No separate guide mandate but local guides available.',
  'Madikeri (Mercara)',
  'Drive from Madikeri to Kakkabe (~26 km). Regular buses from Madikeri. Trek starts from behind the forest office at Kakkabe.',
  ARRAY['Trail is well-marked but slippery in rain; do not attempt in monsoon.', 'Carry sufficient water; no sources on the trail after the base.', 'Start early to avoid afternoon clouds obscuring summit views.']::text[],
  ARRAY['Highest peak in Coorg (Kodagu) district with views of Brahmagiri and Pushpagiri', 'Rolling hills of coffee and cardamom plantations on the approach', 'Shola grassland ecosystem', 'Brahmagiri Wildlife Sanctuary views']::text[],
  ARRAY['peak', 'forest']::text[],
  'Tadiandamol at 1748m is the highest peak in the Coorg (Kodagu) district of Karnataka, offering a straightforward day trek through the characteristic coffee and cardamom landscape of the Western Ghats. The trail ascends through shola forest and open grasslands, passing several smaller hillocks before the final grassy slope to the summit. Views encompass the entire Coorg region and on clear days extend to the Brahmagiri and Pushpagiri ranges. The surrounding landscape of coffee estates, mist, and rolling hills makes this an unusually scenic trek for the Western Ghats.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kakkabe","coords":[75.73,12.42],"altitudeM":1070},{"name":"Mid-slope camp","coords":[75.72,12.46],"altitudeM":1500},{"name":"Tadiandamol Summit","coords":[75.72,12.48],"altitudeM":1748}]$json$::jsonb,
  $json$[{"day":1,"from":"Kakkabe","to":"Summit and return","distanceKm":10,"elevationM":1748,"notes":"Start by 7 AM. Reach summit in 2–3 hrs. Return for afternoon drive back."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kodachadri',
  'Kodachadri',
  'India',
  'Karnataka',
  $json$[74.89,13.84]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[74.89,13.84],[74.88,13.87],[74.87,13.9],[74.87,13.93]]}$json$::jsonb,
  18,
  1000,
  1343,
  2,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'Entry through Mookambika Wildlife Sanctuary requires a forest check-post permit. Fee ?50 per person. Jeep safari available as alternative.',
  'Kollur',
  'Drive from Mangalore to Kollur (~115 km, 3 hrs) or Shimoga to Kollur (~80 km). Trailhead at Nagodi village accessible by road via Kollur.',
  ARRAY['Leeches are very active during and after monsoon.', 'The jeep road also reaches the top; some trekkers drive and walk only the last section.', 'Overnight camping requires permission from the wildlife sanctuary.']::text[],
  ARRAY['Shankaranarayana peak with Mookambika temple at the summit', 'Spectacular views of the Arabian Sea coast and Malabar coastline on clear days', 'Dense Mookambika Wildlife Sanctuary forest rich in biodiversity', 'Pristine streams and waterfalls in the sanctuary']::text[],
  ARRAY['peak', 'temple', 'forest', 'waterfall', 'cultural']::text[],
  'Kodachadri at 1343m is one of Karnataka''s most visited peaks, notable for its sacred Shankaranarayana temple at the summit and its dramatic views of the Arabian Sea coast. The trek through the Mookambika Wildlife Sanctuary passes through dense rainforest typical of the Western Ghats, home to elephant, leopard, and myriad bird species. A jeep road also reaches the summit, making it accessible to non-trekkers, but the forest trail offers a far more rewarding experience. Sunrise and sunset views from the summit, with the sea glinting on the horizon, are outstanding.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Nagodi","coords":[74.89,13.84],"altitudeM":450},{"name":"Forest rest house","coords":[74.87,13.9],"altitudeM":1000},{"name":"Kodachadri Summit","coords":[74.87,13.93],"altitudeM":1343}]$json$::jsonb,
  $json$[{"day":1,"from":"Kollur","to":"Kodachadri summit camp","distanceKm":11,"elevationM":1343,"notes":"Trek through forest. Reach summit by afternoon. Overnight at summit or forest rest house."},{"day":2,"from":"Summit","to":"Nagodi","distanceKm":7,"elevationM":450,"notes":"Sunrise views. Descend via forest trail. Drive back to Kollur."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'harishchandragad',
  'Harishchandragad',
  'India',
  'Maharashtra',
  $json$[73.98,19.39]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.98,19.39],[73.98,19.42],[73.97,19.45],[73.97,19.48]]}$json$::jsonb,
  20,
  1300,
  1424,
  2,
  'Hard',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'No entry permit required. The fort is an Archaeological Survey of India protected monument. Camping is allowed at the cave temple complex at the top.',
  'Khireshwar',
  'Drive from Pune to Khireshwar via Sangamner (~190 km, 4 hrs) or from Mumbai via Kalyan and Murbad (~170 km, 4 hrs). The Nali Khind route from Khireshwar is the most popular.',
  ARRAY['The Konkankada (cliff face) is a 200m vertical rock face; do not approach the edge without protection.', 'The trail from Khireshwar via Nali Khind involves a steep rocky scramble; do not attempt in rain.', 'Snake encounters are common in Sahyadri; carry a stick.', 'Water is available at the top cave temple; carry at least 3 litres per person during ascent.']::text[],
  ARRAY['Konkankada - a 200m sheer overhang cliff with views of the Konkan plains', 'Ancient Harishchandreshwar temple cave complex at the summit', 'Taramati and Rohidas peaks visible from the plateau', 'The massive mushroom-shaped rock on the plateau']::text[],
  ARRAY['peak', 'cultural', 'temple', 'forest']::text[],
  'Harishchandragad is one of the most storied hill forts in the Sahyadri (Western Ghats of Maharashtra), combining a trekking challenge with a profound heritage experience. The fort at 1424m is famous for the Konkankada, a nearly 200m vertical overhang cliff from which one can look straight down to the Konkan lowlands far below. The plateau holds the ancient Harishchandreshwar cave temple, a 6th-century Hemadpanthi stone temple carved into the cliff face. Several approach routes range from moderate to very strenuous. The Nali Khind route from Khireshwar involves a narrow rocky notch that requires hands-and-feet scrambling.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Khireshwar","coords":[73.98,19.39],"altitudeM":650},{"name":"Nali Khind","coords":[73.97,19.45],"altitudeM":1200},{"name":"Harishchandragad plateau","coords":[73.97,19.48],"altitudeM":1424}]$json$::jsonb,
  $json$[{"day":1,"from":"Pune/Mumbai","to":"Khireshwar to Harishchandragad summit","distanceKm":10,"elevationM":1424,"notes":"Drive to Khireshwar. Trek via Nali Khind (challenging). Camp at cave temple."},{"day":2,"from":"Summit","to":"Khireshwar / Pune","distanceKm":10,"elevationM":650,"notes":"Explore Konkankada at sunrise. Descend. Drive back."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kalsubai',
  'Kalsubai Peak',
  'India',
  'Maharashtra',
  $json$[73.72,19.6]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.72,19.6],[73.72,19.62],[73.72,19.65],[73.72,19.67]]}$json$::jsonb,
  8,
  600,
  1646,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No permit required. Temple entry free. Nominal parking fees at the base.',
  'Igatpuri',
  'Drive from Mumbai to Bari village via Igatpuri or Ghoti (~170 km, 3 hrs). Shared autos available from Ghoti to Bari. The trek starts from Bari village.',
  ARRAY['The trail has iron ladders in steep sections; check safety of rungs before climbing.', 'Very crowded on weekends; consider weekday visit.', 'Carry sufficient water as only limited shops at the base.']::text[],
  ARRAY['Highest peak in Maharashtra', 'Small Kalsubai Devi temple at the summit', 'Views of Sahyadri range, Arthur Lake, and Bhandardara reservoir', 'Iron ladder sections add adventure']::text[],
  ARRAY['peak', 'temple', 'cultural', 'beginner-friendly']::text[],
  'Kalsubai at 1646m is the highest peak in Maharashtra, known locally as the "Everest of Maharashtra." Despite this title, the trail is accessible and popular, featuring iron ladders on the steeper sections. The summit holds a small temple dedicated to Goddess Kalsubai, drawing both trekkers and pilgrims. The views from the top extend over the Sahyadri range, the Bhandardara reservoir, and on clear days to the distant Pune hills. The trek can be done in 3–4 hours one way, making it a comfortable day trip from Mumbai.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Bari village","coords":[73.72,19.6],"altitudeM":950},{"name":"Ladder section","coords":[73.72,19.65],"altitudeM":1400},{"name":"Kalsubai Summit","coords":[73.72,19.67],"altitudeM":1646}]$json$::jsonb,
  $json$[{"day":1,"from":"Bari village","to":"Summit and return","distanceKm":8,"elevationM":1646,"notes":"Start by 7 AM. Iron ladders in steep sections. Temple visit at summit. Return by noon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'rajmachi',
  'Rajmachi Fort',
  'India',
  'Maharashtra',
  $json$[73.4,18.75]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[73.4,18.75],[73.42,18.77],[73.44,18.79],[73.46,18.82]]}$json$::jsonb,
  15,
  800,
  950,
  2,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'June', 'July', 'August', 'September']::text[],
  'No permit required.',
  'Lonavala',
  'Drive from Pune or Mumbai to Lonavala (~65 km from Pune, 90 km from Mumbai). Take a local share-auto or walk from Lonavala to Udhewadi village (road-head). The trek to Rajmachi starts at Udhewadi.',
  ARRAY['The route via Kondivade from Lonavala is longer but easier.', 'During monsoon the forest is beautiful but very slippery.', 'Basic homestays available in Udhewadi village inside the fort complex.']::text[],
  ARRAY['Twin forts of Shrivardhan and Manaranjan crowning the hilltop', 'Spectacular views of the Sahyadri including Visapur, Lohagad, and Tung forts', 'Udhewadi village, an inhabited settlement inside the fort walls', 'Beautiful waterfall hike accessible during monsoon']::text[],
  ARRAY['cultural', 'forest', 'waterfall', 'beginner-friendly']::text[],
  'Rajmachi Fort consists of twin bastions — Shrivardhan and Manaranjan — perched above Lonavala in the Sahyadri range, with commanding views of the surrounding forts and valleys. The trek from Udhewadi village (accessible by jeep road) is easy and suitable for families. During monsoon the approach through the valley is spectacular with mist and waterfalls. The village of Udhewadi inside the fort complex offers basic homestays with home-cooked Maharashtrian meals. The alternative route from Kondivade via the original forest trail is a more rewarding 15km version. It is a classic first overnight trek for Mumbai and Pune residents.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Lonavala","coords":[73.4,18.75],"altitudeM":625},{"name":"Kondivade / Udhewadi road","coords":[73.44,18.79],"altitudeM":800},{"name":"Rajmachi Fort","coords":[73.46,18.82],"altitudeM":950}]$json$::jsonb,
  $json$[{"day":1,"from":"Lonavala","to":"Rajmachi Fort","distanceKm":15,"elevationM":950,"notes":"Trek through forest via Kondivade route. Overnight homestay at Udhewadi."},{"day":2,"from":"Rajmachi","to":"Lonavala","distanceKm":0,"elevationM":625,"notes":"Explore fort in morning. Drive back to Lonavala or Pune."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'dudhsagar-falls',
  'Dudhsagar Falls Trek',
  'India',
  'Goa / Karnataka border',
  $json$[74.17,15.33]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[74.17,15.33],[74.19,15.35],[74.21,15.37],[74.22,15.38]]}$json$::jsonb,
  14,
  600,
  400,
  1,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'Forest permit required from Bhagwan Mahavir Wildlife Sanctuary. Permits obtained at Mollem National Park office. No solo trekking; must be in group with guide. Fee ?300–400 per person.',
  'Collem (Goa)',
  'Drive from Panaji (Goa) to Collem/Kulem via Ponda (~60 km). Train to Kulem station on Konkan Railway. The trek or jeep safari starts from the forest check-post at Collem.',
  ARRAY['Jeep safaris also available; the trek is restricted to guided groups only.', 'The waterfall base can get extremely crowded during the season.', 'River crossings on the trail can be waist-deep in season.', 'Do not attempt to climb the waterfall rocks; several accidents have occurred.']::text[],
  ARRAY['Dudhsagar ("Sea of Milk") — one of India''s tallest waterfalls at 310m in four tiers', 'Railway bridge above the falls is one of India''s most photographed locations', 'Dense Mhadei Wildlife Sanctuary jungle on the approach trail', 'Pool at the base perfect for a swim']::text[],
  ARRAY['waterfall', 'forest', 'river']::text[],
  'Dudhsagar ("Sea of Milk") at 310m is one of the tallest waterfalls in India and among the most dramatic, with four tiers of white water plunging through the jungle on the Goa-Karnataka border. The trek to the base passes through the dense Mhadei (Bhagwan Mahavir) Wildlife Sanctuary forest, crossing several streams. The iconic railway bridge above the falls features in the Bollywood film Chennai Express, adding to its fame. The base pool, fed by the falls, offers a refreshing swim. The trek is easy but requires a guided permit; jeep safaris also ferry visitors to the base.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kulem check-post","coords":[74.17,15.33],"altitudeM":180},{"name":"Castle Rock junction","coords":[74.19,15.35],"altitudeM":280},{"name":"Dudhsagar Falls base","coords":[74.22,15.38],"altitudeM":150}]$json$::jsonb,
  $json$[{"day":1,"from":"Kulem","to":"Dudhsagar Falls and return","distanceKm":14,"elevationM":400,"notes":"Trek or jeep to base. Swim in pool. Return by afternoon. Check entry timings in advance."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'meesapulimala',
  'Meesapulimala',
  'India',
  'Kerala',
  $json$[77.19,10.1]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.19,10.1],[77.18,10.13],[77.17,10.17],[77.17,10.19]]}$json$::jsonb,
  12,
  900,
  2640,
  2,
  'Hard',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'Forest permit mandatory; restricted entry through Kerala Forest Department. Online booking required. Only 25–50 trekkers allowed per day. Guide mandatory.',
  'Munnar',
  'Drive from Munnar to Rajamala (Eravikulam NP entrance) (~13 km). The Meesapulimala trail starts near Rajamala, separate from the Anamudi tourist circuit.',
  ARRAY['The trek is strenuous with very steep sections; good fitness required.', 'The trail passes through Nilgiri tahr habitat; maintain distance from animals.', 'Closed in monsoon; conditions can be very slippery in damp weather.', 'Permits are strictly limited; book weeks in advance.']::text[],
  ARRAY['Second highest peak in the Western Ghats at 2640m', 'Panoramic views of Tamil Nadu and Kerala hills', 'Nilgiri tahr frequently spotted on the rocky slopes', 'Pristine shola forest and rolling grasslands of Eravikulam']::text[],
  ARRAY['peak', 'forest']::text[],
  'Meesapulimala at 2640m is the second-highest peak in the Western Ghats and one of Kerala''s most challenging day treks. The trail from Rajamala in the Eravikulam National Park passes through rolling shola grasslands, climbing steeply over rocky ridgelines typical of the High Range. The views from the summit extend far into Tamil Nadu on clear days. The route passes through prime Nilgiri tahr habitat, and sightings of this endangered mountain goat are common. The strict entry limit ensures the ecosystem remains undisturbed. This is a physically demanding trek requiring good cardiovascular fitness.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Rajamala","coords":[77.19,10.1],"altitudeM":1800},{"name":"Meesapulimala Ridge","coords":[77.17,10.17],"altitudeM":2400},{"name":"Meesapulimala Summit","coords":[77.17,10.19],"altitudeM":2640}]$json$::jsonb,
  $json$[{"day":1,"from":"Munnar","to":"Rajamala to base camp","distanceKm":6,"elevationM":2200,"notes":"Drive to Rajamala. Trek to base camp in grassland. Overnight camp."},{"day":2,"from":"Base camp","to":"Summit and return to Rajamala","distanceKm":6,"elevationM":2640,"notes":"Summit Meesapulimala. Return and drive to Munnar."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'anamudi',
  'Anamudi Peak Region',
  'India',
  'Kerala',
  $json$[77.08,10.17]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.08,10.17],[77.07,10.2],[77.06,10.22],[77.06,10.25]]}$json$::jsonb,
  10,
  800,
  2695,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'The summit of Anamudi (2695m) is closed to public trekking; it lies within Eravikulam National Park. The park allows trekking in restricted zones near the base. Permits and guide mandatory for authorised trail.',
  'Munnar',
  'Drive from Munnar to Eravikulam National Park entrance at Rajamala (~13 km). Buses available from Munnar to Rajamala.',
  ARRAY['The actual summit of Anamudi is closed to trekkers; access is to the viewing zone only.', 'Do not approach Nilgiri tahr; they are endangered and habituated to humans.', 'Carry sunscreen and a hat; the high grasslands have no shade.']::text[],
  ARRAY['Views toward the highest peak in India south of the Himalaya at 2695m', 'Nilgiri tahr in their natural habitat on the rocky slopes', 'Pristine rolling grasslands of Eravikulam National Park', 'Well-maintained visitor trail with interpretive signage']::text[],
  ARRAY['peak', 'forest']::text[],
  'Anamudi at 2695m is the highest peak in India south of the Himalaya, rising from the heart of Eravikulam National Park near Munnar. The park protects one of the world''s most important populations of Nilgiri tahr, an endangered mountain ungulate. While the summit itself is restricted, the park''s visitor trail provides excellent views toward Anamudi and guaranteed wildlife encounters with tahr on the rocky slopes. The rolling grasslands and shola forests of Eravikulam are part of the UNESCO Nilgiri Biosphere Reserve. This is as much a wildlife experience as a trekking one.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Rajamala NP entrance","coords":[77.08,10.17],"altitudeM":1900},{"name":"Tahr viewing area","coords":[77.07,10.2],"altitudeM":2200},{"name":"Anamudi viewpoint","coords":[77.06,10.25],"altitudeM":2695}]$json$::jsonb,
  $json$[{"day":1,"from":"Munnar","to":"Eravikulam NP and Anamudi viewpoint, return","distanceKm":10,"elevationM":2695,"notes":"Drive to Rajamala. Guided walk on authorised trail. Return to Munnar."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'everest-base-camp',
  'Everest Base Camp',
  'Nepal',
  'Khumbu, Sagarmatha',
  $json$[86.73,27.69]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[86.73,27.69],[86.72,27.72],[86.71,27.76],[86.72,27.85],[86.86,27.99]]}$json$::jsonb,
  130,
  5080,
  5364,
  14,
  'Hard',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Sagarmatha National Park Entry Permit (?30 USD) + TIMS card (?10 USD). Obtain both in Kathmandu or Lukla. Lodge system; camping not required.',
  'Namche Bazaar',
  'Fly from Kathmandu to Lukla (Tenzing-Hillary Airport) on a 30-min mountain flight. Flights prone to cancellation; build in flexibility. Helicopter charter also available.',
  ARRAY['Acclimatise carefully; spend 2 nights in Namche Bazaar and an extra night at Dingboche. Diamox may help.', 'Altitude sickness is a real risk above 3500m; descend immediately if symptoms worsen.', 'Khumbu Icefall (beyond EBC) is not part of the trek; do not attempt without full mountaineering preparation.', 'Flights from Lukla are frequently cancelled; book a flexible return.']::text[],
  ARRAY['Iconic views of Everest, Lhotse, Nuptse, and Ama Dablam', 'Namche Bazaar, the Sherpa capital at 3440m', 'Tengboche monastery (3867m) with Everest as a backdrop', 'Kala Patthar (5545m) for the best above-EBC views of Everest']::text[],
  ARRAY['peak', 'glacier', 'cultural', 'temple', 'snow']::text[],
  'The Everest Base Camp trek is the most iconic mountain trek in the world, leading to the foot of the world''s highest mountain at 5364m in the Khumbu glacier. The 14-day route from Lukla passes through the Sherpa heartland, visiting monasteries, yak pastures, and high-altitude villages that have become a trekking institution. The views of Everest, Lhotse, Nuptse, and the impossibly beautiful Ama Dablam are unmatched. Kala Patthar at 5545m provides a higher viewpoint above EBC with an even more direct line to the Everest summit pyramid. This is the most heavily trafficked high-altitude trail in the Himalaya; go in October–November for cleaner air and stable weather.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Lukla","coords":[86.73,27.69],"altitudeM":2860},{"name":"Namche Bazaar","coords":[86.71,27.76],"altitudeM":3440},{"name":"Tengboche","coords":[86.76,27.84],"altitudeM":3867},{"name":"Dingboche","coords":[86.83,27.9],"altitudeM":4360},{"name":"Everest Base Camp","coords":[86.86,27.99],"altitudeM":5364}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Lukla / Phakding","distanceKm":7,"elevationM":2610,"notes":"Morning flight to Lukla. Trek to Phakding."},{"day":2,"from":"Phakding","to":"Namche Bazaar","distanceKm":11,"elevationM":3440,"notes":"Steep ascent after Hillary Bridge. Enter Sagarmatha NP."},{"day":3,"from":"Namche","to":"Acclimatisation day","distanceKm":5,"elevationM":3800,"notes":"Hike to Everest View Hotel. Rest afternoon."},{"day":4,"from":"Namche","to":"Tengboche","distanceKm":10,"elevationM":3867,"notes":"Trek via Kyangjuma. Views of Ama Dablam."},{"day":5,"from":"Tengboche","to":"Dingboche","distanceKm":11,"elevationM":4360,"notes":"Enter high altitude zone. Views of Island Peak and Lhotse."},{"day":6,"from":"Dingboche","to":"Acclimatisation","distanceKm":5,"elevationM":4700,"notes":"Hike to Nangkartshang for acclimatisation. Rest."},{"day":7,"from":"Dingboche","to":"Lobuche","distanceKm":10,"elevationM":4940,"notes":"Treeline ends. Glacial moraine terrain."},{"day":8,"from":"Lobuche","to":"Gorak Shep / EBC","distanceKm":11,"elevationM":5364,"notes":"Reach EBC. Touch the glacier. Return to Gorak Shep."},{"day":9,"from":"Gorak Shep","to":"Kala Patthar / Pheriche","distanceKm":15,"elevationM":5545,"notes":"Pre-dawn Kala Patthar summit. Descend to Pheriche."},{"day":10,"from":"Pheriche","to":"Namche","distanceKm":18,"elevationM":3440,"notes":"Long descent past Tengboche."},{"day":11,"from":"Namche","to":"Lukla","distanceKm":18,"elevationM":2860,"notes":"Final descent to Lukla."},{"day":12,"from":"Lukla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Morning flight to Kathmandu (weather permitting). Buffer days accounted for."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'gokyo-lakes',
  'Gokyo Lakes',
  'Nepal',
  'Khumbu',
  $json$[86.73,27.69]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[86.73,27.69],[86.71,27.76],[86.68,27.83],[86.68,27.9],[86.68,27.97]]}$json$::jsonb,
  110,
  4750,
  5357,
  12,
  'Hard',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Sagarmatha National Park Permit + TIMS card required. Same as EBC trek.',
  'Namche Bazaar',
  'Fly to Lukla from Kathmandu. Same approach as EBC; branches off at Phortse toward Dole and Gokyo.',
  ARRAY['Gokyo Ri (5357m) is the high point; allow 2 nights at Gokyo (4790m) for acclimatisation.', 'Crossing the Ngozumpa glacier to reach Everest side is for experienced trekkers only.', 'Weather can close in rapidly; always check forecast before Gokyo Ri ascent.']::text[],
  ARRAY['Six turquoise Gokyo lakes in a glacial valley', 'Gokyo Ri (5357m) with arguably the best view of Everest of any trek viewpoint', 'Ngozumpa Glacier, the largest glacier in Nepal', 'Cho Oyu (8188m) reflected in Gokyo Lake']::text[],
  ARRAY['lake', 'glacier', 'peak', 'snow']::text[],
  'The Gokyo Lakes trek in the Khumbu region is a less crowded alternative to Everest Base Camp that many experienced trekkers consider even more beautiful. A chain of six glacially-fed turquoise lakes at 4700–5000m mirrors the surrounding peaks, with Cho Oyu dominating the valley head. Gokyo Ri at 5357m offers what many consider the finest single panoramic view in the Himalaya, with Everest, Lhotse, Makalu, Cho Oyu, and the Ngozumpa Glacier visible simultaneously. The route branches off the EBC trail at Phortse, reducing crowds considerably. The Two-Pass or Three-Pass extensions linking Gokyo with EBC are also popular.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Lukla","coords":[86.73,27.69],"altitudeM":2860},{"name":"Namche Bazaar","coords":[86.71,27.76],"altitudeM":3440},{"name":"Dole","coords":[86.68,27.83],"altitudeM":4038},{"name":"Machhermo","coords":[86.68,27.9],"altitudeM":4470},{"name":"Gokyo","coords":[86.68,27.97],"altitudeM":4790}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Lukla / Phakding","distanceKm":7,"elevationM":2610,"notes":"Fly to Lukla. Trek to Phakding."},{"day":2,"from":"Phakding","to":"Namche","distanceKm":11,"elevationM":3440,"notes":"Enter Sagarmatha NP. Steep ascent."},{"day":3,"from":"Namche","to":"Acclimatise","distanceKm":5,"elevationM":3800,"notes":"Rest day hike."},{"day":4,"from":"Namche","to":"Phortse / Dole","distanceKm":12,"elevationM":4038,"notes":"Branch off toward Gokyo valley."},{"day":5,"from":"Dole","to":"Machhermo","distanceKm":7,"elevationM":4470,"notes":"High altitude trekking. Views open up."},{"day":6,"from":"Machhermo","to":"Gokyo","distanceKm":7,"elevationM":4790,"notes":"Reach Gokyo and 3rd lake."},{"day":7,"from":"Gokyo","to":"Gokyo Ri and 4th/5th lake","distanceKm":10,"elevationM":5357,"notes":"Summit Gokyo Ri at dawn. Explore upper lakes. Rest."},{"day":8,"from":"Gokyo","to":"Namche via Phortse","distanceKm":19,"elevationM":3440,"notes":"Full day descent."},{"day":9,"from":"Namche","to":"Lukla","distanceKm":18,"elevationM":2860,"notes":"Final descent."},{"day":10,"from":"Lukla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Morning flight back. Buffer days accounted for."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'three-passes',
  'Three Passes Trek',
  'Nepal',
  'Khumbu',
  $json$[86.73,27.69]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[86.73,27.69],[86.72,27.76],[86.86,27.99],[86.69,27.94],[86.68,27.97],[86.6,27.92]]}$json$::jsonb,
  170,
  8000,
  5535,
  18,
  'Expert',
  ARRAY['April', 'May', 'October', 'November']::text[],
  'Sagarmatha National Park Permit + TIMS card. Same as EBC.',
  'Namche Bazaar',
  'Fly to Lukla. Same as EBC approach.',
  ARRAY['The highest pass, Kongma La (5535m), is a serious glacier crossing requiring experience with crampons.', 'Build in extra acclimatisation days at Dingboche and Gokyo; altitude sickness risk is very high.', 'The circuit must be done in the right direction (Kongma La first) to allow proper acclimatisation.', 'Minimum 18 days; rushing this trek is dangerous.']::text[],
  ARRAY['Three high passes: Kongma La (5535m), Cho La (5420m), Renjo La (5360m)', 'Combines EBC and Gokyo circuits into one continuous loop', 'Views of Everest, Lhotse, Makalu, Cho Oyu from three distinct directions', 'Full circumnavigation of the Khumbu high country']::text[],
  ARRAY['pass', 'glacier', 'peak', 'snow', 'lake']::text[],
  'The Three Passes Trek is the ultimate Khumbu circuit, linking the Everest Base Camp and Gokyo valleys with three crossings above 5000m. The route covers 170km and involves some of the most demanding high-altitude non-technical trekking in the world. Each pass — Kongma La, Cho La, and Renjo La — provides a different perspective on the Everest massif and the surrounding 8000m giants. The trek demands thorough acclimatisation, good physical fitness, and experience with steep snow/ice terrain. It is an expedition in its own right that rewards trekkers with a 360-degree experience of the Khumbu Himalaya.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Lukla","coords":[86.73,27.69],"altitudeM":2860},{"name":"Namche Bazaar","coords":[86.71,27.76],"altitudeM":3440},{"name":"Everest Base Camp","coords":[86.86,27.99],"altitudeM":5364},{"name":"Cho La","coords":[86.75,27.94],"altitudeM":5420},{"name":"Gokyo","coords":[86.68,27.97],"altitudeM":4790},{"name":"Renjo La","coords":[86.6,27.92],"altitudeM":5360}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Lukla / Phakding","distanceKm":7,"elevationM":2610,"notes":"Fly to Lukla. Trek to Phakding."},{"day":2,"from":"Phakding","to":"Namche","distanceKm":11,"elevationM":3440,"notes":"Enter Sagarmatha NP."},{"day":3,"from":"Namche","to":"Acclimatisation","distanceKm":5,"elevationM":3800,"notes":"Rest day."},{"day":4,"from":"Namche","to":"Dingboche via Tengboche","distanceKm":21,"elevationM":4360,"notes":"Full day trek."},{"day":5,"from":"Dingboche","to":"Acclimatisation","distanceKm":5,"elevationM":4700,"notes":"Rest day."},{"day":6,"from":"Dingboche","to":"Lobuche","distanceKm":10,"elevationM":4940,"notes":"Moraine terrain."},{"day":7,"from":"Lobuche","to":"EBC / Gorak Shep","distanceKm":11,"elevationM":5364,"notes":"Reach EBC."},{"day":8,"from":"Gorak Shep","to":"Kala Patthar / Kongma La / Chhukung","distanceKm":14,"elevationM":5535,"notes":"Summit Kala Patthar, then cross Kongma La."},{"day":9,"from":"Chhukung","to":"Dingboche / Pheriche","distanceKm":10,"elevationM":4260,"notes":"Rest before Cho La."},{"day":10,"from":"Pheriche","to":"Dzongla via Cho La","distanceKm":12,"elevationM":5420,"notes":"Cross Cho La."},{"day":11,"from":"Dzongla","to":"Gokyo","distanceKm":10,"elevationM":4790,"notes":"Reach Gokyo."},{"day":12,"from":"Gokyo","to":"Gokyo Ri / upper lakes","distanceKm":10,"elevationM":5357,"notes":"Summit Gokyo Ri."},{"day":13,"from":"Gokyo","to":"Lungden via Renjo La","distanceKm":15,"elevationM":5360,"notes":"Cross Renjo La."},{"day":14,"from":"Lungden","to":"Thame / Namche","distanceKm":15,"elevationM":3440,"notes":"Descend to valley."},{"day":15,"from":"Namche","to":"Lukla","distanceKm":18,"elevationM":2860,"notes":"Final descent."},{"day":16,"from":"Lukla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Flight back. Buffer days accounted for."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'annapurna-base-camp',
  'Annapurna Base Camp',
  'Nepal',
  'Annapurna',
  $json$[83.78,28.37]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[83.78,28.37],[83.76,28.42],[83.74,28.5],[83.74,28.58],[83.88,28.53]]}$json$::jsonb,
  110,
  3900,
  4130,
  10,
  'Moderate',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'ACAP permit (Annapurna Conservation Area Project, $30 USD) + TIMS card ($10 USD). Obtainable in Pokhara.',
  'Pokhara',
  'Drive or take a bus from Pokhara to Nayapul (~40 km, 1.5 hrs). Alternatively, taxi to Phedi for a slightly different start. Many operators drive to Tikhedhunga to shorten Day 1.',
  ARRAY['The base camp sits in a glacial cirque; rockfall and avalanche possible in spring.', 'Acclimatise well at Deurali or Himalaya Hotel before the final ascent to ABC.', 'The gorge below Himalaya Hotel floods during heavy rain; keep an eye on water levels.', 'Leech alert in lower sections during monsoon.']::text[],
  ARRAY['The Annapurna Sanctuary, a glacial amphitheatre surrounded by 8000m peaks', 'Annapurna I (8091m), Machapuchare (Fishtail, 6993m), Hiunchuli, and Gangapurna', 'Sunrise on Machapuchare from ABC - one of Nepal''s most iconic views', 'Dense rhododendron forests between Ghorepani and Tadapani']::text[],
  ARRAY['peak', 'glacier', 'snow', 'forest']::text[],
  'Annapurna Base Camp at 4130m is set inside the "Annapurna Sanctuary," a glacial cirque ringed by 13 peaks above 6000m including Annapurna I (8091m), the tenth-highest mountain on Earth. The trek from Nayapul passes through lush Modi Khola valley, dense rhododendron forests, and high terraced farmland before entering the inner sanctuary through a narrow gorge. The base camp itself is at the foot of the southern face of Annapurna, one of the most dramatic settings of any trekking destination in Nepal. The trek is accessible to fit beginners and is one of Nepal''s most popular routes.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Nayapul","coords":[83.78,28.37],"altitudeM":1070},{"name":"Ulleri","coords":[83.76,28.42],"altitudeM":1960},{"name":"Ghorepani","coords":[83.7,28.4],"altitudeM":2874},{"name":"Chomrong","coords":[83.75,28.5],"altitudeM":2170},{"name":"Annapurna Base Camp","coords":[83.88,28.53],"altitudeM":4130}]$json$::jsonb,
  $json$[{"day":1,"from":"Pokhara","to":"Nayapul / Tikhedhunga","distanceKm":10,"elevationM":1540,"notes":"Drive to Nayapul. Trek to Tikhedhunga."},{"day":2,"from":"Tikhedhunga","to":"Ghorepani","distanceKm":11,"elevationM":2874,"notes":"Steep stone steps past Ulleri. Dense forest."},{"day":3,"from":"Ghorepani","to":"Poon Hill sunrise + Tadapani","distanceKm":12,"elevationM":2630,"notes":"Pre-dawn Poon Hill summit. Trek to Tadapani."},{"day":4,"from":"Tadapani","to":"Chomrong","distanceKm":10,"elevationM":2170,"notes":"Descent and re-ascent. Views of Annapurna South."},{"day":5,"from":"Chomrong","to":"Himalaya Hotel","distanceKm":11,"elevationM":2900,"notes":"Enter the sanctuary gorge. Bamboo and rhododendron."},{"day":6,"from":"Himalaya Hotel","to":"Annapurna Base Camp","distanceKm":12,"elevationM":4130,"notes":"Final ascent into the sanctuary."},{"day":7,"from":"ABC","to":"Himalaya Hotel","distanceKm":12,"elevationM":2900,"notes":"Sunrise at ABC. Begin descent."},{"day":8,"from":"Himalaya Hotel","to":"Chomrong","distanceKm":11,"elevationM":2170,"notes":"Continue descent."},{"day":9,"from":"Chomrong","to":"Nayapul","distanceKm":21,"elevationM":1070,"notes":"Full descent to road."},{"day":10,"from":"Nayapul","to":"Pokhara","distanceKm":0,"elevationM":820,"notes":"Drive back to Pokhara."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'annapurna-circuit',
  'Annapurna Circuit',
  'Nepal',
  'Annapurna',
  $json$[84.39,28.23]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[84.39,28.23],[84.22,28.35],[83.94,28.68],[83.72,28.82],[83.73,28.78]]}$json$::jsonb,
  160,
  6600,
  5416,
  15,
  'Hard',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'ACAP permit + TIMS card required. Obtainable in Besisahar or Kathmandu/Pokhara.',
  'Besisahar / Pokhara',
  'Drive from Pokhara or Kathmandu to Besisahar (~175 km from Kathmandu, ~75 km from Pokhara). Buses and jeeps available. Most trekkers now start higher at Chame or Dharapani by jeep.',
  ARRAY['Thorong La pass (5416m) must be crossed early in the morning before afternoon storms and wind.', 'The descent from Thorong La to Muktinath (1600m of descent) is very long and demanding.', 'AMS is a risk at Thorong High Camp (4850m) and the pass; acclimatise at Manang for 2 nights.', 'The Mustang/Jomsom side can get very windy in afternoon; plan accordingly.']::text[],
  ARRAY['Thorong La pass (5416m), one of the highest trekking passes in the world', 'Manang valley and Gangapurna glacier viewpoint', 'Muktinath temple complex (3800m) sacred to Hindus and Buddhists', 'Dramatic landscape change from lush subtropical to arid Mustang desert']::text[],
  ARRAY['pass', 'peak', 'cultural', 'temple', 'glacier', 'desert']::text[],
  'The Annapurna Circuit is one of the world''s great trek classics, circumnavigating the entire Annapurna massif over 160km. The route crosses the Thorong La pass at 5416m and traverses one of the most dramatic landscapes in Asia, moving from subtropical river gorges to alpine meadows to the high-desert of Mustang within a single journey. The cultural richness is extraordinary: the Gurung and Thakali villages, Muktinath temple sacred to Hindus and Buddhists alike, and the ancient kingdom of Mustang. While a road now parallels parts of the route, the classic walking circuit remains one of the finest long-distance treks in the world.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Besisahar","coords":[84.39,28.23],"altitudeM":760},{"name":"Chame","coords":[84.22,28.35],"altitudeM":2630},{"name":"Manang","coords":[83.98,28.67],"altitudeM":3500},{"name":"Thorong La","coords":[83.93,28.75],"altitudeM":5416},{"name":"Muktinath","coords":[83.87,28.82],"altitudeM":3800}]$json$::jsonb,
  $json$[{"day":1,"from":"Besisahar","to":"Bahundanda","distanceKm":18,"elevationM":1310,"notes":"Trek or jeep through lower Marshyangdi valley."},{"day":2,"from":"Bahundanda","to":"Jagat","distanceKm":15,"elevationM":1300,"notes":"Narrow gorge section."},{"day":3,"from":"Jagat","to":"Dharapani","distanceKm":15,"elevationM":1960,"notes":"Enter restricted area. Pine forests."},{"day":4,"from":"Dharapani","to":"Chame","distanceKm":15,"elevationM":2630,"notes":"View of Lamjung Himal."},{"day":5,"from":"Chame","to":"Pisang","distanceKm":15,"elevationM":3100,"notes":"Views of Annapurna II and IV."},{"day":6,"from":"Pisang","to":"Manang","distanceKm":15,"elevationM":3500,"notes":"Trek via Upper Pisang for views."},{"day":7,"from":"Manang","to":"Acclimatisation","distanceKm":5,"elevationM":3900,"notes":"Hike to Ice Lake or Gangapurna lake. Rest."},{"day":8,"from":"Manang","to":"Thorong Phedi / High Camp","distanceKm":12,"elevationM":4850,"notes":"Trek to high camp."},{"day":9,"from":"High camp","to":"Muktinath via Thorong La","distanceKm":15,"elevationM":5416,"notes":"Cross the pass. Long descent to Muktinath."},{"day":10,"from":"Muktinath","to":"Marpha","distanceKm":18,"elevationM":2670,"notes":"Descend into Kali Gandaki. Apple orchards of Marpha."},{"day":11,"from":"Marpha","to":"Ghasa","distanceKm":20,"elevationM":2010,"notes":"Descend through windy Kali Gandaki gorge."},{"day":12,"from":"Ghasa","to":"Tatopani","distanceKm":15,"elevationM":1190,"notes":"Hot springs at Tatopani."},{"day":13,"from":"Tatopani","to":"Ghorepani","distanceKm":12,"elevationM":2874,"notes":"Steep ascent."},{"day":14,"from":"Ghorepani","to":"Poon Hill / Nayapul","distanceKm":15,"elevationM":1070,"notes":"Dawn at Poon Hill, then descend to road."},{"day":15,"from":"Nayapul","to":"Pokhara","distanceKm":0,"elevationM":820,"notes":"Drive back to Pokhara."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'poon-hill',
  'Poon Hill / Ghorepani',
  'Nepal',
  'Annapurna',
  $json$[83.78,28.37]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[83.78,28.37],[83.76,28.4],[83.7,28.4],[83.75,28.5],[83.78,28.37]]}$json$::jsonb,
  42,
  2900,
  3210,
  4,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'ACAP permit + TIMS card required.',
  'Pokhara',
  'Drive from Pokhara to Nayapul (~40 km, 1.5 hrs). Trek starts at Nayapul or Tikhedhunga.',
  ARRAY['Very popular trail; can be crowded at Poon Hill viewpoint at sunrise. Arrive early.', 'Ghorepani (2874m) is high enough for cold nights; carry warm sleeping bag.', 'Trail is well-marked with lodges all the way; guides not required.']::text[],
  ARRAY['Poon Hill sunrise: Dhaulagiri, Annapurna I, Annapurna South, Machapuchare all in one frame', 'Rhododendron forests among the most spectacular in Nepal in March–April', 'Comfortable tea house trekking — no tent camping needed', 'Best short scenic trek accessible from Pokhara']::text[],
  ARRAY['peak', 'forest', 'beginner-friendly', 'snow']::text[],
  'Poon Hill at 3210m is the most popular viewpoint in Nepal, offering a sunrise panorama of Dhaulagiri (8167m), Annapurna I (8091m), Annapurna South, and Machapuchare (Fishtail) that is recognised worldwide. The 4-day circuit from Nayapul is the ideal first Nepal trek: comfortable tea houses all the way, well-marked trail, and an elevation gain manageable for most fit walkers. The rhododendron forests above Ulleri and around Ghorepani are among the finest in Nepal, ablaze with red and pink blooms in March and April. This trek is an excellent introduction to the Himalayan trekking experience.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Nayapul","coords":[83.78,28.37],"altitudeM":1070},{"name":"Ulleri","coords":[83.76,28.42],"altitudeM":1960},{"name":"Ghorepani","coords":[83.7,28.4],"altitudeM":2874},{"name":"Poon Hill","coords":[83.69,28.4],"altitudeM":3210}]$json$::jsonb,
  $json$[{"day":1,"from":"Pokhara","to":"Tikhedhunga","distanceKm":12,"elevationM":1540,"notes":"Drive to Nayapul. Trek to Tikhedhunga."},{"day":2,"from":"Tikhedhunga","to":"Ghorepani","distanceKm":11,"elevationM":2874,"notes":"Steep stone steps through rhododendron forest."},{"day":3,"from":"Ghorepani","to":"Poon Hill sunrise / Tadapani","distanceKm":12,"elevationM":2630,"notes":"Pre-dawn Poon Hill. Trek to Tadapani via forest."},{"day":4,"from":"Tadapani","to":"Nayapul / Pokhara","distanceKm":15,"elevationM":1070,"notes":"Descent to Nayapul. Drive to Pokhara."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'mardi-himal',
  'Mardi Himal Trek',
  'Nepal',
  'Annapurna',
  $json$[83.95,28.26]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[83.95,28.26],[83.93,28.3],[83.91,28.35],[83.89,28.42],[83.88,28.46]]}$json$::jsonb,
  35,
  2800,
  4500,
  5,
  'Moderate',
  ARRAY['October', 'November', 'March', 'April', 'May']::text[],
  'ACAP permit + TIMS card. Mardi Himal Base Camp entry fee collected at the register post.',
  'Pokhara',
  'Drive from Pokhara to Kande (~35 km, 1 hr) or take a local bus. Some operators drive to Forest Camp directly by jeep.',
  ARRAY['The high camp at 4500m can get very cold; carry a 4-season sleeping bag.', 'The final section above High Camp to Mardi Himal Base Camp is steep and exposed.', 'Rhododendron forest is very dense; stay on trail to avoid getting lost.']::text[],
  ARRAY['Mardi Himal Base Camp (4500m) with a unique close-up view of Machapuchare (Fishtail)', 'Dense rhododendron forest canopy in full bloom in spring', 'Very few trekkers compared to EBC and ABC routes', 'Views of Annapurna II, III, IV, and Himalchuli']::text[],
  ARRAY['peak', 'glacier', 'forest', 'snow']::text[],
  'Mardi Himal Trek is a relatively new but rapidly growing route in the Annapurna region, offering a close-up view of Machapuchare (Fishtail) and the Mardi Himal glacier from a high camp at 4500m. The trail from Kande climbs through one of the most beautiful rhododendron forests in Nepal before emerging onto the high ridge with views of the Annapurna range. The comparative lack of visitors makes it a refreshing contrast to the crowded ABC and Poon Hill routes. The view of Machapuchare''s twin summit from the high camp is one of the finest in the entire Annapurna region.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kande","coords":[83.95,28.26],"altitudeM":1770},{"name":"Forest Camp","coords":[83.93,28.3],"altitudeM":2520},{"name":"Low Camp","coords":[83.91,28.35],"altitudeM":3050},{"name":"High Camp","coords":[83.89,28.42],"altitudeM":4100},{"name":"Mardi Himal Base Camp","coords":[83.88,28.46],"altitudeM":4500}]$json$::jsonb,
  $json$[{"day":1,"from":"Pokhara","to":"Forest Camp","distanceKm":11,"elevationM":2520,"notes":"Drive to Kande. Trek through dense forest."},{"day":2,"from":"Forest Camp","to":"Low Camp","distanceKm":7,"elevationM":3050,"notes":"Rhododendron forest continues. Views begin."},{"day":3,"from":"Low Camp","to":"High Camp","distanceKm":7,"elevationM":4100,"notes":"Tree line ends. Alpine zone. Spectacular views."},{"day":4,"from":"High Camp","to":"Mardi Himal BC and return to Forest Camp","distanceKm":10,"elevationM":4500,"notes":"Push to base camp. Return to forest camp for descent."},{"day":5,"from":"Forest Camp","to":"Pokhara via Siding","distanceKm":11,"elevationM":1070,"notes":"Descend to Siding village. Drive to Pokhara."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

COMMIT;
