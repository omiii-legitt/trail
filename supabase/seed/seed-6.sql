-- Seed batch 6 / 6 — 9 trails.
-- Idempotent: ON CONFLICT (slug) DO NOTHING.
-- Run schema.sql first; run batches in order seed-1.sql … seed-6.sql
BEGIN;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'langtang-valley',
  'Langtang Valley',
  'Nepal',
  'Langtang',
  $json$[85.36,28.16]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[85.36,28.16],[85.44,28.21],[85.52,28.25],[85.57,28.29],[85.61,28.22]]}$json$::jsonb,
  65,
  3100,
  3870,
  7,
  'Moderate',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Langtang National Park entry permit ($30 USD) + TIMS card ($10 USD). Obtainable in Kathmandu or Syabrubesi.',
  'Syabrubesi',
  'Take a bus from Kathmandu to Syabrubesi (~120 km, 7 hrs via winding road). Local buses run daily from Machhapokhari terminal. Trek starts at Syabrubesi.',
  ARRAY['The 2015 earthquake devastated Langtang village; infrastructure has been rebuilt but trail can be unstable.', 'Altitude at Kyanjin Gompa (3870m) requires care; spend 2 nights for acclimatisation.', 'Cold and windy above Langtang village even in spring; bring warm layers.']::text[],
  ARRAY['Kyanjin Gompa monastery and cheese factory', 'Tserko Ri (4984m), an optional viewpoint above Kyanjin Gompa with panoramic Himalayan views', 'Langtang Lirung (7227m) towering above the valley', 'Rasuwa Gadhi, an ancient trade route between Nepal and Tibet']::text[],
  ARRAY['glacier', 'cultural', 'temple', 'peak', 'forest']::text[],
  'Langtang Valley is Nepal''s closest high-altitude trekking region to Kathmandu, sitting just 32km from the Tibetan border. The valley is known for its yak pastures, Buddhist culture, and the dominant wall of Langtang Lirung at 7227m rising above the valley floor. Kyanjin Gompa at 3870m is the main attraction, with an ancient monastery and a traditional yak-cheese factory. The optional summit of Tserko Ri above the gompa provides a dramatic 360-degree view of the Langtang range. The 2015 earthquake destroyed much of the original Langtang village; the rebuilt village serves as a living memorial to those lost.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Syabrubesi","coords":[85.36,28.16],"altitudeM":1460},{"name":"Lama Hotel","coords":[85.44,28.21],"altitudeM":2380},{"name":"Langtang village","coords":[85.52,28.25],"altitudeM":3430},{"name":"Kyanjin Gompa","coords":[85.57,28.29],"altitudeM":3870}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Syabrubesi","distanceKm":0,"elevationM":1460,"notes":"Drive 7 hrs from Kathmandu. Overnight."},{"day":2,"from":"Syabrubesi","to":"Lama Hotel","distanceKm":11,"elevationM":2380,"notes":"Trek through forest. Steep in sections."},{"day":3,"from":"Lama Hotel","to":"Langtang village","distanceKm":11,"elevationM":3430,"notes":"Valley opens. Views of Langtang Lirung."},{"day":4,"from":"Langtang","to":"Kyanjin Gompa","distanceKm":7,"elevationM":3870,"notes":"Short day. Rest at Kyanjin. Cheese factory visit."},{"day":5,"from":"Kyanjin","to":"Acclimatisation / Tserko Ri","distanceKm":10,"elevationM":4984,"notes":"Optional summit of Tserko Ri. Rest and acclimatise."},{"day":6,"from":"Kyanjin","to":"Lama Hotel","distanceKm":18,"elevationM":2380,"notes":"Begin descent."},{"day":7,"from":"Lama Hotel","to":"Syabrubesi / Kathmandu","distanceKm":11,"elevationM":1460,"notes":"Descend to Syabrubesi. Drive to Kathmandu."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'gosaikunda',
  'Gosaikunda Lakes',
  'Nepal',
  'Langtang',
  $json$[85.3,28.11]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[85.3,28.11],[85.32,28.14],[85.34,28.17],[85.36,28.2],[85.38,28.21]]}$json$::jsonb,
  42,
  2900,
  4380,
  5,
  'Moderate',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Langtang National Park permit + TIMS card. Gosaikunda is a popular Hindu pilgrimage site and free for all to visit.',
  'Dhunche',
  'Drive from Kathmandu to Dhunche (~110 km, 6 hrs). Dhunche is the district headquarters of Rasuwa. Buses available from Kathmandu.',
  ARRAY['The highest lake at 4380m requires careful acclimatisation; spend extra time at Laurebina.', 'During Janai Purnima (August full moon), the route is packed with Hindu pilgrims.', 'The route can be combined with the Helambu circuit for a longer loop.']::text[],
  ARRAY['Sacred Gosaikunda lake (4380m) and its mythological connection to Lord Shiva', 'Views of Langtang Lirung, Ganesh Himal, and Himalchuli', 'Series of 9 glacially-fed lakes in the Gosaikunda basin', 'Alpine scenery above 4000m with minimal crowds']::text[],
  ARRAY['lake', 'cultural', 'temple', 'snow', 'peak']::text[],
  'Gosaikunda is a sacred Hindu lake at 4380m in the Langtang National Park, mentioned in the Shiva Purana as the abode of Lord Shiva. The lake is one of Nepal''s most important pilgrimage sites, drawing thousands of Hindus during the August festival of Janai Purnima. For trekkers, the draw is the high-altitude lake setting, surrounded by snow peaks and fed by several smaller lakes. The approach from Dhunche climbs through rhododendron forests before emerging onto alpine terrain. The route can be continued over the Laurebina La pass (4600m) to Helambu, completing a scenic circuit.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Dhunche","coords":[85.3,28.11],"altitudeM":1950},{"name":"Sing Gompa","coords":[85.32,28.14],"altitudeM":3330},{"name":"Laurebina","coords":[85.34,28.17],"altitudeM":3912},{"name":"Gosaikunda Lake","coords":[85.38,28.21],"altitudeM":4380}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Dhunche","distanceKm":0,"elevationM":1950,"notes":"Drive to Dhunche."},{"day":2,"from":"Dhunche","to":"Sing Gompa","distanceKm":10,"elevationM":3330,"notes":"Steep ascent through rhododendron forest."},{"day":3,"from":"Sing Gompa","to":"Gosaikunda","distanceKm":11,"elevationM":4380,"notes":"Alpine zone. Reach sacred lake. Overnight at tea house."},{"day":4,"from":"Gosaikunda","to":"Dhunche","distanceKm":21,"elevationM":1950,"notes":"Retrace route to Dhunche."},{"day":5,"from":"Dhunche","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Drive back. Buffer day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'manaslu-circuit',
  'Manaslu Circuit',
  'Nepal',
  'Manaslu',
  $json$[84.72,28.43]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[84.72,28.43],[84.63,28.56],[84.52,28.63],[84.4,28.75],[84.17,28.75]]}$json$::jsonb,
  177,
  7000,
  5106,
  14,
  'Hard',
  ARRAY['March', 'April', 'May', 'September', 'October', 'November']::text[],
  'Manaslu Restricted Area Permit ($100 USD/week), Manaslu Conservation Area Project permit ($30 USD), TIMS card, and Annapurna Conservation Area permit for Larke La section. Minimum 2 persons; registered guide mandatory.',
  'Soti Khola / Arughat',
  'Drive from Kathmandu to Soti Khola via Arughat (~180 km, 7 hrs). Bus to Arughat from Kathmandu bus park, then local transport to Soti Khola.',
  ARRAY['Larke La pass (5106m) requires crampons and ice axe in early and late season.', 'The pass day is very long; start before dawn.', 'The Manaslu restricted area means no independent trekking; a licensed guide is mandatory.', 'AMS risk is high on the pass; acclimatise at Samagaun for 2 nights.']::text[],
  ARRAY['Larke La pass (5106m) with views of Manaslu (8163m), the 8th-highest mountain', 'Remote Nubri and Tsum valleys with traditional Tibetan Buddhist culture', 'Birendra Tal glacial lake near Samagaun', 'Very few trekkers compared to Annapurna circuit']::text[],
  ARRAY['pass', 'peak', 'glacier', 'cultural', 'lake', 'snow']::text[],
  'The Manaslu Circuit is a wilder and more remote alternative to the Annapurna Circuit, circling the 8163m Manaslu massif and crossing the challenging Larke La pass at 5106m. The route traverses the Nubri and Tsum valleys, some of the most culturally pristine Tibetan Buddhist regions in Nepal, with ancient monasteries, mani walls, and traditional villages. The mandatory guide and restricted area permits keep numbers far below Annapurna levels. The views of Manaslu''s vast north face from Samagaun and the Larke La are exceptional. The circuit is considered one of the finest trek experiences in Nepal.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Soti Khola","coords":[84.72,28.43],"altitudeM":710},{"name":"Jagat","coords":[84.63,28.56],"altitudeM":1340},{"name":"Deng","coords":[84.52,28.63],"altitudeM":1860},{"name":"Samagaun","coords":[84.4,28.75],"altitudeM":3530},{"name":"Larke La","coords":[84.17,28.75],"altitudeM":5106}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Soti Khola","distanceKm":0,"elevationM":710,"notes":"Drive 7 hrs to Soti Khola."},{"day":2,"from":"Soti Khola","to":"Maccha Khola","distanceKm":12,"elevationM":870,"notes":"Hot tropical forest. Budhi Gandaki river."},{"day":3,"from":"Maccha Khola","to":"Jagat","distanceKm":14,"elevationM":1340,"notes":"Narrow gorge. First villages."},{"day":4,"from":"Jagat","to":"Deng","distanceKm":15,"elevationM":1860,"notes":"Enter restricted area. Tibetan culture begins."},{"day":5,"from":"Deng","to":"Namrung","distanceKm":15,"elevationM":2630,"notes":"Forests and waterfalls."},{"day":6,"from":"Namrung","to":"Samagaun","distanceKm":15,"elevationM":3530,"notes":"First views of Manaslu. Birendra Tal nearby."},{"day":7,"from":"Samagaun","to":"Acclimatisation / Manaslu BC","distanceKm":10,"elevationM":4480,"notes":"Hike to Manaslu BC for acclimatisation. Rest."},{"day":8,"from":"Samagaun","to":"Samdo","distanceKm":10,"elevationM":3860,"notes":"High camp preparations."},{"day":9,"from":"Samdo","to":"Larke Phedi","distanceKm":10,"elevationM":4460,"notes":"Last camp before pass."},{"day":10,"from":"Larke Phedi","to":"Bimthang via Larke La","distanceKm":14,"elevationM":5106,"notes":"Cross the pass. Long day. Descent to Bimthang."},{"day":11,"from":"Bimthang","to":"Tilje","distanceKm":15,"elevationM":2300,"notes":"Rapid descent."},{"day":12,"from":"Tilje","to":"Dharapani","distanceKm":15,"elevationM":1860,"notes":"Join Annapurna Circuit road."},{"day":13,"from":"Dharapani","to":"Besisahar","distanceKm":0,"elevationM":760,"notes":"Jeep/bus to Besisahar."},{"day":14,"from":"Besisahar","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Drive back to Kathmandu."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tsum-valley',
  'Tsum Valley',
  'Nepal',
  'Manaslu / Gorkha',
  $json$[84.72,28.43]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[84.72,28.43],[84.65,28.5],[84.6,28.6],[84.55,28.72],[84.5,28.83]]}$json$::jsonb,
  150,
  5500,
  3700,
  16,
  'Moderate',
  ARRAY['March', 'April', 'May', 'September', 'October', 'November']::text[],
  'Restricted Area Permit required (same as Manaslu). Tsum Valley additional special restricted area permit required. Minimum 2 persons; guide mandatory.',
  'Soti Khola',
  'Drive from Kathmandu to Soti Khola via Arughat (~180 km). Same approach as Manaslu Circuit, branching into Tsum at Lokpa.',
  ARRAY['Tsum Valley is at a relatively lower altitude (max 3700m) but the journey is long.', 'Very limited medical facilities in Tsum; carry a comprehensive first-aid kit.', 'Permits are strictly enforced; carry all documents.']::text[],
  ARRAY['The hidden "Hidden Valley of Happiness" — one of the most culturally pristine Tibetan regions', 'Mu Gompa (3700m), the highest monastery in the valley', 'Ancient Mani Rimdu festival traditions', 'Views of Ganesh Himal, Sringi Himal, and Boudha Himal']::text[],
  ARRAY['cultural', 'temple', 'forest', 'river', 'glacier']::text[],
  'Tsum Valley is a hidden Himalayan valley in the Manaslu region, so isolated that its traditional Tibetan Buddhist culture has remained largely unchanged for centuries. Known as "Tsum" (meaning "vivid" in Tibetan), the valley is a beyul — a hidden sacred land described in Tibetan Buddhist scriptures. The route follows the same approach as the Manaslu Circuit before branching north to Tsum, passing ancient monasteries, chortens, and mani walls. Mu Gompa at 3700m is the valley''s spiritual heart. With fewer than 3000 visitors per year, Tsum offers the most authentic cultural immersion of any accessible Nepal trek.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Soti Khola","coords":[84.72,28.43],"altitudeM":710},{"name":"Lokpa","coords":[84.6,28.6],"altitudeM":2040},{"name":"Chumling","coords":[84.55,28.72],"altitudeM":2386},{"name":"Nile village","coords":[84.52,28.8],"altitudeM":3361},{"name":"Mu Gompa","coords":[84.5,28.83],"altitudeM":3700}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Arughat/Soti Khola","distanceKm":0,"elevationM":710,"notes":"Drive day."},{"day":2,"from":"Soti Khola","to":"Maccha Khola","distanceKm":12,"elevationM":870,"notes":"Tropical forest. Budhi Gandaki."},{"day":3,"from":"Maccha Khola","to":"Jagat","distanceKm":14,"elevationM":1340,"notes":"Enter Manaslu approach."},{"day":4,"from":"Jagat","to":"Lokpa","distanceKm":10,"elevationM":2040,"notes":"Branch off for Tsum valley."},{"day":5,"from":"Lokpa","to":"Chumling","distanceKm":10,"elevationM":2386,"notes":"First Tsum valley village."},{"day":6,"from":"Chumling","to":"Chokhangparo","distanceKm":10,"elevationM":3031,"notes":"Deep valley walking."},{"day":7,"from":"Chokhangparo","to":"Nile","distanceKm":10,"elevationM":3361,"notes":"Sacred sites and prayer flags."},{"day":8,"from":"Nile","to":"Mu Gompa","distanceKm":7,"elevationM":3700,"notes":"Highest monastery. Rest and explore."},{"day":9,"from":"Mu Gompa","to":"Rachen Gompa","distanceKm":7,"elevationM":3200,"notes":"Visit nunnery."},{"day":10,"from":"Rachen","to":"Chumling","distanceKm":15,"elevationM":2386,"notes":"Begin return."},{"day":11,"from":"Chumling","to":"Lokpa/Jagat","distanceKm":14,"elevationM":1340,"notes":"Continue descent."},{"day":12,"from":"Jagat","to":"Soti Khola","distanceKm":26,"elevationM":710,"notes":"Long descent to road head."},{"day":13,"from":"Soti Khola","to":"Arughat/Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Drive back. Buffer days accounted for."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'upper-mustang',
  'Upper Mustang',
  'Nepal',
  'Mustang',
  $json$[83.73,28.78]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[83.73,28.78],[83.72,28.9],[83.72,29],[83.73,29.1],[83.75,29.18]]}$json$::jsonb,
  190,
  4000,
  3840,
  14,
  'Moderate',
  ARRAY['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October']::text[],
  'Upper Mustang Restricted Area Permit ($500 USD for 10 days, $50/extra day). ACAP permit and TIMS card also required. Guide and agency mandatory.',
  'Jomsom',
  'Fly from Pokhara to Jomsom (25-min flight) or drive via Prithvi and Beni (~220 km, 8 hrs). Trek starts at Kagbeni (accessible from Jomsom by road/walk).',
  ARRAY['Very dry and windy; sun and wind protection critical.', 'The $500 permit makes this one of Nepal''s most expensive treks; book through a registered agency.', 'The road to Lo Manthang is passable by jeep; most trekkers still walk for the full experience.']::text[],
  ARRAY['Lo Manthang, the ancient walled capital of the Kingdom of Mustang', 'Dramatic eroded red-and-white cliff formations unique in Nepal', 'Chosar caves — ancient artificial cave dwellings carved into cliff faces', 'Tibetan Buddhist culture almost completely untouched by outside influence']::text[],
  ARRAY['cultural', 'desert', 'temple', 'pass', 'cultural']::text[],
  'Upper Mustang is the last remaining forbidden Himalayan kingdom, a high-altitude desert enclosed by the rain shadow of the Annapurna and Dhaulagiri ranges. The ancient walled city of Lo Manthang, capital of the Mustang kingdom, sits at 3840m in a landscape of eroded ochre cliffs and prayer flags that feels entirely Tibetan. The region only opened to foreigners in 1992 and still requires a special permit costing $500 USD. The cultural richness — ancient cave monasteries, traditional Thakali and Lo-pa culture, and medieval architecture — is unmatched in Nepal. The trek is accessible to fit walkers despite the altitude, with minimal technical terrain.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Jomsom","coords":[83.73,28.78],"altitudeM":2720},{"name":"Kagbeni","coords":[83.78,28.83],"altitudeM":2800},{"name":"Chele","coords":[83.76,28.94],"altitudeM":3050},{"name":"Ghami","coords":[83.77,29.09],"altitudeM":3520},{"name":"Lo Manthang","coords":[83.97,29.18],"altitudeM":3840}]$json$::jsonb,
  $json$[{"day":1,"from":"Pokhara","to":"Jomsom","distanceKm":0,"elevationM":2720,"notes":"Fly or drive to Jomsom. Overnight."},{"day":2,"from":"Jomsom","to":"Kagbeni","distanceKm":10,"elevationM":2800,"notes":"Cross into restricted area at Kagbeni. Permit checked."},{"day":3,"from":"Kagbeni","to":"Chele","distanceKm":15,"elevationM":3050,"notes":"Red cliffs and narrow gorge."},{"day":4,"from":"Chele","to":"Syangboche","distanceKm":15,"elevationM":3800,"notes":"High point of day trek. Views."},{"day":5,"from":"Syangboche","to":"Ghami","distanceKm":15,"elevationM":3520,"notes":"Cave monasteries visible."},{"day":6,"from":"Ghami","to":"Tsarang","distanceKm":15,"elevationM":3620,"notes":"Ancient dzong (fortress)."},{"day":7,"from":"Tsarang","to":"Lo Manthang","distanceKm":10,"elevationM":3840,"notes":"Enter the walled city. Explore Lo Manthang."},{"day":8,"from":"Lo Manthang","to":"Exploration day","distanceKm":10,"elevationM":3900,"notes":"Day hike to Chosar caves or Namgyal Gompa."},{"day":9,"from":"Lo Manthang","to":"Drakmar","distanceKm":15,"elevationM":3810,"notes":"Begin return via different route."},{"day":10,"from":"Drakmar","to":"Ghiling","distanceKm":15,"elevationM":3570,"notes":"Red cliffs and barren plateau."},{"day":11,"from":"Ghiling","to":"Kagbeni","distanceKm":20,"elevationM":2800,"notes":"Long descent."},{"day":12,"from":"Kagbeni","to":"Jomsom","distanceKm":10,"elevationM":2720,"notes":"Return to Jomsom."},{"day":13,"from":"Jomsom","to":"Pokhara","distanceKm":0,"elevationM":820,"notes":"Fly back to Pokhara."},{"day":14,"from":"Pokhara","to":"Buffer day","distanceKm":0,"elevationM":820,"notes":"Contingency for flight cancellations."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kanchenjunga-base-camp',
  'Kanchenjunga Base Camp',
  'Nepal',
  'Taplejung',
  $json$[87.67,27.35]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[87.67,27.35],[87.73,27.5],[87.79,27.65],[87.83,27.78],[87.87,27.9]]}$json$::jsonb,
  200,
  6300,
  5143,
  18,
  'Expert',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Kanchenjunga Conservation Area permit ($30 USD) + Restricted Area Permit ($10/week) + TIMS card. Guide mandatory; minimum 2 persons.',
  'Taplejung',
  'Fly from Kathmandu to Taplejung (1 hr) or Suketar. Alternatively drive to Phidim or Ilam and connect by local bus to Taplejung. The route is very remote; flying is strongly recommended.',
  ARRAY['The trek is extremely remote with no rescue infrastructure beyond basic teahouses.', 'The route visits both north (Pangpema) and south (Oktang) base camps; each requires significant altitude gain.', 'AMS is a serious risk at base camps above 5000m; acclimatise at Tseram for 2 nights.', 'Build in 2–3 buffer days for weather and trail conditions.']::text[],
  ARRAY['Views of Kanchenjunga (8586m), the world''s 3rd-highest mountain, from both base camps', 'Completely remote and pristine wilderness with very few trekkers', 'Ramche glacier and Pangpema (north BC at 5143m)', 'Yalung glacier and Oktang (south BC at 4750m)']::text[],
  ARRAY['peak', 'glacier', 'snow', 'pass', 'lake']::text[],
  'The Kanchenjunga Base Camp trek is one of Nepal''s most remote and demanding long-distance treks, visiting the northern (Pangpema, 5143m) and southern (Oktang, 4750m) base camps of the world''s third-highest peak. The 18-day route begins in the remote Taplejung district and traverses pristine forest, alpine meadows, and glaciated high terrain in complete isolation. The scenery is on par with Everest and Annapurna but sees only a fraction of the visitors. The mandatory guide-and-agency requirement preserves the experience. Few treks in Nepal match this one for the combination of wilderness, altitude, and cultural remoteness.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Taplejung","coords":[87.67,27.35],"altitudeM":1820},{"name":"Chirwa","coords":[87.73,27.5],"altitudeM":1270},{"name":"Ghunsa","coords":[87.79,27.65],"altitudeM":3595},{"name":"Khambachen","coords":[87.83,27.78],"altitudeM":4050},{"name":"Pangpema (North BC)","coords":[87.87,27.9],"altitudeM":5143}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Taplejung","distanceKm":0,"elevationM":1820,"notes":"Fly to Taplejung or Suketar."},{"day":2,"from":"Taplejung","to":"Chirwa","distanceKm":15,"elevationM":1270,"notes":"Descend to Tamur river. Hot valley."},{"day":3,"from":"Chirwa","to":"Sekathum","distanceKm":15,"elevationM":1660,"notes":"Subtropical forest."},{"day":4,"from":"Sekathum","to":"Amjilosa","distanceKm":15,"elevationM":2490,"notes":"Steep ascent."},{"day":5,"from":"Amjilosa","to":"Gyabla","distanceKm":10,"elevationM":2730,"notes":"Dense forests."},{"day":6,"from":"Gyabla","to":"Ghunsa","distanceKm":10,"elevationM":3595,"notes":"Enter Tibetan-influenced zone."},{"day":7,"from":"Ghunsa","to":"Acclimatisation","distanceKm":5,"elevationM":3900,"notes":"Rest day hike."},{"day":8,"from":"Ghunsa","to":"Khambachen","distanceKm":12,"elevationM":4050,"notes":"First glacier views."},{"day":9,"from":"Khambachen","to":"Acclimatisation","distanceKm":5,"elevationM":4350,"notes":"Rest day."},{"day":10,"from":"Khambachen","to":"Pangpema (North BC)","distanceKm":14,"elevationM":5143,"notes":"Summit view day. Kanchenjunga north face."},{"day":11,"from":"Pangpema","to":"Ghunsa","distanceKm":26,"elevationM":3595,"notes":"Long return descent."},{"day":12,"from":"Ghunsa","to":"Sele La / Tseram","distanceKm":15,"elevationM":3870,"notes":"Cross Sele La to reach south side."},{"day":13,"from":"Tseram","to":"Acclimatisation","distanceKm":5,"elevationM":4000,"notes":"Rest day."},{"day":14,"from":"Tseram","to":"Oktang (South BC)","distanceKm":10,"elevationM":4750,"notes":"Yalung glacier viewpoint. Kanchenjunga south face."},{"day":15,"from":"Oktang","to":"Tseram","distanceKm":10,"elevationM":3870,"notes":"Return to Tseram."},{"day":16,"from":"Tseram","to":"Taplejung","distanceKm":30,"elevationM":1820,"notes":"Long descent."},{"day":17,"from":"Taplejung","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Fly back."},{"day":18,"from":"Kathmandu","to":"Buffer","distanceKm":0,"elevationM":1400,"notes":"Buffer day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'upper-dolpo',
  'Upper Dolpo',
  'Nepal',
  'Dolpo',
  $json$[82.95,29]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[82.95,29],[83,29.06],[83.08,29.12],[83.15,29.2],[83.22,29.3]]}$json$::jsonb,
  180,
  7000,
  5190,
  20,
  'Expert',
  ARRAY['June', 'July', 'August', 'September']::text[],
  'Upper Dolpo Restricted Area Permit ($500 USD for 10 days, $50/extra day). Lower Dolpo only requires $30 USD. Shey Phoksundo National Park permit. Guide mandatory.',
  'Juphal',
  'Fly from Nepalgunj to Juphal (Dolpo airport, 40-min flight). Nepalgunj accessible by daily flights from Kathmandu. The only practical access to this remote region.',
  ARRAY['Upper Dolpo has no rescue infrastructure; a satellite phone or personal locator beacon is essential.', 'The monsoon is the only viable season (Jun–Sep) due to rain shadow; trail conditions can still be demanding.', 'Multi-pass crossing at 5000m+ requires crampons and experience with high-altitude snow.', 'Minimum 20 days with zero shortcuts; this is a true expedition.']::text[],
  ARRAY['Shey Phoksundo Lake (3611m), the deepest lake in Nepal, with turquoise waters', 'Shey Gompa (Crystal Mountain) monastery', 'Most remote and unchanged Bon and Tibetan Buddhist culture in Nepal', 'Peter Matthiessen''s "The Snow Leopard" immortalised this landscape']::text[],
  ARRAY['lake', 'glacier', 'pass', 'cultural', 'temple', 'desert', 'snow']::text[],
  'Upper Dolpo is the most remote and arguably the most spectacular trekking destination in Nepal, immortalised in Peter Matthiessen''s classic book "The Snow Leopard." The region sits north of the Dhaulagiri range in the deep rain shadow of the Himalaya, creating a Tibetan plateau environment within Nepal. Shey Phoksundo, the deepest lake in Nepal at 145m depth, is a jewel of turquoise water in a landscape of red cliffs. The ancient Shey Gompa Crystal Mountain monastery has been a Buddhist pilgrimage site for centuries. The trek crosses multiple high passes including Kang La (5360m) and Saldang La (5190m) in a 20-day wilderness expedition.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Juphal","coords":[82.95,29],"altitudeM":2470},{"name":"Phoksundo Lake","coords":[83,29.06],"altitudeM":3611},{"name":"Shey Gompa","coords":[83.08,29.12],"altitudeM":4200},{"name":"Saldang","coords":[83.15,29.2],"altitudeM":3980},{"name":"Saldang La","coords":[83.22,29.3],"altitudeM":5190}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Nepalgunj","distanceKm":0,"elevationM":150,"notes":"Fly to Nepalgunj."},{"day":2,"from":"Nepalgunj","to":"Juphal","distanceKm":0,"elevationM":2470,"notes":"Fly to Juphal. Trek to Dunai."},{"day":3,"from":"Dunai","to":"Ankhe","distanceKm":15,"elevationM":2550,"notes":"Trek through Dolpo foothills."},{"day":4,"from":"Ankhe","to":"Phoksundo Lake","distanceKm":15,"elevationM":3611,"notes":"Arrive at Phoksundo. Explore."},{"day":5,"from":"Phoksundo","to":"Acclimatisation","distanceKm":5,"elevationM":3800,"notes":"Rest day."},{"day":6,"from":"Phoksundo","to":"Phoksundo Khola camp","distanceKm":15,"elevationM":4000,"notes":"Head north toward Shey."},{"day":7,"from":"Camp","to":"Shey Gompa","distanceKm":15,"elevationM":4200,"notes":"Reach Crystal Mountain monastery."},{"day":8,"from":"Shey","to":"Exploration/acclimatisation","distanceKm":5,"elevationM":4400,"notes":"Visit Shey La for views."},{"day":9,"from":"Shey","to":"Namgung","distanceKm":15,"elevationM":4000,"notes":"Trek toward Saldang."},{"day":10,"from":"Namgung","to":"Saldang","distanceKm":15,"elevationM":3980,"notes":"Reach Saldang village."},{"day":11,"from":"Saldang","to":"Camp below Saldang La","distanceKm":10,"elevationM":4700,"notes":"High camp."},{"day":12,"from":"Camp","to":"Cross Saldang La to lower camp","distanceKm":12,"elevationM":5190,"notes":"Cross high pass."},{"day":13,"from":"Lower camp","to":"Phoksundo area","distanceKm":15,"elevationM":3600,"notes":"Descent."},{"day":14,"from":"Phoksundo","to":"Return to Juphal area","distanceKm":30,"elevationM":2470,"notes":"Two-day return walk begins."},{"day":18,"from":"Juphal","to":"Nepalgunj / Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Fly out. Buffer days accounted for."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'rara-lake',
  'Rara Lake',
  'Nepal',
  'Mugu',
  $json$[82.18,29.27]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[82.18,29.27],[82.12,29.33],[82.07,29.4],[82.01,29.5],[82.08,29.52]]}$json$::jsonb,
  112,
  2800,
  2990,
  7,
  'Moderate',
  ARRAY['March', 'April', 'May', 'October', 'November']::text[],
  'Rara National Park permit ($30 USD) + TIMS card. No special restricted area permit needed for most of the route.',
  'Jumla',
  'Fly from Kathmandu or Nepalgunj to Jumla (~50 min). Jumla is remote; the flight is the only practical access. Trek starts from Jumla.',
  ARRAY['Jumla is at 2370m; altitude is not extreme but acclimatise before trekking if flying from low altitude.', 'The trail is relatively straightforward but remote; carry sufficient food supplies from Jumla.', 'Red pandas inhabit the forests around Rara; fantastic wildlife watching opportunity.']::text[],
  ARRAY['Rara Lake (2990m), Nepal''s largest lake, famous for its extraordinary changing colours', 'Red pandas, Himalayan black bears, and snow leopards in the national park', 'Complete isolation and pristine wilderness', 'Apple orchards of Jumla and traditional Magar/Chhetri villages']::text[],
  ARRAY['lake', 'forest', 'snow']::text[],
  'Rara Lake at 2990m is Nepal''s largest and most beautiful lake, set in the high-altitude Rara National Park in the remote Mugu district of northwestern Nepal. The lake is famous for its extraordinary colour shifts — from deep blue to turquoise to emerald green — depending on light and season. The national park protects one of Nepal''s last red panda populations along with Himalayan black bears and the occasional snow leopard. The trek from Jumla is the classic approach, crossing several ridges through apple orchards and rhododendron forests. The region sees very few trekkers, offering a genuinely off-the-beaten-path experience.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Jumla","coords":[82.18,29.27],"altitudeM":2370},{"name":"Khalanga","coords":[82.12,29.33],"altitudeM":2900},{"name":"Ghurchi Lagna","coords":[82.07,29.4],"altitudeM":3450},{"name":"Rara Lake","coords":[82.08,29.52],"altitudeM":2990}]$json$::jsonb,
  $json$[{"day":1,"from":"Kathmandu","to":"Jumla","distanceKm":0,"elevationM":2370,"notes":"Fly to Jumla. Overnight."},{"day":2,"from":"Jumla","to":"Khalanga Lagna","distanceKm":16,"elevationM":2900,"notes":"Trek through forest and farmland."},{"day":3,"from":"Khalanga","to":"Ghurchi Lagna camp","distanceKm":15,"elevationM":3450,"notes":"Reach ridge with views."},{"day":4,"from":"Ghurchi","to":"Rara Lake","distanceKm":15,"elevationM":2990,"notes":"Descend to lake. Explore shore."},{"day":5,"from":"Rara","to":"Exploration day","distanceKm":10,"elevationM":2990,"notes":"Circumnavigate lake. Wildlife watching."},{"day":6,"from":"Rara","to":"Jumla","distanceKm":30,"elevationM":2370,"notes":"Return via different trail."},{"day":7,"from":"Jumla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Fly back."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'khopra-danda',
  'Khopra Danda',
  'Nepal',
  'Annapurna',
  $json$[83.78,28.37]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[83.78,28.37],[83.74,28.4],[83.72,28.36],[83.69,28.32],[83.68,28.28]]}$json$::jsonb,
  55,
  3400,
  3660,
  6,
  'Moderate',
  ARRAY['October', 'November', 'March', 'April', 'May']::text[],
  'ACAP permit + TIMS card. Community-managed trail; small trail maintenance fee collected at Khopra camp.',
  'Pokhara',
  'Drive from Pokhara to Nayapul (~40 km). Same approach as ABC and Poon Hill. Trek branches at Ghorepani toward Bayeli Kharka.',
  ARRAY['The Khopra Ridge is exposed; cold and windy above 3000m.', 'The optional Khayer Lake (4500m) extension requires crampons in spring when snow-covered.', 'Very few tea houses on the Khopra side; carry extra food for the ridge section.']::text[],
  ARRAY['Khopra Danda ridge with views of Dhaulagiri, Annapurna South, and Nilgiri', 'Khayer Lake (4500m) — an optional and very rewarding high-altitude lake extension', 'Very few trekkers; authentic village homestay culture', 'Superb sunset and sunrise views from the ridge']::text[],
  ARRAY['peak', 'lake', 'snow', 'forest']::text[],
  'Khopra Danda (also written Kopra Ridge) is a newer trek in the Annapurna region that offers superb Himalayan views from a high ridge at 3660m with far fewer crowds than the classic Poon Hill and ABC routes. The trail from Ghorepani heads south to the Khopra ridge, with continuous views of Dhaulagiri, Annapurna South, Nilgiri, and Hiunchuli. The ridge supports a community lodge that shares revenue with local villages. The optional extension to Khayer Lake at 4500m — a high glacial lake below the flanks of Annapurna South — is one of the finest high-altitude lake experiences in the Annapurna region.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Nayapul","coords":[83.78,28.37],"altitudeM":1070},{"name":"Ghorepani","coords":[83.7,28.4],"altitudeM":2874},{"name":"Bayeli Kharka","coords":[83.68,28.35],"altitudeM":3100},{"name":"Khopra Danda","coords":[83.68,28.28],"altitudeM":3660}]$json$::jsonb,
  $json$[{"day":1,"from":"Pokhara","to":"Nayapul / Tikhedhunga","distanceKm":12,"elevationM":1540,"notes":"Drive to Nayapul. Trek to Tikhedhunga."},{"day":2,"from":"Tikhedhunga","to":"Ghorepani","distanceKm":11,"elevationM":2874,"notes":"Stone staircase through rhododendron forest."},{"day":3,"from":"Ghorepani","to":"Bayeli Kharka","distanceKm":10,"elevationM":3100,"notes":"Branch south toward Khopra. Views of Dhaulagiri."},{"day":4,"from":"Bayeli","to":"Khopra Danda","distanceKm":10,"elevationM":3660,"notes":"Reach ridge. Spectacular panorama."},{"day":5,"from":"Khopra","to":"Swanta village","distanceKm":15,"elevationM":1980,"notes":"Descent to warm Swanta valley."},{"day":6,"from":"Swanta","to":"Nayapul / Pokhara","distanceKm":7,"elevationM":1070,"notes":"Trek to road. Drive to Pokhara."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

COMMIT;
