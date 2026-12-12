-- Seed batch 4 / 6 — 20 trails.
-- Idempotent: ON CONFLICT (slug) DO NOTHING.
-- Run schema.sql first; run batches in order seed-1.sql … seed-6.sql
BEGIN;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'valley-of-flowers',
  'Valley of Flowers',
  'India',
  'Uttarakhand',
  $json$[79.56,30.57]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.56,30.57],[79.6,30.62],[79.65,30.68],[79.68,30.72],[79.7,30.76]]}$json$::jsonb,
  38,
  1800,
  3658,
  6,
  'Moderate',
  ARRAY['July', 'August', 'September']::text[],
  'Entry permit required at Ghangaria; issued by Nanda Devi National Park. Fee ₹150/day for Indians, ₹600/day for foreigners. Valley is closed Oct–May.',
  'Joshimath',
  'Drive from Rishikesh or Haridwar to Govindghat (~250 km). Helicopter service available from Phata/Sirsi to Ghangaria. Trek or take ponies from Govindghat to Ghangaria (13 km).',
  ARRAY['The valley gets very slippery in rain; wear grippy trekking shoes.', 'Do not pluck or damage any flowers; it is a UNESCO World Heritage Site.', 'Leeches are common during monsoon; use salt or repellent.', 'Mobile connectivity is very limited beyond Ghangaria.']::text[],
  ARRAY['UNESCO World Heritage Site with over 300 species of alpine flowers', 'Spectacular views of Nilgiri Parbat (6474m)', 'Bhyundar Ganga stream flowing through the valley', 'High possibility of spotting snow leopard, Himalayan black bear, and musk deer']::text[],
  ARRAY['lake', 'waterfall', 'forest', 'cultural']::text[],
  'The Valley of Flowers in Uttarakhand is a UNESCO World Heritage Site renowned for its meadows of endemic alpine flowers stretching beneath permanent snow-capped peaks. Blooming between July and September, the valley transforms into a carpet of primulas, poppies, daisies, and over 300 other species. The trek from Govindghat to Ghangaria serves as the base for both the Valley of Flowers and Hemkund Sahib, making it a spiritually and naturally rich journey. The valley was first documented by British mountaineer Frank Smythe in 1931 and has captivated botanists and trekkers ever since.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Govindghat","coords":[79.56,30.57],"altitudeM":1829},{"name":"Pulna","coords":[79.6,30.62],"altitudeM":2088},{"name":"Ghangaria","coords":[79.65,30.68],"altitudeM":3048},{"name":"Valley of Flowers entrance","coords":[79.68,30.72],"altitudeM":3352},{"name":"Valley upper end","coords":[79.7,30.76],"altitudeM":3658}]$json$::jsonb,
  $json$[{"day":1,"from":"Rishikesh/Haridwar","to":"Govindghat","distanceKm":0,"elevationM":1829,"notes":"Drive day (~250 km). Overnight stay at Govindghat."},{"day":2,"from":"Govindghat","to":"Ghangaria","distanceKm":13,"elevationM":3048,"notes":"Well-maintained trail alongside Pushpavati river. Ponies and porters available."},{"day":3,"from":"Ghangaria","to":"Valley of Flowers and back","distanceKm":8,"elevationM":3658,"notes":"Day hike into the valley. Explore upper sections. Return to Ghangaria."},{"day":4,"from":"Ghangaria","to":"Hemkund Sahib and back","distanceKm":6,"elevationM":4329,"notes":"Side trip to Hemkund Sahib Gurudwara. Steep but rewarding. Return to Ghangaria."},{"day":5,"from":"Ghangaria","to":"Govindghat","distanceKm":13,"elevationM":1829,"notes":"Retrace route back down. Afternoon rest at Govindghat."},{"day":6,"from":"Govindghat","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back. Buffer day for weather or transport delays."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'hemkund-sahib',
  'Hemkund Sahib',
  'India',
  'Uttarakhand',
  $json$[79.56,30.57]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.56,30.57],[79.6,30.62],[79.65,30.68],[79.66,30.74],[79.67,30.78]]}$json$::jsonb,
  19,
  1800,
  4329,
  2,
  'Moderate',
  ARRAY['June', 'July', 'August', 'September', 'October']::text[],
  'No permit required for the gurudwara. Overnight camping near Hemkund requires Nanda Devi NP permit (same as Valley of Flowers).',
  'Joshimath',
  'Drive to Govindghat from Rishikesh (~250 km) or Haridwar. Trek or take a pony to Ghangaria (13 km), then continue up to Hemkund Sahib (6 km).',
  ARRAY['The route from Ghangaria to Hemkund is very steep; take regular breaks.', 'Altitude sickness can affect first-time trekkers at 4329m; descend immediately if headache persists.', 'The gurudwara provides free langar (community meal) to all visitors.', 'Route is open only June–October; closed in winter due to heavy snow.']::text[],
  ARRAY['Sacred Sikh gurudwara at the shore of a glacial lake at 4329m', 'Lake surrounded by seven snow-covered peaks', 'Lakshmana temple near the gurudwara', 'Views of Nilgiri Parbat from the lake shore']::text[],
  ARRAY['lake', 'cultural', 'temple', 'snow']::text[],
  'Hemkund Sahib is one of the highest Sikh pilgrimage sites in the world, situated at 4329m beside a glacial lake ringed by seven Himalayan peaks. The gurudwara, mentioned in the Sikh scripture Dasam Granth, draws hundreds of thousands of pilgrims each season. The trek from Ghangaria is steep but short, passing through meadows of wildflowers and streams. The lake itself is stunning in clear weather, with reflections of snow peaks on its still surface. The site also holds a Lakshmana temple, adding to its spiritual significance.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Govindghat","coords":[79.56,30.57],"altitudeM":1829},{"name":"Pulna","coords":[79.6,30.62],"altitudeM":2088},{"name":"Ghangaria","coords":[79.65,30.68],"altitudeM":3048},{"name":"Hemkund Sahib","coords":[79.67,30.78],"altitudeM":4329}]$json$::jsonb,
  $json$[{"day":1,"from":"Govindghat","to":"Ghangaria","distanceKm":13,"elevationM":3048,"notes":"Trek or pony ride along Pushpavati river. Overnight at Ghangaria dharmshala or tent."},{"day":2,"from":"Ghangaria","to":"Hemkund Sahib and back to Govindghat","distanceKm":6,"elevationM":4329,"notes":"Early start for Hemkund. Visit gurudwara, dip in sacred lake. Return to Govindghat."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'roopkund',
  'Roopkund Lake',
  'India',
  'Uttarakhand',
  $json$[79.73,30.07]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.73,30.07],[79.76,30.12],[79.78,30.18],[79.8,30.25],[79.82,30.3]]}$json$::jsonb,
  53,
  3650,
  5029,
  8,
  'Hard',
  ARRAY['May', 'June', 'September', 'October']::text[],
  'Forest and national park entry permit required at Lohajung. Fee approx ₹200/day for Indians. Registered guides are mandatory since 2024.',
  'Lohajung',
  'Take a bus or taxi from Rishikesh/Haridwar to Tharali or Dewal, then to Lohajung (~250 km, 9 hrs). No direct bus to Lohajung; change at Tharali.',
  ARRAY['Altitude at Roopkund (5029m) requires careful acclimatisation; spend extra rest days at Bedni Bugyal.', 'The skeletal remains in the lake are human bones from a 9th-century disaster; do not disturb them.', 'Route is very exposed above Patar Nachauni; turn back in sudden storms.', 'Technical snow/ice crossing near the lake requires crampons in May.']::text[],
  ARRAY['Mysterious glacial lake containing hundreds of human skeletons dating to 9th century', 'Vast Bedni and Ali Bugyal high-altitude meadows', 'Views of Trishul (7120m) and Nanda Ghunti (6309m)', 'Junargali ridge with 180° Himalayan panorama']::text[],
  ARRAY['lake', 'snow', 'pass', 'peak']::text[],
  'Roopkund, the "Mystery Lake" at 5029m, is one of India''s most iconic and challenging treks. The skeletal remains of several hundred humans visible at the lake''s bottom during snow melt have been studied by scientists worldwide and date to around the 9th century. The trail traverses some of Uttarakhand''s finest bugyals (high meadows) at Bedni and Ali, before a steep technical climb to the ridge and lake. Views of Trishul and Nanda Ghunti dominate the horizon throughout the upper section. The trek demands good physical fitness and experience with high-altitude trekking.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Lohajung","coords":[79.73,30.07],"altitudeM":2270},{"name":"Didna","coords":[79.76,30.12],"altitudeM":2800},{"name":"Bedni Bugyal","coords":[79.78,30.18],"altitudeM":3354},{"name":"Patar Nachauni","coords":[79.8,30.25],"altitudeM":3800},{"name":"Roopkund Lake","coords":[79.82,30.3],"altitudeM":5029}]$json$::jsonb,
  $json$[{"day":1,"from":"Rishikesh","to":"Lohajung","distanceKm":0,"elevationM":2270,"notes":"Long drive (~9 hrs). Overnight at Lohajung guesthouses."},{"day":2,"from":"Lohajung","to":"Didna","distanceKm":9,"elevationM":2800,"notes":"Descent to Wan, then ascent through oak and rhododendron forest."},{"day":3,"from":"Didna","to":"Bedni Bugyal","distanceKm":10,"elevationM":3354,"notes":"Gradual ascent to expansive meadows with Trishul views."},{"day":4,"from":"Bedni Bugyal","to":"Patar Nachauni","distanceKm":7,"elevationM":3800,"notes":"Acclimatisation day at Patar Nachauni. Rest and explore."},{"day":5,"from":"Patar Nachauni","to":"Roopkund and back to Bagwabasa","distanceKm":10,"elevationM":5029,"notes":"Summit push to Roopkund via Junargali ridge. Camp at Bagwabasa."},{"day":6,"from":"Bagwabasa","to":"Bedni Bugyal","distanceKm":10,"elevationM":3354,"notes":"Retrace route. Rest at Bedni Bugyal."},{"day":7,"from":"Bedni Bugyal","to":"Lohajung","distanceKm":17,"elevationM":2270,"notes":"Full descent back to Lohajung via Wan."},{"day":8,"from":"Lohajung","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back. Buffer day for weather delays."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'har-ki-dun',
  'Har Ki Dun',
  'India',
  'Uttarakhand',
  $json$[77.95,31.17]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.95,31.17],[77.97,31.19],[78,31.22],[78.03,31.25],[78.06,31.27]]}$json$::jsonb,
  50,
  2100,
  3566,
  7,
  'Moderate',
  ARRAY['April', 'May', 'June', 'September', 'October', 'November']::text[],
  'Govind Wildlife Sanctuary entry permit required; obtainable at Taluka or Sankri forest office. Fee ₹150 for Indians per day.',
  'Sankri',
  'Take a bus or jeep from Dehradun to Mori via Purola (~6 hrs), then to Taluka (road-head). Taluka is 14 km from Sankri.',
  ARRAY['The valley gets heavy snowfall Nov–March; some trail sections become avalanche-prone.', 'River crossings on the Supin can be dangerous in snowmelt season (May–June).', 'Carry a tent as tea house availability beyond Osla is limited.', 'Wildlife encounters with bears are possible; make noise while walking.']::text[],
  ARRAY['Lush cradle valley surrounded by peaks of the Govind Pashu Vihar', 'Ancient Duryodhan temple in Osla village', 'Views of Swargarohini (6252m), Jaundhar Glacier, and Hata Peak', 'Rhododendron forests in full bloom in April']::text[],
  ARRAY['forest', 'river', 'cultural', 'glacier', 'temple']::text[],
  'Har Ki Dun, meaning "Valley of Gods," is a cradle-shaped valley in Uttarakhand''s Govind Wildlife Sanctuary, enclosed by soaring Himalayan peaks. The valley is associated with the Pandavas from the Mahabharata, and the route passes through the ancient village of Osla with its distinctive wooden temples. The trail follows the Supin river through dense rhododendron and deodar forests. At the valley head, the views of Swargarohini and the Jaundhar Glacier are outstanding. The trail is relatively gentle compared to other Uttarakhand treks, making it ideal for those who prefer scenic valley walking over technical climbing.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Taluka","coords":[77.95,31.17],"altitudeM":1900},{"name":"Gangar","coords":[77.97,31.19],"altitudeM":2200},{"name":"Osla","coords":[78,31.22],"altitudeM":2565},{"name":"Har Ki Dun camp","coords":[78.03,31.25],"altitudeM":3310},{"name":"Har Ki Dun upper meadow","coords":[78.06,31.27],"altitudeM":3566}]$json$::jsonb,
  $json$[{"day":1,"from":"Dehradun","to":"Taluka","distanceKm":0,"elevationM":1900,"notes":"Drive to Taluka via Mori. Overnight at Taluka."},{"day":2,"from":"Taluka","to":"Gangar","distanceKm":8,"elevationM":2200,"notes":"Trek through forest alongside Supin river."},{"day":3,"from":"Gangar","to":"Osla","distanceKm":7,"elevationM":2565,"notes":"Pass traditional villages. Visit ancient Duryodhan temple in Osla."},{"day":4,"from":"Osla","to":"Har Ki Dun camp","distanceKm":10,"elevationM":3310,"notes":"Ascent to base of valley. First clear views of Swargarohini."},{"day":5,"from":"Har Ki Dun","to":"Upper valley and back","distanceKm":6,"elevationM":3566,"notes":"Exploration day to upper valley and Jaundhar Glacier viewpoint."},{"day":6,"from":"Har Ki Dun","to":"Taluka","distanceKm":25,"elevationM":1900,"notes":"Full day return trek to Taluka."},{"day":7,"from":"Taluka","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back. Buffer day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kuari-pass',
  'Kuari Pass',
  'India',
  'Uttarakhand',
  $json$[79.57,30.52]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.57,30.52],[79.56,30.56],[79.54,30.6],[79.53,30.65],[79.52,30.68]]}$json$::jsonb,
  29,
  1900,
  4268,
  5,
  'Moderate',
  ARRAY['November', 'December', 'January', 'February', 'March', 'April']::text[],
  'No specific trek permit required. Carry ID proof.',
  'Joshimath',
  'Drive from Rishikesh to Joshimath (~255 km, 9 hrs). Take a local taxi to Auli cable car base or drive directly to Auli. Trek starts from Auli top (accessible by gondola).',
  ARRAY['Trail is snow-covered Nov–April; crampons recommended.', 'The pass itself is exposed; avoid in high winds or white-out conditions.', 'No facilities above Khulara; carry food and camping gear.', 'Altitude above 4000m; allow acclimatisation time at Joshimath.']::text[],
  ARRAY['Outstanding views of Nanda Devi (7816m), Dronagiri, Kamet, and Mana Peak from the pass', 'Winter camping in snow meadows below the pass', 'Lord Curzon''s Trail - one of India''s oldest documented trekking routes', 'Bugyal (high meadow) of Gorson and Tali with 270° mountain views']::text[],
  ARRAY['snow', 'pass', 'peak', 'beginner-friendly']::text[],
  'Kuari Pass, historically known as the Curzon Trail after Lord Curzon who trekked it in 1905, offers one of the finest Himalayan panoramas accessible to moderate trekkers. At 4268m, the pass frames a sweeping view of Nanda Devi, India''s second-highest peak, along with Dronagiri, Kamet, and Hathi-Ghoda. The trail traverses snow-covered meadows of Gorson and Tali in winter, offering pristine white landscapes. The accessibility from Auli ski resort and the absence of technical climbing make it a favourite for winter treks.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Auli","coords":[79.57,30.52],"altitudeM":2519},{"name":"Gorson Bugyal","coords":[79.56,30.56],"altitudeM":3056},{"name":"Tali camp","coords":[79.54,30.6],"altitudeM":3519},{"name":"Kuari Pass","coords":[79.52,30.68],"altitudeM":4268}]$json$::jsonb,
  $json$[{"day":1,"from":"Rishikesh","to":"Joshimath","distanceKm":0,"elevationM":1890,"notes":"Drive to Joshimath. Overnight rest and acclimatisation."},{"day":2,"from":"Joshimath","to":"Auli to Gorson Bugyal","distanceKm":7,"elevationM":3056,"notes":"Take gondola or walk to Auli. Trek to Gorson meadow."},{"day":3,"from":"Gorson","to":"Tali camp","distanceKm":9,"elevationM":3519,"notes":"Ascent through oak forest and open meadows."},{"day":4,"from":"Tali","to":"Kuari Pass and back to Auli","distanceKm":13,"elevationM":4268,"notes":"Summit day to Kuari Pass. Return to Auli via Gorson."},{"day":5,"from":"Auli","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back. Buffer day for weather."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'chopta-tungnath',
  'Chopta–Tungnath–Chandrashila',
  'India',
  'Uttarakhand',
  $json$[79.4,30.5]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.4,30.5],[79.41,30.52],[79.42,30.54],[79.43,30.56]]}$json$::jsonb,
  8,
  1000,
  4090,
  2,
  'Easy',
  ARRAY['April', 'May', 'June', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required. Tungnath temple charges a nominal entry fee (₹10–20).',
  'Ukhimath',
  'Drive from Rishikesh to Chopta via Ukhimath (~220 km, 8 hrs). Direct buses or shared jeeps from Rishikesh. Trek starts from Chopta meadow.',
  ARRAY['Trail is well-paved with stone steps up to Tungnath; accessible for all fitness levels.', 'Chandrashila summit is exposed and cold; carry windproof layers.', 'Chopta road can close in heavy snowfall; check road conditions in winter.', 'Start early to catch clear morning views from Chandrashila.']::text[],
  ARRAY['Tungnath, the highest Shiva temple in the world (3680m)', '360° panorama from Chandrashila summit including Nanda Devi, Trishul, and Kedarnath peaks', 'Chopta meadow, Uttarakhand''s ''mini Switzerland''', 'Dense rhododendron forest ablaze in April']::text[],
  ARRAY['peak', 'temple', 'cultural', 'snow', 'beginner-friendly', 'forest']::text[],
  'The Chopta–Tungnath–Chandrashila circuit is one of the most rewarding short treks in Uttarakhand, offering a world-class mountain panorama with minimal physical effort. Tungnath at 3680m is the highest of the five Panch Kedar Shiva temples. From there the summit of Chandrashila at 4090m reveals a 360-degree view spanning Nanda Devi, Trishul, Kedarnath Peak, and on clear days the Gangotri range. The trail passes through dense forests of rhododendron and oak, particularly spectacular in April when the red blooms are at their peak. This short trek is an ideal introduction to high-altitude Himalayan walking.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Chopta","coords":[79.4,30.5],"altitudeM":2680},{"name":"Tungnath Temple","coords":[79.42,30.54],"altitudeM":3680},{"name":"Chandrashila Summit","coords":[79.43,30.56],"altitudeM":4090}]$json$::jsonb,
  $json$[{"day":1,"from":"Rishikesh/Ukhimath","to":"Chopta","distanceKm":0,"elevationM":2680,"notes":"Drive to Chopta. Short acclimatisation walk in the meadow. Overnight camp."},{"day":2,"from":"Chopta","to":"Chandrashila summit and return","distanceKm":8,"elevationM":4090,"notes":"Trek up stone steps to Tungnath temple, continue to summit. Return to Chopta and drive back."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'brahmatal',
  'Brahmatal Trek',
  'India',
  'Uttarakhand',
  $json$[79.73,30.07]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.73,30.07],[79.74,30.1],[79.75,30.14],[79.76,30.18],[79.77,30.2]]}$json$::jsonb,
  22,
  2300,
  3800,
  6,
  'Moderate',
  ARRAY['December', 'January', 'February', 'March']::text[],
  'Forest permit required at Lohajung. Fee approx ₹150/day.',
  'Lohajung',
  'Drive from Rishikesh to Lohajung via Tharali (~250 km, 9 hrs). No direct buses; change at Tharali.',
  ARRAY['Deep snow possible on the trail and pass in Jan–Feb; hire a local guide.', 'Frozen lake surface at Brahmatal is slippery; approach with caution.', 'Carry extra food and fuel in case of storm delays above treeline.', 'No phone signal beyond Lohajung in most areas.']::text[],
  ARRAY['Frozen Brahmatal and Bekaltal lakes in winter', 'Unobstructed views of Mt. Trishul and Nanda Ghunti from Brahmatal top', 'Snow-laden oak and rhododendron forests', 'Remote trail with very few trekkers in winter']::text[],
  ARRAY['lake', 'snow', 'pass', 'forest']::text[],
  'Brahmatal Trek in Uttarakhand is one of the best high-altitude winter treks for those comfortable with snow but not requiring technical climbing skills. At the top (3800m), the lake is usually frozen and the views of Trishul and Nanda Ghunti are spectacular and unobstructed. The trail passes through some of Uttarakhand''s densest oak forests, completely transformed by snow in winter. The comparative lack of crowds compared to Kedarkantha makes it a gem for trekkers seeking solitude. The trail shares its base at Lohajung with the Roopkund trek.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Lohajung","coords":[79.73,30.07],"altitudeM":2270},{"name":"Bekaltal","coords":[79.75,30.14],"altitudeM":2900},{"name":"Brahmatal camp","coords":[79.76,30.18],"altitudeM":3350},{"name":"Brahmatal Top","coords":[79.77,30.2],"altitudeM":3800}]$json$::jsonb,
  $json$[{"day":1,"from":"Rishikesh","to":"Lohajung","distanceKm":0,"elevationM":2270,"notes":"Drive day. Overnight at guesthouse."},{"day":2,"from":"Lohajung","to":"Bekaltal","distanceKm":8,"elevationM":2900,"notes":"Forest trail with steady ascent. Frozen lake possible in Jan–Feb."},{"day":3,"from":"Bekaltal","to":"Brahmatal camp","distanceKm":6,"elevationM":3350,"notes":"Ascent through snow-covered oaks. Camp in clearing."},{"day":4,"from":"Brahmatal","to":"Summit and back to Lohajung","distanceKm":8,"elevationM":3800,"notes":"Early summit push. Panoramic views. Full descent to Lohajung."},{"day":5,"from":"Lohajung","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back. Buffer day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'dodital-darwa',
  'Dodital–Darwa Pass',
  'India',
  'Uttarakhand',
  $json$[78.18,30.73]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[78.18,30.73],[78.2,30.77],[78.22,30.82],[78.24,30.87],[78.26,30.9]]}$json$::jsonb,
  42,
  2500,
  4110,
  7,
  'Moderate',
  ARRAY['May', 'June', 'September', 'October']::text[],
  'Uttarkashi forest department permit required at Sangamchatti. Fee approx ₹150/day.',
  'Uttarkashi',
  'Drive from Rishikesh or Haridwar to Uttarkashi (~150 km), then to Sangamchatti (~35 km). Shared jeeps available from Uttarkashi to Agoda/Sangamchatti.',
  ARRAY['Darwa Pass can be snowbound in early season; check conditions before attempting.', 'The descent from Darwa Pass to Hanuman Chatti is steep and can be slippery.', 'Carry water purification as the stream near Dodital is the main water source.', 'Fishing in Dodital requires a fishing permit; it is a trout reserve.']::text[],
  ARRAY['Dodital lake, legendary birthplace of Lord Ganesha, rich with mahseer and trout', 'Dense deodar, rhododendron, and oak forest around the lake', 'Views of Bandarpunch and Kalanag from Darwa Pass', 'Remote trail connecting the Uttarkashi and Uttarkhand valleys']::text[],
  ARRAY['lake', 'pass', 'forest', 'cultural', 'temple']::text[],
  'Dodital is a serene lake at 3307m in the Govind Wildlife Sanctuary, believed in Hindu tradition to be the birthplace of Lord Ganesha. The lake is rich with golden mahseer and rainbow trout, making it a popular angling destination as well. The trek continues over Darwa Pass at 4110m, linking the Uttarkashi side with the Govind Sanctuary and eventually Har Ki Dun. The combined circuit is a quieter alternative to the crowded Roopkund trail and passes through some of Uttarakhand''s most pristine mixed forests. The pass rewards trekkers with views of the Bandarpunch massif.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Sangamchatti","coords":[78.18,30.73],"altitudeM":1900},{"name":"Agoda","coords":[78.2,30.77],"altitudeM":2200},{"name":"Dodital Lake","coords":[78.22,30.82],"altitudeM":3307},{"name":"Darwa Pass","coords":[78.24,30.87],"altitudeM":4110},{"name":"Hanuman Chatti","coords":[78.26,30.9],"altitudeM":2400}]$json$::jsonb,
  $json$[{"day":1,"from":"Uttarkashi","to":"Sangamchatti","distanceKm":0,"elevationM":1900,"notes":"Drive to trailhead. Overnight at forest guesthouse."},{"day":2,"from":"Sangamchatti","to":"Agoda","distanceKm":7,"elevationM":2200,"notes":"Gentle forest walk along the Assi Ganga."},{"day":3,"from":"Agoda","to":"Dodital","distanceKm":10,"elevationM":3307,"notes":"Steeper ascent through forest. Arrive at peaceful lake."},{"day":4,"from":"Dodital","to":"Darwa Top camp","distanceKm":7,"elevationM":4000,"notes":"Ascent to high camp below Darwa Pass. Views of Bandarpunch."},{"day":5,"from":"Darwa Top","to":"Hanuman Chatti via Darwa Pass","distanceKm":12,"elevationM":4110,"notes":"Cross Darwa Pass. Steep descent to Hanuman Chatti (Govind Sanctuary side)."},{"day":6,"from":"Hanuman Chatti","to":"Taluka / Sankri","distanceKm":6,"elevationM":1900,"notes":"Exit trek. Drive arrangements from Taluka."},{"day":7,"from":"Sankri/Taluka","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back. Buffer day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'beas-kund',
  'Beas Kund',
  'India',
  'Himachal Pradesh',
  $json$[77.14,32.3]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.14,32.3],[77.14,32.33],[77.15,32.35],[77.16,32.37]]}$json$::jsonb,
  14,
  900,
  3540,
  3,
  'Moderate',
  ARRAY['June', 'July', 'August', 'September']::text[],
  'No permit required. Carry ID proof.',
  'Manali',
  'Drive from Manali to Solang Nala (~14 km, 30 min). Solang Nala is on the Manali-Rohtang road. Trek starts from the cable car base.',
  ARRAY['The lake area is prone to lightning in afternoon storms; start early.', 'Snow patches on trail possible even in July; carry trekking poles.', 'No permanent facilities at the lake; carry all food and water.']::text[],
  ARRAY['Beas Kund - the glacial source of the Beas river', 'Views of Hanuman Tibba (5982m) and Seven Sisters peaks', 'Dhundhi meadow campsite with great mountain views', 'Short, beginner-friendly access from Manali']::text[],
  ARRAY['lake', 'glacier', 'snow', 'beginner-friendly']::text[],
  'Beas Kund is a glacial lake at 3540m that marks the mythological source of the Beas river, one of the five rivers of Punjab. The trek from Solang Nala is short and accessible, making it ideal for trekkers based in Manali with limited time. The route crosses open moraines and snow fields (depending on season) with continuous views of Hanuman Tibba and the Friendship Peak massif. Dhundhi is a popular overnight camp surrounded by high pastures grazed by Gaddi shepherds. The lake itself sits at the foot of a small glacier, surrounded by boulders and alpine plants.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Solang Nala","coords":[77.14,32.3],"altitudeM":2480},{"name":"Dhundhi","coords":[77.14,32.33],"altitudeM":2887},{"name":"Beas Kund","coords":[77.16,32.37],"altitudeM":3540}]$json$::jsonb,
  $json$[{"day":1,"from":"Manali","to":"Dhundhi camp","distanceKm":7,"elevationM":2887,"notes":"Short drive to Solang Nala, trek to Dhundhi meadow. Afternoon rest."},{"day":2,"from":"Dhundhi","to":"Beas Kund and back to Dhundhi","distanceKm":7,"elevationM":3540,"notes":"Morning push to the lake. Cross snow fields. Return by afternoon."},{"day":3,"from":"Dhundhi","to":"Manali","distanceKm":7,"elevationM":2050,"notes":"Trek back to Solang Nala and drive to Manali."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'triund',
  'Triund',
  'India',
  'Himachal Pradesh',
  $json$[76.32,32.24]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[76.32,32.24],[76.33,32.26],[76.34,32.28],[76.35,32.3]]}$json$::jsonb,
  9,
  950,
  2875,
  2,
  'Easy',
  ARRAY['March', 'April', 'May', 'June', 'September', 'October', 'November']::text[],
  'No permit required. Camping at Triund top requires permission from HPFD; check-post at the base. Fee ?50 per tent.',
  'McLeod Ganj',
  'McLeod Ganj is 7 km from Dharamshala. Buses and taxis from Pathankot (90 km) and Chandigarh (~230 km). Trek starts from behind Dharamkot or Gallu Devi temple.',
  ARRAY['Very popular trail; can get crowded on weekends; midweek recommended.', 'Litter is a problem; carry out all waste.', 'Snowfall possible Nov–Feb; check conditions before attempting.', 'Dogs at Triund top can be aggressive; carry a stick.']::text[],
  ARRAY['Front-row view of the Dhauladhar range from the ridge', 'Proximity to Dharamshala and McLeod Ganj (Dalai Lama''s residence)', 'Cozy tea shops and dhabas at Triund top', 'Spectacular sunrise over the Kangra valley']::text[],
  ARRAY['peak', 'beginner-friendly', 'cultural', 'snow']::text[],
  'Triund is the most accessible high-altitude ridge camp in Himachal Pradesh, perched at 2875m with an unobstructed view of the Dhauladhar peaks behind Dharamshala. The trail from McLeod Ganj passes through oak and rhododendron forests before emerging onto the open ridge. It is a favourite short trek for travellers staying in the Dharamshala area and can be done by most reasonably fit people. The overnight camp under the Dhauladhar escarpment, with the lights of Kangra valley far below, is a memorable experience. It serves as the gateway to the more serious Magic Valley and Lahesh Caves treks.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"McLeod Ganj / Dharamkot","coords":[76.32,32.24],"altitudeM":1457},{"name":"Magic View Cafe","coords":[76.33,32.26],"altitudeM":1800},{"name":"Triund Top","coords":[76.35,32.3],"altitudeM":2875}]$json$::jsonb,
  $json$[{"day":1,"from":"McLeod Ganj","to":"Triund Top","distanceKm":9,"elevationM":2875,"notes":"Well-marked trail through forest. Tea shops at halfway. Overnight camp at the top."},{"day":2,"from":"Triund","to":"McLeod Ganj","distanceKm":9,"elevationM":1457,"notes":"Watch sunrise over Dhauladhar, then descend. Return to McLeod Ganj by noon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kheerganga',
  'Kheerganga',
  'India',
  'Himachal Pradesh',
  $json$[77.37,31.98]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.37,31.98],[77.38,32.01],[77.39,32.04],[77.4,32.07]]}$json$::jsonb,
  12,
  900,
  2960,
  2,
  'Easy',
  ARRAY['May', 'June', 'July', 'August', 'September', 'October']::text[],
  'No permit required. Camping at Kheerganga is in designated areas; small fee collected by caretakers.',
  'Kasol',
  'Take a bus or taxi from Bhuntar (Kullu) to Kasol (~30 km), then to Barshaini (~20 km). The trek starts at Barshaini, the road-head in Parvati Valley.',
  ARRAY['The trail can get very crowded in summer; start early to avoid congestion.', 'Hot spring water is very hot; test temperature before bathing.', 'Parvati Valley has a reputation for drug use; be cautious of your belongings.', 'Trail is slippery in rain; wear proper footwear.']::text[],
  ARRAY['Natural hot spring at Kheerganga with views of the Parvati peaks', 'Dense silver birch and rhododendron forest in upper Parvati valley', 'Shiva temple and legend of Shiva meditating at Kheerganga', 'Spectacular backdrop of snow peaks visible from the spring']::text[],
  ARRAY['waterfall', 'river', 'temple', 'forest', 'beginner-friendly', 'cultural']::text[],
  'Kheerganga is a pilgrim and trekker favourite at the top of the Parvati Valley, famous for its natural hot spring where Lord Shiva is said to have meditated for thousands of years. The trail from Barshaini follows the Parvati river through dense forest, passing the village of Nakthan. The payoff at the top is a steaming sulphur pool surrounded by prayer flags, snow peaks, and makeshift camps. The trail is easy enough for first-time trekkers and can be combined with exploration of the broader Parvati Valley. The best time is after the summer crowds thin in September–October.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Barshaini","coords":[77.37,31.98],"altitudeM":1900},{"name":"Nakthan village","coords":[77.38,32.01],"altitudeM":2200},{"name":"Kheerganga","coords":[77.4,32.07],"altitudeM":2960}]$json$::jsonb,
  $json$[{"day":1,"from":"Kasol/Barshaini","to":"Kheerganga","distanceKm":12,"elevationM":2960,"notes":"Trek through Parvati valley forest. Afternoon soak in hot spring. Overnight at camps."},{"day":2,"from":"Kheerganga","to":"Barshaini","distanceKm":12,"elevationM":1900,"notes":"Morning view of peaks, then descend back to Barshaini."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'bhrigu-lake',
  'Bhrigu Lake',
  'India',
  'Himachal Pradesh',
  $json$[77.21,32.26]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.21,32.26],[77.22,32.29],[77.23,32.32],[77.24,32.35]]}$json$::jsonb,
  22,
  1600,
  4300,
  4,
  'Moderate',
  ARRAY['May', 'June', 'July', 'August', 'September', 'October']::text[],
  'No permit required. Camping near Bhrigu Lake requires care in designated spots only.',
  'Manali',
  'Drive 15 km from Manali to Gulaba on the Manali-Rohtang road. Trek starts at Gulaba.',
  ARRAY['The lake can be frozen until late June; check conditions before attempting.', 'Altitude of 4300m requires at least one night acclimatisation at Manali (2050m).', 'Weather changes rapidly above 4000m; carry rain gear and extra warm layers.', 'No facilities above Gulaba; carry all food and camping supplies.']::text[],
  ARRAY['Sacred lake at 4300m mentioned in the Mahabharata, associated with sage Bhrigu', 'Vast alpine meadows (bugyals) on the approach', 'Views of Deo Tibba, Gepan, and Rohtang peaks', 'High chance of encountering Himalayan blue sheep (bharal)']::text[],
  ARRAY['lake', 'snow', 'peak', 'cultural']::text[],
  'Bhrigu Lake at 4300m is a sacred glacial lake near Manali, mentioned in Hindu scriptures as the site where the sage Bhrigu meditated. The lake sits in a wide alpine bowl above the treeline, surrounded by rolling meadows and distant snow peaks. Despite its high altitude, the trail is considered moderate because of its gradual gradient and short total distance. The approach through the Gulaba meadows offers continuous views and a good chance of spotting bharal and marmots. The lake is said to never completely freeze, a fact given divine significance by local Gaddi shepherds.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Gulaba","coords":[77.21,32.26],"altitudeM":3050},{"name":"Rola Kholi","coords":[77.22,32.29],"altitudeM":3500},{"name":"Upper meadow camp","coords":[77.23,32.32],"altitudeM":4000},{"name":"Bhrigu Lake","coords":[77.24,32.35],"altitudeM":4300}]$json$::jsonb,
  $json$[{"day":1,"from":"Manali","to":"Gulaba / Rola Kholi","distanceKm":7,"elevationM":3500,"notes":"Drive to Gulaba, start trek through open meadows. Camp at Rola Kholi."},{"day":2,"from":"Rola Kholi","to":"Upper camp","distanceKm":7,"elevationM":4000,"notes":"Gradual ascent across bugyals. Camp below the lake."},{"day":3,"from":"Upper camp","to":"Bhrigu Lake and back to Rola Kholi","distanceKm":8,"elevationM":4300,"notes":"Morning push to the lake. Circumambulate. Return to Rola Kholi."},{"day":4,"from":"Rola Kholi","to":"Gulaba / Manali","distanceKm":7,"elevationM":2050,"notes":"Descend to Gulaba, drive back to Manali."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'pin-parvati',
  'Pin Parvati Pass',
  'India',
  'Himachal Pradesh',
  $json$[77.72,31.93]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.72,31.93],[77.68,31.97],[77.63,32.02],[77.57,32.06],[77.5,32.08]]}$json$::jsonb,
  110,
  5000,
  5319,
  11,
  'Expert',
  ARRAY['July', 'August', 'September']::text[],
  'No permit required for Indian nationals. The route passes through Great Himalayan National Park buffer zone; entry fee applies at the park boundary.',
  'Kaza (Spiti side) / Kullu (Parvati side)',
  'Start from Pulga village in Parvati Valley (accessible by bus or taxi from Bhuntar/Kullu via Kasol and Barshaini). Exit at Mudh village in Pin Valley, Spiti, with onward transport to Kaza.',
  ARRAY['The pass at 5319m is one of the most technically challenging crossings in Himachal. Prior high-altitude experience mandatory.', 'Glaciated approaches to the pass require crampons and ice axes; a qualified guide is strongly recommended.', 'River crossings of the Parvati are very dangerous in July–August peak snowmelt; timing is critical.', 'Weather window on the pass is narrow; build in extra acclimatisation and contingency days.']::text[],
  ARRAY['One of the most dramatic high-altitude passes in India, linking green Parvati with barren Spiti', 'Mantalai Lake (4150m), a high-altitude jewel before the final climb', 'Glaciated terrain and permanent snow fields on the Spiti side', 'Complete isolation and true wilderness experience']::text[],
  ARRAY['pass', 'glacier', 'lake', 'snow', 'peak']::text[],
  'Pin Parvati Pass at 5319m is one of India''s most demanding and rewarding high-altitude crossings, connecting the verdant Parvati Valley with the stark desert of Spiti. The 11-day route involves multiple technical glacier crossings, dangerous river fords, and sustained altitude above 4000m. The pass rewards experienced trekkers with the most dramatic landscape transition in the Indian Himalaya, from lush forests and waterfalls to a bone-dry moonscape. Mantalai Lake just below the pass is one of the most remote and beautiful lakes in India. This trek is strictly for experienced high-altitude trekkers with prior glacier experience.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Pulga","coords":[77.72,31.93],"altitudeM":2650},{"name":"Khirganga","coords":[77.68,31.97],"altitudeM":3050},{"name":"Thakur Kuan","coords":[77.63,32.02],"altitudeM":3800},{"name":"Mantalai Lake","coords":[77.57,32.06],"altitudeM":4150},{"name":"Pin Parvati Pass","coords":[77.5,32.08],"altitudeM":5319}]$json$::jsonb,
  $json$[{"day":1,"from":"Pulga","to":"Khirganga","distanceKm":10,"elevationM":3050,"notes":"Trek through Parvati valley forest. Hot spring at Khirganga."},{"day":2,"from":"Khirganga","to":"Tunda Bhuj","distanceKm":11,"elevationM":3350,"notes":"Forest thins. Wider valley opens up."},{"day":3,"from":"Tunda Bhuj","to":"Thakur Kuan","distanceKm":12,"elevationM":3800,"notes":"Enter high-altitude zone. Moraines appear."},{"day":4,"from":"Thakur Kuan","to":"Mantalai Lake","distanceKm":10,"elevationM":4150,"notes":"Difficult river crossings. Arrive at remote lake. Acclimatisation day."},{"day":5,"from":"Mantalai","to":"Acclimatisation","distanceKm":0,"elevationM":4150,"notes":"Rest and explore. Prepare for high pass."},{"day":6,"from":"Mantalai","to":"High camp below pass","distanceKm":8,"elevationM":4800,"notes":"Glacier approach. High camp at ~4800m."},{"day":7,"from":"High camp","to":"Cross pass to Spiti side camp","distanceKm":10,"elevationM":5319,"notes":"Summit day. Crampons required. Steep descent into Pin Valley."},{"day":8,"from":"Spiti camp","to":"Mud (Mudh) village via Pin Valley","distanceKm":25,"elevationM":3700,"notes":"Long descent along Pin river to Mudh village."},{"day":9,"from":"Mudh","to":"Kaza","distanceKm":0,"elevationM":3800,"notes":"Drive to Kaza (50 km). Buffer days accounted for."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'rupin-pass',
  'Rupin Pass',
  'India',
  'Himachal Pradesh / Uttarakhand',
  $json$[77.76,31.37]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.76,31.37],[77.73,31.42],[77.7,31.47],[77.67,31.52],[77.63,31.56]]}$json$::jsonb,
  52,
  3200,
  4650,
  8,
  'Hard',
  ARRAY['May', 'June', 'September', 'October']::text[],
  'No permit required from Dhaula side. Uttarkashi forest check-post at Jakha requires registration.',
  'Dhaula (HP side) / Naitwar (Uttarakhand side)',
  'Drive from Dehradun to Dhaula in Himachal Pradesh via Nahan and Renuka Ji (~220 km). The trek ends at Sangla or Naitwar in Uttarakhand.',
  ARRAY['The snow bridge above Rupin waterfall is a technical section; local guide recommended.', 'The pass itself requires crampons in May–early June when snow walls can exceed 20m.', 'River crossings of the Rupin can be dangerous in snowmelt; attempt early morning.', 'Weather can change very quickly; check forecasts and do not rush the pass day.']::text[],
  ARRAY['The hanging village of Jakha perched on a cliff face', 'Rupin waterfall tumbling from under a natural snow bridge in early season', 'High camp on a moraine at 4600m with views of the entire Rupin valley', 'Dramatic snow walls flanking the pass in May']::text[],
  ARRAY['pass', 'waterfall', 'snow', 'river', 'glacier']::text[],
  'Rupin Pass at 4650m is considered one of the most dramatic treks in the Himalayan foothills, famous for a frozen waterfall that the trail passes beneath in early season. The route begins in the lush lower Rupin valley with thick forests and cascading streams, rises through the hanging village of Jakha, and culminates in a high-camp glacier approach to the pass. The traverse links Himachal Pradesh and Uttarakhand through spectacular and largely unpopulated terrain. The 20m snow walls near the pass in May and the view from the high camp across to Kinnaur make it one of the most photogenic treks in India.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Dhaula","coords":[77.76,31.37],"altitudeM":1830},{"name":"Sewa","coords":[77.73,31.42],"altitudeM":2380},{"name":"Jakha village","coords":[77.7,31.47],"altitudeM":2800},{"name":"Rupin waterfall camp","coords":[77.67,31.52],"altitudeM":3650},{"name":"Rupin Pass","coords":[77.63,31.56],"altitudeM":4650}]$json$::jsonb,
  $json$[{"day":1,"from":"Dehradun","to":"Dhaula","distanceKm":0,"elevationM":1830,"notes":"Drive to Dhaula. Overnight at guesthouse."},{"day":2,"from":"Dhaula","to":"Sewa","distanceKm":10,"elevationM":2380,"notes":"Trek through forest and terraced fields."},{"day":3,"from":"Sewa","to":"Jakha","distanceKm":10,"elevationM":2800,"notes":"Dramatic trail to hanging village on cliff."},{"day":4,"from":"Jakha","to":"Rupin waterfall camp","distanceKm":10,"elevationM":3650,"notes":"Spectacular waterfall section. Possible snow bridge in May."},{"day":5,"from":"Waterfall camp","to":"High camp (4400m)","distanceKm":8,"elevationM":4400,"notes":"Steep ascent over moraine. Acclimatise at high camp."},{"day":6,"from":"High camp","to":"Cross pass and Sangla side camp","distanceKm":10,"elevationM":4650,"notes":"Cross Rupin Pass. Descend to Uttarakhand side camp."},{"day":7,"from":"Sangla camp","to":"Naitwar","distanceKm":14,"elevationM":2200,"notes":"Long descent along Supin river to Naitwar."},{"day":8,"from":"Naitwar","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back to Dehradun."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'chandrakhani-pass',
  'Chandrakhani Pass',
  'India',
  'Himachal Pradesh',
  $json$[77.17,32.11]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.17,32.11],[77.14,32.14],[77.11,32.17],[77.08,32.2]]}$json$::jsonb,
  35,
  2200,
  3660,
  4,
  'Moderate',
  ARRAY['May', 'June', 'July', 'August', 'September', 'October']::text[],
  'No permit required.',
  'Naggar',
  'Drive from Manali to Naggar (~22 km, 45 min). Bus services available. The trek starts from Rumsu village above Naggar or directly from Naggar.',
  ARRAY['The pass is usually snow-free from May; check conditions before attempting in early season.', 'Carry enough water as sources above Naggar are limited.', 'Descent to Malana valley is steep and requires care.']::text[],
  ARRAY['Stunning views of Deo Tibba, Pir Panjal, and the Kullu valley', 'The ancient and reclusive Malana village, known for its unique democratic tradition', 'Chandrakhani meadows with wildflowers in monsoon', 'Historical route used by traders and shepherds for centuries']::text[],
  ARRAY['pass', 'cultural', 'forest', 'peak']::text[],
  'Chandrakhani Pass at 3660m is a beautiful day-crossover pass connecting Kullu valley with the hidden Malana valley. The trail from Naggar ascends through terraced fields, dense forests, and open meadows before the final climb to the pass. The views from the pass encompass Deo Tibba, the Pir Panjal range, and the deep Kullu valley. Descent into the Malana valley leads to Malana village, one of India''s most unique cultural settlements, believed to be a descendant of Alexander the Great''s soldiers and practising its own distinct form of democracy. The route connects to Kasol via the Malana river.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Naggar","coords":[77.17,32.11],"altitudeM":1760},{"name":"Rumsu","coords":[77.14,32.14],"altitudeM":2200},{"name":"Chandrakhani Pass","coords":[77.11,32.17],"altitudeM":3660},{"name":"Malana village","coords":[77.08,32.2],"altitudeM":2652}]$json$::jsonb,
  $json$[{"day":1,"from":"Manali","to":"Naggar to Rumsu camp","distanceKm":10,"elevationM":2200,"notes":"Drive to Naggar, trek to forest camp above Rumsu."},{"day":2,"from":"Rumsu","to":"Chandrakhani Pass camp","distanceKm":10,"elevationM":3660,"notes":"Ascent to open meadows and pass. Camp near the pass."},{"day":3,"from":"Pass","to":"Malana village","distanceKm":8,"elevationM":2652,"notes":"Steep descent to Malana. Observe village customs (do not touch walls/people)."},{"day":4,"from":"Malana","to":"Kasol","distanceKm":7,"elevationM":1580,"notes":"Trek to Malana dam road and drive/walk to Kasol."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'sar-pass',
  'Sar Pass',
  'India',
  'Himachal Pradesh',
  $json$[77.31,31.99]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.31,31.99],[77.29,32.03],[77.27,32.07],[77.25,32.1],[77.22,32.13]]}$json$::jsonb,
  48,
  2300,
  4250,
  5,
  'Moderate',
  ARRAY['May', 'June']::text[],
  'No government permit required. Many operators require booking through YHAI or registered agents.',
  'Kasol',
  'Take a bus from Bhuntar/Kullu to Kasol (~30 km). Trek starts at Kasol; many operators shuttle trekkers to Grahan to shorten the first day.',
  ARRAY['Deep snow (3–5m) covers the trail in May; group travel and guide mandatory.', 'The steep snow descent from Sar Pass to Biskeri Thatch requires careful footing.', 'Altitude approaches 4250m; allow at least 2 days acclimatisation in Kasol.']::text[],
  ARRAY['Sar Lake, a beautiful high-altitude lake just below the pass', 'Snow sliding down the 70-degree slope on the Sar Pass descent (a highlight for most trekkers)', 'Dense forest and village of Grahan on the approach', 'Classic route for youth and college groups organized by YHAI']::text[],
  ARRAY['pass', 'lake', 'snow', 'forest']::text[],
  'Sar Pass at 4250m in the Kullu district is one of the most popular organised treks in Himachal Pradesh, particularly associated with YHAI summer programmes. The route passes through the charming village of Grahan, dense conifer forests, and wide snow meadows before reaching the pass in late May when snow depth can exceed three meters. The highlight for many is the thrilling descent by sliding down the snow slopes below the pass. The trail ends at Biskeri Thatch with views across to the Chandrakhani range. The well-organized logistics make it an excellent first Himalayan pass for young trekkers.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kasol","coords":[77.31,31.99],"altitudeM":1580},{"name":"Grahan village","coords":[77.29,32.03],"altitudeM":2250},{"name":"Min Thatch","coords":[77.27,32.07],"altitudeM":3150},{"name":"Sar Pass","coords":[77.25,32.1],"altitudeM":4250},{"name":"Biskeri Thatch","coords":[77.22,32.13],"altitudeM":3100}]$json$::jsonb,
  $json$[{"day":1,"from":"Kasol","to":"Grahan","distanceKm":9,"elevationM":2250,"notes":"Trek through forest to Grahan village. Tea houses available."},{"day":2,"from":"Grahan","to":"Min Thatch","distanceKm":10,"elevationM":3150,"notes":"Forest thins. Snow appears. Camp at meadow."},{"day":3,"from":"Min Thatch","to":"Sar Lake camp","distanceKm":10,"elevationM":4000,"notes":"Deep snow in May. Reach Sar Lake and camp nearby."},{"day":4,"from":"Sar Lake","to":"Cross pass and Biskeri Thatch","distanceKm":10,"elevationM":4250,"notes":"Cross Sar Pass. Snow slide descent. Camp at Biskeri."},{"day":5,"from":"Biskeri","to":"Bhuinden / Kasol","distanceKm":9,"elevationM":1580,"notes":"Forest descent to road. Drive back to Kasol."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kashmir-great-lakes',
  'Kashmir Great Lakes',
  'India',
  'Jammu & Kashmir',
  $json$[75.29,34.3]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[75.29,34.3],[75.22,34.25],[75.14,34.2],[75.06,34.15],[74.98,34.12]]}$json$::jsonb,
  72,
  4700,
  4300,
  7,
  'Hard',
  ARRAY['July', 'August', 'September']::text[],
  'Inner Line Permit not required for the lake circuit. Register at the tourism office in Sonamarg. Guide mandatory for the route.',
  'Sonamarg',
  'Fly to Srinagar, then take a taxi or bus to Sonamarg (~80 km, 2.5 hrs). Shared taxis available from Sonamarg bus stand.',
  ARRAY['Political and security conditions in Kashmir should be verified before travel.', 'The route crosses multiple high passes; acclimatisation at Sonamarg (2740m) is essential.', 'Mobile connectivity is very limited on the trail; file an itinerary with local authorities.', 'Carry sufficient food for 7 days as there are no resupply points on the trail.']::text[],
  ARRAY['Seven stunning alpine lakes including Vishansar, Krishansar, Gadsar, and Gangabal', 'Traversal of Gadsar Pass (4344m) with views into the Gangabal basin', 'Alpine meadows of Nichnai and Gadsar, among the finest in India', 'Pristine and remote wilderness with very few other trekkers']::text[],
  ARRAY['lake', 'pass', 'snow', 'peak']::text[],
  'The Kashmir Great Lakes Trek is widely regarded as one of the most beautiful treks in the entire Indian subcontinent, linking a series of seven sapphire and turquoise alpine lakes across high passes in the Kashmir Himalaya. Beginning at Sonamarg and ending at Naranag (or Wangath), the route crosses four passes above 4000m and skirts glaciers between lush alpine meadows. Vishansar and Krishansar lakes sit side by side at 3800m in a glacial amphitheatre of surpassing beauty. The relative remoteness and limited trail infrastructure mean trekkers must be fully self-sufficient. When conditions allow, this is a bucket-list trek.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Sonamarg","coords":[75.29,34.3],"altitudeM":2740},{"name":"Nichnai","coords":[75.22,34.25],"altitudeM":3500},{"name":"Vishansar Lake","coords":[75.14,34.2],"altitudeM":3800},{"name":"Gadsar Lake","coords":[75.06,34.15],"altitudeM":3600},{"name":"Gangabal Lake","coords":[74.98,34.12],"altitudeM":3576}]$json$::jsonb,
  $json$[{"day":1,"from":"Srinagar","to":"Sonamarg","distanceKm":0,"elevationM":2740,"notes":"Drive to Sonamarg. Register at tourism office. Overnight."},{"day":2,"from":"Sonamarg","to":"Nichnai","distanceKm":10,"elevationM":3500,"notes":"Trek through meadows. Cross Nichnai Pass (3828m)."},{"day":3,"from":"Nichnai","to":"Vishansar Lake","distanceKm":11,"elevationM":3800,"notes":"Cross Nichnai Pass. Descend to twin lakes. Camp at Vishansar."},{"day":4,"from":"Vishansar","to":"Gadsar via Gadsar Pass","distanceKm":12,"elevationM":4344,"notes":"Cross Gadsar Pass (4344m). Descent to Gadsar Lake."},{"day":5,"from":"Gadsar","to":"Satsar and Gangabal","distanceKm":13,"elevationM":3576,"notes":"Pass through 7 small Satsar lakes. Camp at Gangabal."},{"day":6,"from":"Gangabal","to":"Trunkhal","distanceKm":11,"elevationM":3100,"notes":"Cross Zaj Pass. Descent to Trunkhal."},{"day":7,"from":"Trunkhal","to":"Naranag / Srinagar","distanceKm":15,"elevationM":2250,"notes":"Descend to Naranag. Drive to Srinagar."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tarsar-marsar',
  'Tarsar Marsar',
  'India',
  'Jammu & Kashmir',
  $json$[75.26,34.09]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[75.26,34.09],[75.22,34.11],[75.17,34.13],[75.13,34.15],[75.1,34.17]]}$json$::jsonb,
  46,
  2600,
  4200,
  6,
  'Moderate',
  ARRAY['July', 'August', 'September']::text[],
  'Register at the forest check-post at Aru. No special permit required for Indian nationals. Guide recommended.',
  'Pahalgam',
  'Fly to Srinagar, taxi to Pahalgam (~96 km, 3 hrs). Shared taxis from Pahalgam to Aru (12 km). Trek starts at Aru village.',
  ARRAY['Check security situation in Kashmir before planning travel.', 'River crossings of the Lidder can be difficult in July–August; hire a guide.', 'Carry a comprehensive first-aid kit; nearest hospital is in Pahalgam.']::text[],
  ARRAY['Twin alpine lakes Tarsar (3720m) and Marsar (3850m) of extraordinary beauty', 'Meadows of Lidderwat and Shekwas with views of Kolahoi glacier', 'Very limited tourist traffic compared to Kashmir Great Lakes', 'Rich wildflower meadows in July–August']::text[],
  ARRAY['lake', 'pass', 'glacier', 'snow']::text[],
  'The Tarsar Marsar trek circles two stunning alpine lakes in Kashmir''s Lidder valley — Tarsar at 3720m and Marsar at 3850m. Beginning from the verdant Aru Valley near Pahalgam, the route traverses lush meadows, forests, and high ridgelines. Each lake has a distinct character: Tarsar is an intensely blue glacial cirque lake, while Marsar sits in a wider rocky bowl. The route between them crosses a ridge at over 4000m with views down into both basins simultaneously. This is a quieter and somewhat shorter alternative to the Kashmir Great Lakes, sharing much of the same scenic quality.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Aru Valley","coords":[75.26,34.09],"altitudeM":2414},{"name":"Lidderwat","coords":[75.22,34.11],"altitudeM":3200},{"name":"Shekwas","coords":[75.17,34.13],"altitudeM":3600},{"name":"Tarsar Lake","coords":[75.13,34.15],"altitudeM":3720},{"name":"Marsar Lake","coords":[75.1,34.17],"altitudeM":3850}]$json$::jsonb,
  $json$[{"day":1,"from":"Pahalgam/Aru","to":"Lidderwat","distanceKm":11,"elevationM":3200,"notes":"Trek up Lidder valley through meadows to Lidderwat camp."},{"day":2,"from":"Lidderwat","to":"Shekwas","distanceKm":10,"elevationM":3600,"notes":"High meadow camp. Views of Kolahoi glacier."},{"day":3,"from":"Shekwas","to":"Tarsar Lake","distanceKm":7,"elevationM":3720,"notes":"Cross ridge. Descend to Tarsar. Camp at lake shore."},{"day":4,"from":"Tarsar","to":"Marsar Lake","distanceKm":7,"elevationM":3850,"notes":"Cross Tarsar ridge to Marsar Lake. Camp at meadow."},{"day":5,"from":"Marsar","to":"Homwas / Aru","distanceKm":11,"elevationM":2414,"notes":"Descent via Homwas back to Aru valley."},{"day":6,"from":"Aru","to":"Pahalgam / Srinagar","distanceKm":0,"elevationM":2130,"notes":"Drive back. Buffer day."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'markha-valley',
  'Markha Valley',
  'India',
  'Ladakh',
  $json$[77.46,33.82]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.46,33.82],[77.5,33.85],[77.55,33.9],[77.6,33.95],[77.65,34]]}$json$::jsonb,
  80,
  3100,
  5150,
  8,
  'Hard',
  ARRAY['June', 'July', 'August', 'September']::text[],
  'Inner Line Permit required; available online or at Leh DC office (?400 for 7 days). Carry multiple copies.',
  'Leh',
  'Fly to Leh airport. Drive to Chilling (60 km from Leh, ~2 hrs) on the Leh-Srinagar highway. River crossing by rope bridge to start the trek.',
  ARRAY['Altitude at Ganda La pass (4965m) and Kongmaru La (5150m) requires 3+ days acclimatisation in Leh before trekking.', 'Carry acute mountain sickness (AMS) medication; Diamox may help but consult a doctor.', 'River crossings in the Markha gorge can be knee-deep in July snowmelt.', 'Extreme cold at high camps even in summer; sleeping bag rated to -15–C recommended.']::text[],
  ARRAY['Kongmaru La pass (5150m) with views of Kang Yatze (6400m)', 'Ancient Markha village and Thachungtse monastery', 'Dramatic Markha gorge with towering canyon walls', 'High chance of encountering blue sheep and marmots']::text[],
  ARRAY['pass', 'peak', 'river', 'cultural', 'desert']::text[],
  'The Markha Valley trek is the classic Ladakh wilderness walk, traversing a remote side valley of the Zanskar range from Chilling to Hemis. The route crosses two major passes — Ganda La at 4965m and Kongmaru La at 5150m — and passes through ancient mud-brick villages and monastery ruins in a landscape of stark red cliffs and turquoise streams. The valley offers a perfect immersion in Ladakhi culture and high-altitude desert ecology. Views from Kongmaru La across to the Zanskar peaks, with Kang Yatze rising above the valley, are outstanding. Acclimatisation in Leh is essential before attempting this trek.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Chilling","coords":[77.46,33.82],"altitudeM":3200},{"name":"Skiu","coords":[77.5,33.85],"altitudeM":3350},{"name":"Markha village","coords":[77.55,33.9],"altitudeM":3800},{"name":"Nimaling","coords":[77.6,33.95],"altitudeM":4700},{"name":"Kongmaru La","coords":[77.65,34],"altitudeM":5150}]$json$::jsonb,
  $json$[{"day":1,"from":"Leh","to":"Chilling / Skiu","distanceKm":10,"elevationM":3350,"notes":"Drive to Chilling. Cross rope bridge. Trek to Skiu."},{"day":2,"from":"Skiu","to":"Markha village","distanceKm":15,"elevationM":3800,"notes":"Follow Markha gorge. Pass several small settlements."},{"day":3,"from":"Markha","to":"Hankar","distanceKm":12,"elevationM":4000,"notes":"Valley widens. Views of Kang Yatze."},{"day":4,"from":"Hankar","to":"Nimaling","distanceKm":10,"elevationM":4700,"notes":"High meadow. Nomadic camps. Views of peaks."},{"day":5,"from":"Nimaling","to":"Hemis via Kongmaru La","distanceKm":18,"elevationM":5150,"notes":"Cross Kongmaru La. Long descent to Hemis monastery."},{"day":6,"from":"Hemis","to":"Leh","distanceKm":0,"elevationM":3524,"notes":"Drive to Leh. Visit Hemis monastery if time allows."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'stok-kangri',
  'Stok Kangri',
  'India',
  'Ladakh',
  $json$[77.62,34.07]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.62,34.07],[77.61,34.1],[77.6,34.13],[77.59,34.17],[77.58,34.19]]}$json$::jsonb,
  42,
  3000,
  6153,
  6,
  'Expert',
  ARRAY['July', 'August', 'September']::text[],
  'Inner Line Permit required plus a special mountaineering permit from the Indian Mountaineering Foundation (IMF). Permit fee and climbing fee apply. Hire a registered high-altitude guide.',
  'Leh',
  'Drive from Leh to Stok village (15 km, 30 min). Stok is across the Indus from Leh. Trek starts from Stok Palace area.',
  ARRAY['The summit at 6153m requires excellent acclimatisation; minimum 5 days in Leh recommended.', 'Technical glacier/snow slopes near the summit require crampons, ice axe, and harness.', 'HACE/HAPE are real risks above 5500m; carry supplemental oxygen as a precaution.', 'Summit success rate is around 50%; do not push beyond personal limits.']::text[],
  ARRAY['Summit at 6153m — one of the highest non-technical peaks accessible to trekkers in India', 'Views from summit encompassing entire Zanskar range, Ladakh range, and even K2 on clear days', 'High camp experience at 5700m on a glaciated plateau', 'Stok village and palace at the trailhead']::text[],
  ARRAY['peak', 'glacier', 'snow', 'pass']::text[],
  'Stok Kangri at 6153m is the highest peak in the Stok range near Leh and one of the most accessible 6000m summits in India. While technically not a climb requiring ropes and hardware for most of the route, the final 500m involves steep snow slopes, crevasse navigation, and a cornice near the summit that requires care. The reward is a summit view encompassing the entire Ladakh and Zanskar ranges, and on exceptional days, glimpses of Karakoram peaks. The trek is a serious high-altitude undertaking that requires thorough acclimatisation and technical preparation. It is classified as a mountaineering expedition by the IMF.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Stok village","coords":[77.62,34.07],"altitudeM":3480},{"name":"Stok base camp","coords":[77.6,34.13],"altitudeM":4800},{"name":"High camp","coords":[77.59,34.17],"altitudeM":5700},{"name":"Stok Kangri Summit","coords":[77.58,34.19],"altitudeM":6153}]$json$::jsonb,
  $json$[{"day":1,"from":"Leh","to":"Stok village / base camp","distanceKm":12,"elevationM":4800,"notes":"Drive to Stok. Trek to base camp. Acclimatise."},{"day":2,"from":"Base camp","to":"Acclimatisation hike","distanceKm":6,"elevationM":5000,"notes":"Explore above base camp. Rest afternoon. Gear check."},{"day":3,"from":"Base camp","to":"High camp","distanceKm":8,"elevationM":5700,"notes":"Carry loads to high camp. Snow terrain begins."},{"day":4,"from":"High camp","to":"Summit attempt and return to base","distanceKm":10,"elevationM":6153,"notes":"Summit push from midnight. Full glacier crossing. Return to base camp."},{"day":5,"from":"Base camp","to":"Stok / Leh","distanceKm":12,"elevationM":3524,"notes":"Descend to Stok village. Drive to Leh."},{"day":6,"from":"Leh","to":"Buffer/rest","distanceKm":0,"elevationM":3524,"notes":"Rest day in Leh. Explore the city."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

COMMIT;
