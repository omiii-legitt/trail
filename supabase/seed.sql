-- Trail Explorer – seed data (CLEAN REWRITE)
-- Run AFTER schema.sql in the Supabase SQL editor.
-- All 51 trails as proper INSERT ... ON CONFLICT (slug) DO NOTHING statements.
-- Batched in groups of ~15 wrapped in BEGIN/COMMIT so one failure does not block the rest.
-- All apostrophes inside string literals are doubled ('').

-- ══════════════════════════════════════════════
-- BATCH 1: India trails 1-5
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kedarkantha','Kedarkantha Peak','India','Uttarakhand',ARRAY[78.1,31.1]::numeric[],
'{"type":"LineString","coordinates":[[78.1,31.1],[78.11,31.12],[78.13,31.15],[78.14,31.18],[78.15,31.2]]}'::jsonb,
12,1800,3800,6,'Moderate',
ARRAY['December','January','February','March','April'],
'Forest permit required at Sankri; available at the forest department check-post. Fee approx Rs 150 per person.',
'Sankri',
'Fly or take a train to Dehradun, then a shared jeep/taxi (~7 hrs) to Sankri via Purola and Mori.',
ARRAY['Trail is snow-covered Dec-Mar; carry micro-spikes and gaiters.','Summit day starts at 2-3 AM; carry headlamps and warm layers.','Acclimatise at Sankri (1900m) before ascending.','Weather can deteriorate quickly in winter; descend if visibility drops.'],
ARRAY['360-degree Himalayan panorama from summit including Swargarohini, Bandarpunch, and Black Peak','Dense oak and rhododendron forests blanketed in snow','Clear skies in winter provide spectacular star-gazing at camps','Relatively short approach makes it ideal for first winter snow treks'],
ARRAY['snow','peak','beginner-friendly','forest'],
'Kedarkantha is one of the most popular winter summit treks in India, rising to 3800m in the Govind Wildlife Sanctuary. The trail winds through snow-laden pine and oak forests before opening onto sweeping Himalayan ridges. The summit rewards trekkers with a 360-degree panorama of peaks including Swargarohini, Bandarpunch, and Kala Nag.',
'Route approximate - based on known waypoints',
'[{"name":"Sankri","coords":[78.1,31.1],"altitudeM":1950},{"name":"Juda Ka Talab","coords":[78.13,31.15],"altitudeM":2708},{"name":"Kedarkantha Base","coords":[78.14,31.18],"altitudeM":3200},{"name":"Kedarkantha Summit","coords":[78.15,31.2],"altitudeM":3800}]'::jsonb,
'[{"day":1,"from":"Dehradun","to":"Sankri","distanceKm":0,"elevationM":1950,"notes":"Drive day"},{"day":2,"from":"Sankri","to":"Juda Ka Talab","distanceKm":4,"elevationM":2708,"notes":"Gradual ascent through pine forest"},{"day":3,"from":"Juda Ka Talab","to":"Kedarkantha Base","distanceKm":3,"elevationM":3200,"notes":"Short hike with views"},{"day":4,"from":"Kedarkantha Base","to":"Summit and back to Sankri","distanceKm":5,"elevationM":3800,"notes":"Summit push starts 2 AM"},{"day":5,"from":"Sankri","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('hampta-pass','Hampta Pass','India','Himachal Pradesh',ARRAY[77.19,32.27]::numeric[],
'{"type":"LineString","coordinates":[[77.19,32.27],[77.22,32.26],[77.26,32.24],[77.3,32.22],[77.35,32.19]]}'::jsonb,
26,2200,4270,5,'Moderate',
ARRAY['June','July','August','September'],
'No specific trek permit required. Entry to Chandratal area requires a permit obtainable in Kaza (Rs 50).',
'Manali',
'Fly to Kullu-Manali Airport (Bhuntar) or take overnight bus from Delhi to Manali. Drive to Jobra (12 km from Manali).',
ARRAY['The pass crossing is usually snow-free by June but can close in heavy snowfall.','River crossings can be dangerous during monsoon; hire a local guide if water levels are high.','Chandratal is at 4300m; acclimatise in Manali (2050m) for at least one day.'],
ARRAY['Dramatic landscape change from green Kullu valley to barren Spiti moonscape','Chandratal (Moon Lake) with its turquoise waters','Views of Deo Tibba and Indrasan peaks'],
ARRAY['pass','lake','snow','glacier'],
'Hampta Pass at 4270m is one of the most scenic crossover treks in Himachal Pradesh, linking the lush Kullu valley with the arid Spiti desert. The contrast in terrain and vegetation within a single trek is unparalleled in the region.',
'Route approximate - based on known waypoints',
'[{"name":"Jobra","coords":[77.19,32.27],"altitudeM":2900},{"name":"Chika","coords":[77.22,32.26],"altitudeM":3100},{"name":"Balu Ka Ghera","coords":[77.26,32.24],"altitudeM":3600},{"name":"Hampta Pass","coords":[77.3,32.22],"altitudeM":4270},{"name":"Shea Goru","coords":[77.35,32.19],"altitudeM":3800}]'::jsonb,
'[{"day":1,"from":"Manali","to":"Chika","distanceKm":5,"elevationM":3100,"notes":"Short drive to Jobra, trek to Chika"},{"day":2,"from":"Chika","to":"Balu Ka Ghera","distanceKm":7,"elevationM":3600,"notes":"Gradual ascent"},{"day":3,"from":"Balu Ka Ghera","to":"Shea Goru","distanceKm":8,"elevationM":4270,"notes":"Cross the pass"},{"day":4,"from":"Shea Goru","to":"Chandratal","distanceKm":6,"elevationM":4300,"notes":"Extension to lake"},{"day":5,"from":"Chandratal","to":"Manali","distanceKm":0,"elevationM":2050,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('valley-of-flowers','Valley of Flowers','India','Uttarakhand',ARRAY[79.56,30.57]::numeric[],
'{"type":"LineString","coordinates":[[79.56,30.57],[79.6,30.62],[79.65,30.68],[79.68,30.72],[79.7,30.76]]}'::jsonb,
38,1800,3658,6,'Moderate',
ARRAY['July','August','September'],
'Entry permit required at Ghangaria; issued by Nanda Devi National Park. Fee Rs 150/day Indians, Rs 600/day foreigners.',
'Joshimath',
'Drive from Rishikesh or Haridwar to Govindghat (~250 km). Helicopter service available from Phata/Sirsi to Ghangaria.',
ARRAY['The valley gets very slippery in rain; wear grippy trekking shoes.','Do not pluck or damage any flowers; it is a UNESCO World Heritage Site.','Leeches are common during monsoon; use salt or repellent.'],
ARRAY['UNESCO World Heritage Site with over 300 species of alpine flowers','Spectacular views of Nilgiri Parbat (6474m)','High possibility of spotting snow leopard and musk deer'],
ARRAY['lake','waterfall','forest','cultural'],
'The Valley of Flowers in Uttarakhand is a UNESCO World Heritage Site renowned for its meadows of endemic alpine flowers stretching beneath permanent snow-capped peaks. Blooming between July and September, the valley transforms into a carpet of primulas, poppies, daisies, and over 300 other species.',
'Route approximate - based on known waypoints',
'[{"name":"Govindghat","coords":[79.56,30.57],"altitudeM":1829},{"name":"Pulna","coords":[79.6,30.62],"altitudeM":2088},{"name":"Ghangaria","coords":[79.65,30.68],"altitudeM":3048},{"name":"Valley entrance","coords":[79.68,30.72],"altitudeM":3352},{"name":"Valley upper end","coords":[79.7,30.76],"altitudeM":3658}]'::jsonb,
'[{"day":1,"from":"Rishikesh","to":"Govindghat","distanceKm":0,"elevationM":1829,"notes":"Drive day"},{"day":2,"from":"Govindghat","to":"Ghangaria","distanceKm":13,"elevationM":3048,"notes":"Trail alongside Pushpavati river"},{"day":3,"from":"Ghangaria","to":"Valley and back","distanceKm":8,"elevationM":3658,"notes":"Day hike into the valley"},{"day":4,"from":"Ghangaria","to":"Hemkund and back","distanceKm":6,"elevationM":4329,"notes":"Side trip"},{"day":5,"from":"Ghangaria","to":"Govindghat","distanceKm":13,"elevationM":1829,"notes":"Retrace route"},{"day":6,"from":"Govindghat","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('hemkund-sahib','Hemkund Sahib','India','Uttarakhand',ARRAY[79.56,30.57]::numeric[],
'{"type":"LineString","coordinates":[[79.56,30.57],[79.6,30.62],[79.65,30.68],[79.66,30.74],[79.67,30.78]]}'::jsonb,
19,1800,4329,2,'Moderate',
ARRAY['June','July','August','September','October'],
'No permit required for the gurudwara. Overnight camping near Hemkund requires Nanda Devi NP permit.',
'Joshimath',
'Drive to Govindghat from Rishikesh (~250 km) or Haridwar. Trek or take a pony to Ghangaria (13 km).',
ARRAY['The route from Ghangaria to Hemkund is very steep; take regular breaks.','Altitude sickness can affect first-time trekkers at 4329m.','Route is open only June-October.'],
ARRAY['Sacred Sikh gurudwara at the shore of a glacial lake at 4329m','Lake surrounded by seven snow-covered peaks','Views of Nilgiri Parbat from the lake shore'],
ARRAY['lake','cultural','temple','snow'],
'Hemkund Sahib is one of the highest Sikh pilgrimage sites in the world, situated at 4329m beside a glacial lake ringed by seven Himalayan peaks. The trek from Ghangaria is steep but short, passing through meadows of wildflowers.',
'Route approximate - based on known waypoints',
'[{"name":"Govindghat","coords":[79.56,30.57],"altitudeM":1829},{"name":"Ghangaria","coords":[79.65,30.68],"altitudeM":3048},{"name":"Hemkund Sahib","coords":[79.67,30.78],"altitudeM":4329}]'::jsonb,
'[{"day":1,"from":"Govindghat","to":"Ghangaria","distanceKm":13,"elevationM":3048,"notes":"Trek along Pushpavati river"},{"day":2,"from":"Ghangaria","to":"Hemkund and back","distanceKm":6,"elevationM":4329,"notes":"Early start for Hemkund. Return to Govindghat"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('roopkund','Roopkund Lake','India','Uttarakhand',ARRAY[79.73,30.07]::numeric[],
'{"type":"LineString","coordinates":[[79.73,30.07],[79.76,30.12],[79.78,30.18],[79.8,30.25],[79.82,30.3]]}'::jsonb,
53,3650,5029,8,'Hard',
ARRAY['May','June','September','October'],
'Forest and national park entry permit required at Lohajung. Fee approx Rs 200/day. Registered guides are mandatory since 2024.',
'Lohajung',
'Take a bus or taxi from Rishikesh/Haridwar to Tharali or Dewal, then to Lohajung (~250 km, 9 hrs).',
ARRAY['Altitude at Roopkund (5029m) requires careful acclimatisation.','The skeletal remains in the lake are human bones; do not disturb them.','Route is very exposed above Patar Nachauni.'],
ARRAY['Mysterious glacial lake containing hundreds of human skeletons dating to 9th century','Vast Bedni and Ali Bugyal high-altitude meadows','Views of Trishul (7120m) and Nanda Ghunti (6309m)'],
ARRAY['lake','snow','pass','peak'],
'Roopkund, the Mystery Lake at 5029m, is one of India''s most iconic and challenging treks. The skeletal remains of several hundred humans visible at the lake''s bottom date to around the 9th century. The trail traverses some of Uttarakhand''s finest bugyals before a steep technical climb to the ridge and lake.',
'Route approximate - based on known waypoints',
'[{"name":"Lohajung","coords":[79.73,30.07],"altitudeM":2270},{"name":"Didna","coords":[79.76,30.12],"altitudeM":2800},{"name":"Bedni Bugyal","coords":[79.78,30.18],"altitudeM":3354},{"name":"Patar Nachauni","coords":[79.8,30.25],"altitudeM":3800},{"name":"Roopkund Lake","coords":[79.82,30.3],"altitudeM":5029}]'::jsonb,
'[{"day":1,"from":"Rishikesh","to":"Lohajung","distanceKm":0,"elevationM":2270,"notes":"Long drive ~9 hrs"},{"day":2,"from":"Lohajung","to":"Didna","distanceKm":9,"elevationM":2800,"notes":"Descent to Wan"},{"day":3,"from":"Didna","to":"Bedni Bugyal","distanceKm":10,"elevationM":3354,"notes":"Gradual ascent"},{"day":4,"from":"Bedni","to":"Patar Nachauni","distanceKm":7,"elevationM":3800,"notes":"Acclimatisation day"},{"day":5,"from":"Patar Nachauni","to":"Roopkund and Bagwabasa","distanceKm":10,"elevationM":5029,"notes":"Summit push"},{"day":6,"from":"Bagwabasa","to":"Bedni","distanceKm":10,"elevationM":3354,"notes":"Return"},{"day":7,"from":"Bedni","to":"Lohajung","distanceKm":17,"elevationM":2270,"notes":"Full descent"},{"day":8,"from":"Lohajung","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- BATCH 2: India trails 6-10
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('har-ki-dun','Har Ki Dun','India','Uttarakhand',ARRAY[77.95,31.17]::numeric[],
'{"type":"LineString","coordinates":[[77.95,31.17],[77.97,31.19],[78.0,31.22],[78.03,31.25],[78.06,31.27]]}'::jsonb,
50,2100,3566,7,'Moderate',
ARRAY['April','May','June','September','October','November'],
'Govind Wildlife Sanctuary entry permit required at Taluka or Sankri forest office. Fee Rs 150 for Indians per day.',
'Sankri',
'Take a bus or jeep from Dehradun to Mori via Purola (~6 hrs), then to Taluka (road-head).',
ARRAY['The valley gets heavy snowfall Nov-March; some trail sections become avalanche-prone.','River crossings on the Supin can be dangerous in snowmelt season.','Carry a tent as tea house availability beyond Osla is limited.'],
ARRAY['Lush cradle valley surrounded by peaks of the Govind Pashu Vihar','Ancient Duryodhan temple in Osla village','Views of Swargarohini (6252m) and Jaundhar Glacier'],
ARRAY['forest','river','cultural','glacier','temple'],
'Har Ki Dun, meaning Valley of Gods, is a cradle-shaped valley in the Govind Wildlife Sanctuary, associated with the Pandavas from the Mahabharata. The valley is famous for the ancient village of Osla with its distinctive wooden temples and views of Swargarohini.',
'Route approximate - based on known waypoints',
'[{"name":"Taluka","coords":[77.95,31.17],"altitudeM":1900},{"name":"Gangar","coords":[77.97,31.19],"altitudeM":2200},{"name":"Osla","coords":[78.0,31.22],"altitudeM":2565},{"name":"Har Ki Dun camp","coords":[78.03,31.25],"altitudeM":3310},{"name":"Har Ki Dun upper meadow","coords":[78.06,31.27],"altitudeM":3566}]'::jsonb,
'[{"day":1,"from":"Dehradun","to":"Taluka","distanceKm":0,"elevationM":1900,"notes":"Drive to Taluka"},{"day":2,"from":"Taluka","to":"Gangar","distanceKm":8,"elevationM":2200,"notes":"Forest trail"},{"day":3,"from":"Gangar","to":"Osla","distanceKm":7,"elevationM":2565,"notes":"Pass traditional villages"},{"day":4,"from":"Osla","to":"Har Ki Dun camp","distanceKm":10,"elevationM":3310,"notes":"Ascent to base of valley"},{"day":5,"from":"Har Ki Dun","to":"Upper valley","distanceKm":6,"elevationM":3566,"notes":"Exploration day"},{"day":6,"from":"Har Ki Dun","to":"Taluka","distanceKm":25,"elevationM":1900,"notes":"Full day return"},{"day":7,"from":"Taluka","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kuari-pass','Kuari Pass','India','Uttarakhand',ARRAY[79.57,30.52]::numeric[],
'{"type":"LineString","coordinates":[[79.57,30.52],[79.56,30.56],[79.54,30.6],[79.53,30.65],[79.52,30.68]]}'::jsonb,
29,1900,4268,5,'Moderate',
ARRAY['November','December','January','February','March','April'],
'No specific trek permit required. Carry ID proof.',
'Joshimath',
'Drive from Rishikesh to Joshimath (~255 km, 9 hrs). Take a local taxi to Auli.',
ARRAY['Trail is snow-covered Nov-April; crampons recommended.','The pass itself is exposed; avoid in high winds.','No facilities above Khulara; carry food and camping gear.'],
ARRAY['Outstanding views of Nanda Devi (7816m), Dronagiri, Kamet, and Mana Peak from the pass','Curzon Trail - one of India''s oldest documented trekking routes','Bugyal of Gorson and Tali with 270-degree mountain views'],
ARRAY['snow','pass','peak','beginner-friendly'],
'Kuari Pass at 4268m, historically known as the Curzon Trail, offers one of the finest Himalayan panoramas accessible to moderate trekkers. The pass frames a sweeping view of Nanda Devi, India''s second-highest peak, along with Dronagiri, Kamet, and Hathi-Ghoda.',
'Route approximate - based on known waypoints',
'[{"name":"Auli","coords":[79.57,30.52],"altitudeM":2519},{"name":"Gorson Bugyal","coords":[79.56,30.56],"altitudeM":3056},{"name":"Tali camp","coords":[79.54,30.6],"altitudeM":3519},{"name":"Kuari Pass","coords":[79.52,30.68],"altitudeM":4268}]'::jsonb,
'[{"day":1,"from":"Rishikesh","to":"Joshimath","distanceKm":0,"elevationM":1890,"notes":"Drive"},{"day":2,"from":"Joshimath","to":"Gorson Bugyal","distanceKm":7,"elevationM":3056,"notes":"Take gondola to Auli, trek to Gorson"},{"day":3,"from":"Gorson","to":"Tali camp","distanceKm":9,"elevationM":3519,"notes":"Through oak and open meadows"},{"day":4,"from":"Tali","to":"Kuari Pass and Auli","distanceKm":13,"elevationM":4268,"notes":"Summit day"},{"day":5,"from":"Auli","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('chopta-tungnath','Chopta-Tungnath-Chandrashila','India','Uttarakhand',ARRAY[79.4,30.5]::numeric[],
'{"type":"LineString","coordinates":[[79.4,30.5],[79.41,30.52],[79.42,30.54],[79.43,30.56]]}'::jsonb,
8,1000,4090,2,'Easy',
ARRAY['April','May','June','October','November','December','January','February'],
'No permit required. Tungnath temple charges a nominal entry fee.',
'Ukhimath',
'Drive from Rishikesh to Chopta via Ukhimath (~220 km, 8 hrs).',
ARRAY['Trail is well-paved with stone steps up to Tungnath.','Chandrashila summit is exposed and cold; carry windproof layers.','Start early to catch clear morning views from Chandrashila.'],
ARRAY['Tungnath, the highest Shiva temple in the world (3680m)','360-degree panorama from Chandrashila summit including Nanda Devi and Trishul','Chopta meadow - Uttarakhand''s mini Switzerland','Dense rhododendron forest ablaze in April'],
ARRAY['peak','temple','cultural','snow','beginner-friendly','forest'],
'The Chopta-Tungnath-Chandrashila circuit offers a world-class mountain panorama with minimal physical effort. Tungnath at 3680m is the highest of the five Panch Kedar Shiva temples. From Chandrashila summit at 4090m, a 360-degree view spans Nanda Devi, Trishul, and Kedarnath Peak.',
'Route approximate - based on known waypoints',
'[{"name":"Chopta","coords":[79.4,30.5],"altitudeM":2680},{"name":"Tungnath Temple","coords":[79.42,30.54],"altitudeM":3680},{"name":"Chandrashila Summit","coords":[79.43,30.56],"altitudeM":4090}]'::jsonb,
'[{"day":1,"from":"Rishikesh","to":"Chopta","distanceKm":0,"elevationM":2680,"notes":"Drive to Chopta. Short acclimatisation walk"},{"day":2,"from":"Chopta","to":"Chandrashila summit and return","distanceKm":8,"elevationM":4090,"notes":"Trek up stone steps to Tungnath, continue to summit"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('brahmatal','Brahmatal Trek','India','Uttarakhand',ARRAY[79.73,30.07]::numeric[],
'{"type":"LineString","coordinates":[[79.73,30.07],[79.74,30.1],[79.75,30.14],[79.76,30.18],[79.77,30.2]]}'::jsonb,
22,2300,3800,6,'Moderate',
ARRAY['December','January','February','March'],
'Forest permit required at Lohajung. Fee approx Rs 150/day.',
'Lohajung',
'Drive from Rishikesh to Lohajung via Tharali (~250 km, 9 hrs).',
ARRAY['Deep snow possible in Jan-Feb; hire a local guide.','Frozen lake surface at Brahmatal is slippery; approach with caution.','No phone signal beyond Lohajung in most areas.'],
ARRAY['Frozen Brahmatal and Bekaltal lakes in winter','Unobstructed views of Mt. Trishul and Nanda Ghunti from Brahmatal top','Snow-laden oak and rhododendron forests'],
ARRAY['lake','snow','pass','forest'],
'Brahmatal Trek is one of the best high-altitude winter treks for those comfortable with snow but not requiring technical climbing skills. At the top (3800m), the lake is usually frozen and the views of Trishul and Nanda Ghunti are spectacular.',
'Route approximate - based on known waypoints',
'[{"name":"Lohajung","coords":[79.73,30.07],"altitudeM":2270},{"name":"Bekaltal","coords":[79.75,30.14],"altitudeM":2900},{"name":"Brahmatal camp","coords":[79.76,30.18],"altitudeM":3350},{"name":"Brahmatal Top","coords":[79.77,30.2],"altitudeM":3800}]'::jsonb,
'[{"day":1,"from":"Rishikesh","to":"Lohajung","distanceKm":0,"elevationM":2270,"notes":"Drive day"},{"day":2,"from":"Lohajung","to":"Bekaltal","distanceKm":8,"elevationM":2900,"notes":"Forest trail"},{"day":3,"from":"Bekaltal","to":"Brahmatal camp","distanceKm":6,"elevationM":3350,"notes":"Snow-covered oaks"},{"day":4,"from":"Brahmatal","to":"Summit and Lohajung","distanceKm":8,"elevationM":3800,"notes":"Early summit push"},{"day":5,"from":"Lohajung","to":"Rishikesh","distanceKm":0,"elevationM":356,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('dodital-darwa','Dodital-Darwa Pass','India','Uttarakhand',ARRAY[78.18,30.73]::numeric[],
'{"type":"LineString","coordinates":[[78.18,30.73],[78.2,30.77],[78.22,30.82],[78.24,30.87],[78.26,30.9]]}'::jsonb,
42,2500,4110,7,'Moderate',
ARRAY['May','June','September','October'],
'Uttarkashi forest department permit required at Sangamchatti. Fee approx Rs 150/day.',
'Uttarkashi',
'Drive from Rishikesh to Uttarkashi (~150 km), then to Sangamchatti (~35 km).',
ARRAY['Darwa Pass can be snowbound in early season.','The descent from Darwa Pass to Hanuman Chatti is steep and slippery.','Fishing in Dodital requires a fishing permit; it is a trout reserve.'],
ARRAY['Dodital lake, legendary birthplace of Lord Ganesha, rich with mahseer and trout','Dense deodar forest around the lake','Views of Bandarpunch and Kalanag from Darwa Pass'],
ARRAY['lake','pass','forest','cultural','temple'],
'Dodital is a serene lake at 3307m believed in Hindu tradition to be the birthplace of Lord Ganesha. The trek continues over Darwa Pass at 4110m, linking the Uttarkashi side with the Govind Sanctuary. The combined circuit passes through pristine mixed forests.',
'Route approximate - based on known waypoints',
'[{"name":"Sangamchatti","coords":[78.18,30.73],"altitudeM":1900},{"name":"Agoda","coords":[78.2,30.77],"altitudeM":2200},{"name":"Dodital Lake","coords":[78.22,30.82],"altitudeM":3307},{"name":"Darwa Pass","coords":[78.24,30.87],"altitudeM":4110},{"name":"Hanuman Chatti","coords":[78.26,30.9],"altitudeM":2400}]'::jsonb,
'[{"day":1,"from":"Uttarkashi","to":"Sangamchatti","distanceKm":0,"elevationM":1900,"notes":"Drive"},{"day":2,"from":"Sangamchatti","to":"Agoda","distanceKm":7,"elevationM":2200,"notes":"Forest walk"},{"day":3,"from":"Agoda","to":"Dodital","distanceKm":10,"elevationM":3307,"notes":"Steep ascent"},{"day":4,"from":"Dodital","to":"Darwa Top camp","distanceKm":7,"elevationM":4000,"notes":"Ascent to high camp"},{"day":5,"from":"Darwa Top","to":"Hanuman Chatti","distanceKm":12,"elevationM":4110,"notes":"Cross pass"},{"day":6,"from":"Hanuman Chatti","to":"Sankri","distanceKm":6,"elevationM":1900,"notes":"Exit trek"},{"day":7,"from":"Sankri","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- BATCH 3: India trails 11-15
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('beas-kund','Beas Kund','India','Himachal Pradesh',ARRAY[77.14,32.3]::numeric[],
'{"type":"LineString","coordinates":[[77.14,32.3],[77.14,32.33],[77.15,32.35],[77.16,32.37]]}'::jsonb,
14,900,3540,3,'Moderate',
ARRAY['June','July','August','September'],
'No permit required. Carry ID proof.',
'Manali',
'Drive from Manali to Solang Nala (~14 km). Trek starts from the cable car base.',
ARRAY['The lake area is prone to lightning in afternoon storms; start early.','No permanent facilities at the lake; carry all food and water.'],
ARRAY['Beas Kund - the glacial source of the Beas river','Views of Hanuman Tibba (5982m) and Seven Sisters peaks','Dhundhi meadow campsite with great mountain views'],
ARRAY['lake','glacier','snow','beginner-friendly'],
'Beas Kund is a glacial lake at 3540m marking the mythological source of the Beas river. The trek from Solang Nala is short and accessible, making it ideal for trekkers based in Manali with limited time. Dhundhi is a popular overnight camp surrounded by high pastures grazed by Gaddi shepherds.',
'Route approximate - based on known waypoints',
'[{"name":"Solang Nala","coords":[77.14,32.3],"altitudeM":2480},{"name":"Dhundhi","coords":[77.14,32.33],"altitudeM":2887},{"name":"Beas Kund","coords":[77.16,32.37],"altitudeM":3540}]'::jsonb,
'[{"day":1,"from":"Manali","to":"Dhundhi","distanceKm":7,"elevationM":2887,"notes":"Drive to Solang Nala, trek to Dhundhi"},{"day":2,"from":"Dhundhi","to":"Beas Kund and back","distanceKm":7,"elevationM":3540,"notes":"Morning push to the lake"},{"day":3,"from":"Dhundhi","to":"Manali","distanceKm":7,"elevationM":2050,"notes":"Trek back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('triund','Triund','India','Himachal Pradesh',ARRAY[76.32,32.24]::numeric[],
'{"type":"LineString","coordinates":[[76.32,32.24],[76.33,32.26],[76.34,32.28],[76.35,32.3]]}'::jsonb,
9,950,2875,2,'Easy',
ARRAY['March','April','May','June','September','October','November'],
'No permit required. Camping at Triund top requires permission from HPFD. Fee Rs 50 per tent.',
'McLeod Ganj',
'McLeod Ganj is 7 km from Dharamshala. Trek starts from Dharamkot or Gallu Devi temple.',
ARRAY['Very popular trail; can get crowded on weekends.','Litter is a problem; carry out all waste.','Snowfall possible Nov-Feb.'],
ARRAY['Front-row view of the Dhauladhar range from the ridge','Proximity to Dharamshala and McLeod Ganj','Spectacular sunrise over the Kangra valley'],
ARRAY['peak','beginner-friendly','cultural','snow'],
'Triund is the most accessible high-altitude ridge camp in Himachal Pradesh, perched at 2875m with an unobstructed view of the Dhauladhar peaks behind Dharamshala. The trail from McLeod Ganj passes through oak and rhododendron forests before emerging onto the open ridge.',
'Route approximate - based on known waypoints',
'[{"name":"McLeod Ganj","coords":[76.32,32.24],"altitudeM":1457},{"name":"Magic View Cafe","coords":[76.33,32.26],"altitudeM":1800},{"name":"Triund Top","coords":[76.35,32.3],"altitudeM":2875}]'::jsonb,
'[{"day":1,"from":"McLeod Ganj","to":"Triund Top","distanceKm":9,"elevationM":2875,"notes":"Well-marked trail through forest. Overnight camp."},{"day":2,"from":"Triund","to":"McLeod Ganj","distanceKm":9,"elevationM":1457,"notes":"Watch sunrise. Descend."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kheerganga','Kheerganga','India','Himachal Pradesh',ARRAY[77.37,31.98]::numeric[],
'{"type":"LineString","coordinates":[[77.37,31.98],[77.38,32.01],[77.39,32.04],[77.4,32.07]]}'::jsonb,
12,900,2960,2,'Easy',
ARRAY['May','June','July','August','September','October'],
'No permit required. Camping at Kheerganga is in designated areas.',
'Kasol',
'Take a bus or taxi from Bhuntar to Kasol (~30 km), then to Barshaini (~20 km).',
ARRAY['The trail can get very crowded in summer; start early.','Hot spring water is very hot; test temperature before bathing.','Trail is slippery in rain.'],
ARRAY['Natural hot spring at Kheerganga with views of the Parvati peaks','Shiva temple and legend of Shiva meditating at Kheerganga'],
ARRAY['waterfall','river','temple','forest','beginner-friendly','cultural'],
'Kheerganga is a pilgrim and trekker favourite at the top of the Parvati Valley, famous for its natural hot spring where Lord Shiva is said to have meditated. The trail from Barshaini follows the Parvati river through dense forest.',
'Route approximate - based on known waypoints',
'[{"name":"Barshaini","coords":[77.37,31.98],"altitudeM":1900},{"name":"Nakthan village","coords":[77.38,32.01],"altitudeM":2200},{"name":"Kheerganga","coords":[77.4,32.07],"altitudeM":2960}]'::jsonb,
'[{"day":1,"from":"Kasol","to":"Kheerganga","distanceKm":12,"elevationM":2960,"notes":"Trek through Parvati valley. Soak in hot spring."},{"day":2,"from":"Kheerganga","to":"Barshaini","distanceKm":12,"elevationM":1900,"notes":"Morning view, then descend."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('bhrigu-lake','Bhrigu Lake','India','Himachal Pradesh',ARRAY[77.21,32.26]::numeric[],
'{"type":"LineString","coordinates":[[77.21,32.26],[77.22,32.29],[77.23,32.32],[77.24,32.35]]}'::jsonb,
22,1600,4300,4,'Moderate',
ARRAY['May','June','July','August','September','October'],
'No permit required.',
'Manali',
'Drive 15 km from Manali to Gulaba on the Manali-Rohtang road.',
ARRAY['The lake can be frozen until late June.','Altitude of 4300m requires at least one night acclimatisation at Manali.','No facilities above Gulaba; carry all food and camping supplies.'],
ARRAY['Sacred lake at 4300m mentioned in the Mahabharata, associated with sage Bhrigu','Vast alpine meadows on the approach','Views of Deo Tibba, Gepan, and Rohtang peaks'],
ARRAY['lake','snow','peak','cultural'],
'Bhrigu Lake at 4300m is a sacred glacial lake near Manali mentioned in Hindu scriptures as the site where the sage Bhrigu meditated. The lake sits in a wide alpine bowl above the treeline, surrounded by rolling meadows and distant snow peaks.',
'Route approximate - based on known waypoints',
'[{"name":"Gulaba","coords":[77.21,32.26],"altitudeM":3050},{"name":"Rola Kholi","coords":[77.22,32.29],"altitudeM":3500},{"name":"Upper meadow camp","coords":[77.23,32.32],"altitudeM":4000},{"name":"Bhrigu Lake","coords":[77.24,32.35],"altitudeM":4300}]'::jsonb,
'[{"day":1,"from":"Manali","to":"Rola Kholi","distanceKm":7,"elevationM":3500,"notes":"Drive to Gulaba, trek to Rola Kholi"},{"day":2,"from":"Rola Kholi","to":"Upper camp","distanceKm":7,"elevationM":4000,"notes":"Gradual ascent"},{"day":3,"from":"Upper camp","to":"Bhrigu Lake and back","distanceKm":8,"elevationM":4300,"notes":"Morning push to lake"},{"day":4,"from":"Rola Kholi","to":"Manali","distanceKm":7,"elevationM":2050,"notes":"Descend"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('pin-parvati','Pin Parvati Pass','India','Himachal Pradesh',ARRAY[77.72,31.93]::numeric[],
'{"type":"LineString","coordinates":[[77.72,31.93],[77.68,31.97],[77.63,32.02],[77.57,32.06],[77.5,32.08]]}'::jsonb,
110,5000,5319,11,'Expert',
ARRAY['July','August','September'],
'No permit required for Indian nationals. The route passes through Great Himalayan National Park buffer zone.',
'Kaza',
'Start from Pulga village in Parvati Valley. Exit at Mudh village in Pin Valley, Spiti.',
ARRAY['The pass at 5319m requires crampons and ice axes; a qualified guide is strongly recommended.','River crossings of the Parvati are very dangerous in July-August peak snowmelt.','Weather window on the pass is narrow.'],
ARRAY['One of the most dramatic high-altitude passes in India linking green Parvati with barren Spiti','Mantalai Lake (4150m), a high-altitude jewel before the final climb','Complete isolation and true wilderness experience'],
ARRAY['pass','glacier','lake','snow','peak'],
'Pin Parvati Pass at 5319m is one of India''s most demanding and rewarding high-altitude crossings, connecting the verdant Parvati Valley with the stark desert of Spiti. The 11-day route involves multiple technical glacier crossings and sustained altitude above 4000m.',
'Route approximate - based on known waypoints',
'[{"name":"Pulga","coords":[77.72,31.93],"altitudeM":2650},{"name":"Khirganga","coords":[77.68,31.97],"altitudeM":3050},{"name":"Thakur Kuan","coords":[77.63,32.02],"altitudeM":3800},{"name":"Mantalai Lake","coords":[77.57,32.06],"altitudeM":4150},{"name":"Pin Parvati Pass","coords":[77.5,32.08],"altitudeM":5319}]'::jsonb,
'[{"day":1,"from":"Pulga","to":"Khirganga","distanceKm":10,"elevationM":3050,"notes":"Trek through forest"},{"day":2,"from":"Khirganga","to":"Tunda Bhuj","distanceKm":11,"elevationM":3350,"notes":"Forest thins"},{"day":3,"from":"Tunda Bhuj","to":"Thakur Kuan","distanceKm":12,"elevationM":3800,"notes":"High altitude zone"},{"day":4,"from":"Thakur Kuan","to":"Mantalai Lake","distanceKm":10,"elevationM":4150,"notes":"River crossings"},{"day":5,"from":"Mantalai","to":"Acclimatisation","distanceKm":0,"elevationM":4150,"notes":"Rest day"},{"day":6,"from":"Mantalai","to":"High camp","distanceKm":8,"elevationM":4800,"notes":"Glacier approach"},{"day":7,"from":"High camp","to":"Spiti camp","distanceKm":10,"elevationM":5319,"notes":"Cross the pass"},{"day":8,"from":"Spiti camp","to":"Mudh","distanceKm":25,"elevationM":3700,"notes":"Long descent"},{"day":9,"from":"Mudh","to":"Kaza","distanceKm":0,"elevationM":3800,"notes":"Drive to Kaza"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- BATCH 4: India trails 16-20
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('rupin-pass','Rupin Pass','India','Himachal Pradesh / Uttarakhand',ARRAY[77.76,31.37]::numeric[],
'{"type":"LineString","coordinates":[[77.76,31.37],[77.73,31.42],[77.7,31.47],[77.67,31.52],[77.63,31.56]]}'::jsonb,
52,3200,4650,8,'Hard',
ARRAY['May','June','September','October'],
'No permit required from Dhaula side. Uttarkashi forest check-post at Jakha requires registration.',
'Dhaula',
'Drive from Dehradun to Dhaula in Himachal Pradesh via Nahan and Renuka Ji (~220 km).',
ARRAY['The snow bridge above Rupin waterfall is a technical section; local guide recommended.','The pass requires crampons in May-early June.','River crossings of the Rupin can be dangerous in snowmelt.'],
ARRAY['The hanging village of Jakha perched on a cliff face','Rupin waterfall tumbling from under a natural snow bridge in early season','Dramatic snow walls flanking the pass in May'],
ARRAY['pass','waterfall','snow','river','glacier'],
'Rupin Pass at 4650m is considered one of the most dramatic treks in the Himalayan foothills, famous for a frozen waterfall that the trail passes beneath in early season. The route begins in the lush lower Rupin valley, rises through the hanging village of Jakha, and culminates in a high-camp glacier approach to the pass.',
'Route approximate - based on known waypoints',
'[{"name":"Dhaula","coords":[77.76,31.37],"altitudeM":1830},{"name":"Sewa","coords":[77.73,31.42],"altitudeM":2380},{"name":"Jakha village","coords":[77.7,31.47],"altitudeM":2800},{"name":"Rupin waterfall camp","coords":[77.67,31.52],"altitudeM":3650},{"name":"Rupin Pass","coords":[77.63,31.56],"altitudeM":4650}]'::jsonb,
'[{"day":1,"from":"Dehradun","to":"Dhaula","distanceKm":0,"elevationM":1830,"notes":"Drive"},{"day":2,"from":"Dhaula","to":"Sewa","distanceKm":10,"elevationM":2380,"notes":"Forest and terraced fields"},{"day":3,"from":"Sewa","to":"Jakha","distanceKm":10,"elevationM":2800,"notes":"Dramatic trail to hanging village"},{"day":4,"from":"Jakha","to":"Rupin waterfall camp","distanceKm":10,"elevationM":3650,"notes":"Spectacular waterfall section"},{"day":5,"from":"Waterfall","to":"High camp","distanceKm":8,"elevationM":4400,"notes":"Steep moraine ascent"},{"day":6,"from":"High camp","to":"Sangla camp","distanceKm":10,"elevationM":4650,"notes":"Cross Rupin Pass"},{"day":7,"from":"Sangla camp","to":"Naitwar","distanceKm":14,"elevationM":2200,"notes":"Long descent"},{"day":8,"from":"Naitwar","to":"Dehradun","distanceKm":0,"elevationM":640,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('chandrakhani-pass','Chandrakhani Pass','India','Himachal Pradesh',ARRAY[77.17,32.11]::numeric[],
'{"type":"LineString","coordinates":[[77.17,32.11],[77.14,32.14],[77.11,32.17],[77.08,32.2]]}'::jsonb,
35,2200,3660,4,'Moderate',
ARRAY['May','June','July','August','September','October'],
'No permit required.',
'Naggar',
'Drive from Manali to Naggar (~22 km, 45 min).',
ARRAY['The pass is usually snow-free from May.','Carry enough water as sources above Naggar are limited.','Descent to Malana valley is steep.'],
ARRAY['Stunning views of Deo Tibba, Pir Panjal, and Kullu valley','The ancient and reclusive Malana village with its unique democratic tradition','Chandrakhani meadows with wildflowers'],
ARRAY['pass','cultural','forest','peak'],
'Chandrakhani Pass at 3660m is a beautiful day-crossover pass connecting Kullu valley with the hidden Malana valley. The trail from Naggar ascends through terraced fields, dense forests, and open meadows. Descent into the Malana valley leads to Malana village, believed to be a descendant of Alexander the Great''s soldiers.',
'Route approximate - based on known waypoints',
'[{"name":"Naggar","coords":[77.17,32.11],"altitudeM":1760},{"name":"Rumsu","coords":[77.14,32.14],"altitudeM":2200},{"name":"Chandrakhani Pass","coords":[77.11,32.17],"altitudeM":3660},{"name":"Malana village","coords":[77.08,32.2],"altitudeM":2652}]'::jsonb,
'[{"day":1,"from":"Manali","to":"Rumsu camp","distanceKm":10,"elevationM":2200,"notes":"Drive to Naggar, trek to forest camp"},{"day":2,"from":"Rumsu","to":"Pass camp","distanceKm":10,"elevationM":3660,"notes":"Ascent to pass"},{"day":3,"from":"Pass","to":"Malana village","distanceKm":8,"elevationM":2652,"notes":"Steep descent"},{"day":4,"from":"Malana","to":"Kasol","distanceKm":7,"elevationM":1580,"notes":"Trek to road"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('sar-pass','Sar Pass','India','Himachal Pradesh',ARRAY[77.31,31.99]::numeric[],
'{"type":"LineString","coordinates":[[77.31,31.99],[77.29,32.03],[77.27,32.07],[77.25,32.1],[77.22,32.13]]}'::jsonb,
48,2300,4250,5,'Moderate',
ARRAY['May','June'],
'No government permit required. Many operators require booking through YHAI or registered agents.',
'Kasol',
'Take a bus from Bhuntar/Kullu to Kasol (~30 km). Trek starts at Kasol.',
ARRAY['Deep snow (3-5m) covers the trail in May; group travel and guide mandatory.','The steep snow descent from Sar Pass to Biskeri Thatch requires careful footing.'],
ARRAY['Sar Lake, a beautiful high-altitude lake just below the pass','Snow sliding down the slope on the Sar Pass descent','Dense forest and village of Grahan on the approach'],
ARRAY['pass','lake','snow','forest'],
'Sar Pass at 4250m is one of the most popular organised treks in Himachal Pradesh. The route passes through the charming village of Grahan, dense conifer forests, and wide snow meadows. The highlight for many is the thrilling descent by sliding down the snow slopes below the pass.',
'Route approximate - based on known waypoints',
'[{"name":"Kasol","coords":[77.31,31.99],"altitudeM":1580},{"name":"Grahan village","coords":[77.29,32.03],"altitudeM":2250},{"name":"Min Thatch","coords":[77.27,32.07],"altitudeM":3150},{"name":"Sar Pass","coords":[77.25,32.1],"altitudeM":4250},{"name":"Biskeri Thatch","coords":[77.22,32.13],"altitudeM":3100}]'::jsonb,
'[{"day":1,"from":"Kasol","to":"Grahan","distanceKm":9,"elevationM":2250,"notes":"Trek through forest"},{"day":2,"from":"Grahan","to":"Min Thatch","distanceKm":10,"elevationM":3150,"notes":"Snow appears"},{"day":3,"from":"Min Thatch","to":"Sar Lake camp","distanceKm":10,"elevationM":4000,"notes":"Deep snow in May"},{"day":4,"from":"Sar Lake","to":"Biskeri Thatch","distanceKm":10,"elevationM":4250,"notes":"Cross Sar Pass"},{"day":5,"from":"Biskeri","to":"Kasol","distanceKm":9,"elevationM":1580,"notes":"Forest descent"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kashmir-great-lakes','Kashmir Great Lakes','India','Jammu & Kashmir',ARRAY[75.29,34.3]::numeric[],
'{"type":"LineString","coordinates":[[75.29,34.3],[75.22,34.25],[75.14,34.2],[75.06,34.15],[74.98,34.12]]}'::jsonb,
72,4700,4300,7,'Hard',
ARRAY['July','August','September'],
'Inner Line Permit not required for the lake circuit. Register at the tourism office in Sonamarg. Guide mandatory.',
'Sonamarg',
'Fly to Srinagar, then take a taxi or bus to Sonamarg (~80 km, 2.5 hrs).',
ARRAY['Political and security conditions in Kashmir should be verified before travel.','The route crosses multiple high passes; acclimatisation at Sonamarg is essential.','Carry sufficient food for 7 days.'],
ARRAY['Seven stunning alpine lakes including Vishansar, Krishansar, Gadsar, and Gangabal','Traversal of Gadsar Pass (4344m) with views into the Gangabal basin','Pristine and remote wilderness with very few other trekkers'],
ARRAY['lake','pass','snow','peak'],
'The Kashmir Great Lakes Trek is widely regarded as one of the most beautiful treks in the entire Indian subcontinent, linking a series of seven sapphire and turquoise alpine lakes across high passes. Vishansar and Krishansar lakes sit side by side at 3800m in a glacial amphitheatre of surpassing beauty.',
'Route approximate - based on known waypoints',
'[{"name":"Sonamarg","coords":[75.29,34.3],"altitudeM":2740},{"name":"Nichnai","coords":[75.22,34.25],"altitudeM":3500},{"name":"Vishansar Lake","coords":[75.14,34.2],"altitudeM":3800},{"name":"Gadsar Lake","coords":[75.06,34.15],"altitudeM":3600},{"name":"Gangabal Lake","coords":[74.98,34.12],"altitudeM":3576}]'::jsonb,
'[{"day":1,"from":"Srinagar","to":"Sonamarg","distanceKm":0,"elevationM":2740,"notes":"Drive to Sonamarg"},{"day":2,"from":"Sonamarg","to":"Nichnai","distanceKm":10,"elevationM":3500,"notes":"Cross Nichnai Pass"},{"day":3,"from":"Nichnai","to":"Vishansar Lake","distanceKm":11,"elevationM":3800,"notes":"Descend to twin lakes"},{"day":4,"from":"Vishansar","to":"Gadsar","distanceKm":12,"elevationM":4344,"notes":"Cross Gadsar Pass"},{"day":5,"from":"Gadsar","to":"Gangabal","distanceKm":13,"elevationM":3576,"notes":"Pass Satsar lakes"},{"day":6,"from":"Gangabal","to":"Trunkhal","distanceKm":11,"elevationM":3100,"notes":"Cross Zaj Pass"},{"day":7,"from":"Trunkhal","to":"Naranag","distanceKm":15,"elevationM":2250,"notes":"Descend to Naranag. Drive to Srinagar"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('tarsar-marsar','Tarsar Marsar','India','Jammu & Kashmir',ARRAY[75.26,34.09]::numeric[],
'{"type":"LineString","coordinates":[[75.26,34.09],[75.22,34.11],[75.17,34.13],[75.13,34.15],[75.1,34.17]]}'::jsonb,
46,2600,4200,6,'Moderate',
ARRAY['July','August','September'],
'Register at the forest check-post at Aru. No special permit for Indian nationals.',
'Pahalgam',
'Fly to Srinagar, taxi to Pahalgam (~96 km). Trek starts at Aru village.',
ARRAY['Check security situation in Kashmir before planning travel.','River crossings of the Lidder can be difficult in July-August.'],
ARRAY['Twin alpine lakes Tarsar (3720m) and Marsar (3850m) of extraordinary beauty','Meadows of Lidderwat and Shekwas with views of Kolahoi glacier'],
ARRAY['lake','pass','glacier','snow'],
'The Tarsar Marsar trek circles two stunning alpine lakes in Kashmir''s Lidder valley. Each lake has a distinct character: Tarsar is an intensely blue glacial cirque lake, while Marsar sits in a wider rocky bowl. The route between them crosses a ridge at over 4000m.',
'Route approximate - based on known waypoints',
'[{"name":"Aru Valley","coords":[75.26,34.09],"altitudeM":2414},{"name":"Lidderwat","coords":[75.22,34.11],"altitudeM":3200},{"name":"Shekwas","coords":[75.17,34.13],"altitudeM":3600},{"name":"Tarsar Lake","coords":[75.13,34.15],"altitudeM":3720},{"name":"Marsar Lake","coords":[75.1,34.17],"altitudeM":3850}]'::jsonb,
'[{"day":1,"from":"Pahalgam","to":"Lidderwat","distanceKm":11,"elevationM":3200,"notes":"Trek up Lidder valley"},{"day":2,"from":"Lidderwat","to":"Shekwas","distanceKm":10,"elevationM":3600,"notes":"High meadow camp"},{"day":3,"from":"Shekwas","to":"Tarsar Lake","distanceKm":7,"elevationM":3720,"notes":"Cross ridge to Tarsar"},{"day":4,"from":"Tarsar","to":"Marsar Lake","distanceKm":7,"elevationM":3850,"notes":"Cross Tarsar ridge"},{"day":5,"from":"Marsar","to":"Aru","distanceKm":11,"elevationM":2414,"notes":"Descent via Homwas"},{"day":6,"from":"Aru","to":"Pahalgam","distanceKm":0,"elevationM":2130,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- BATCH 5: India trails 21-25 (Ladakh + East)
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('markha-valley','Markha Valley','India','Ladakh',ARRAY[77.46,33.82]::numeric[],
'{"type":"LineString","coordinates":[[77.46,33.82],[77.5,33.85],[77.55,33.9],[77.6,33.95],[77.65,34.0]]}'::jsonb,
80,3100,5150,8,'Hard',
ARRAY['June','July','August','September'],
'Inner Line Permit required; available online or at Leh DC office (Rs 400 for 7 days).',
'Leh',
'Fly to Leh airport. Drive to Chilling (60 km from Leh, ~2 hrs). River crossing by rope bridge to start the trek.',
ARRAY['Altitude at Kongmaru La pass (5150m) requires 3+ days acclimatisation in Leh.','Carry AMS medication.','River crossings in the Markha gorge can be knee-deep in July snowmelt.'],
ARRAY['Kongmaru La pass (5150m) with views of Kang Yatze (6400m)','Ancient Markha village and Thachungtse monastery','Dramatic Markha gorge with towering canyon walls'],
ARRAY['pass','peak','river','cultural','desert'],
'The Markha Valley trek is the classic Ladakh wilderness walk, traversing a remote side valley of the Zanskar range from Chilling to Hemis. The route crosses two major passes - Ganda La at 4965m and Kongmaru La at 5150m - and passes through ancient mud-brick villages in a landscape of stark red cliffs.',
'Route approximate - based on known waypoints',
'[{"name":"Chilling","coords":[77.46,33.82],"altitudeM":3200},{"name":"Skiu","coords":[77.5,33.85],"altitudeM":3350},{"name":"Markha village","coords":[77.55,33.9],"altitudeM":3800},{"name":"Nimaling","coords":[77.6,33.95],"altitudeM":4700},{"name":"Kongmaru La","coords":[77.65,34.0],"altitudeM":5150}]'::jsonb,
'[{"day":1,"from":"Leh","to":"Skiu","distanceKm":10,"elevationM":3350,"notes":"Drive to Chilling, cross rope bridge"},{"day":2,"from":"Skiu","to":"Markha village","distanceKm":15,"elevationM":3800,"notes":"Follow Markha gorge"},{"day":3,"from":"Markha","to":"Hankar","distanceKm":12,"elevationM":4000,"notes":"Valley widens"},{"day":4,"from":"Hankar","to":"Nimaling","distanceKm":10,"elevationM":4700,"notes":"High meadow"},{"day":5,"from":"Nimaling","to":"Hemis via Kongmaru La","distanceKm":18,"elevationM":5150,"notes":"Cross Kongmaru La"},{"day":6,"from":"Hemis","to":"Leh","distanceKm":0,"elevationM":3524,"notes":"Drive to Leh"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('stok-kangri','Stok Kangri','India','Ladakh',ARRAY[77.62,34.07]::numeric[],
'{"type":"LineString","coordinates":[[77.62,34.07],[77.61,34.1],[77.6,34.13],[77.59,34.17],[77.58,34.19]]}'::jsonb,
42,3000,6153,6,'Expert',
ARRAY['July','August','September'],
'Inner Line Permit plus a special mountaineering permit from IMF required. Hire a registered high-altitude guide.',
'Leh',
'Drive from Leh to Stok village (15 km, 30 min). Trek starts from Stok Palace area.',
ARRAY['The summit at 6153m requires excellent acclimatisation; minimum 5 days in Leh.','Technical glacier/snow slopes near the summit require crampons and ice axe.','HACE/HAPE are real risks above 5500m.'],
ARRAY['Summit at 6153m - one of the highest non-technical peaks accessible to trekkers in India','Views encompassing entire Zanskar range, Ladakh range, and even K2 on clear days'],
ARRAY['peak','glacier','snow','pass'],
'Stok Kangri at 6153m is the highest peak in the Stok range near Leh and one of the most accessible 6000m summits in India. The final 500m involves steep snow slopes, crevasse navigation, and a cornice near the summit. The view from the summit encompasses the entire Ladakh and Zanskar ranges.',
'Route approximate - based on known waypoints',
'[{"name":"Stok village","coords":[77.62,34.07],"altitudeM":3480},{"name":"Stok base camp","coords":[77.6,34.13],"altitudeM":4800},{"name":"High camp","coords":[77.59,34.17],"altitudeM":5700},{"name":"Stok Kangri Summit","coords":[77.58,34.19],"altitudeM":6153}]'::jsonb,
'[{"day":1,"from":"Leh","to":"Base camp","distanceKm":12,"elevationM":4800,"notes":"Drive to Stok. Trek to base camp."},{"day":2,"from":"Base camp","to":"Acclimatisation","distanceKm":6,"elevationM":5000,"notes":"Explore above base camp"},{"day":3,"from":"Base camp","to":"High camp","distanceKm":8,"elevationM":5700,"notes":"Carry loads to high camp"},{"day":4,"from":"High camp","to":"Summit and back to base","distanceKm":10,"elevationM":6153,"notes":"Summit push from midnight"},{"day":5,"from":"Base camp","to":"Leh","distanceKm":12,"elevationM":3524,"notes":"Descend"},{"day":6,"from":"Leh","to":"Buffer","distanceKm":0,"elevationM":3524,"notes":"Rest day"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('chadar','Chadar Trek','India','Ladakh',ARRAY[77.46,33.82]::numeric[],
'{"type":"LineString","coordinates":[[77.46,33.82],[77.38,33.78],[77.3,33.74],[77.22,33.7],[77.14,33.66]]}'::jsonb,
62,300,3200,9,'Hard',
ARRAY['January','February'],
'Inner Line Permit required. Check current regulations with Leh District Collectorate. Registered guide mandatory.',
'Leh',
'Drive from Leh to Chilling on the Leh-Srinagar highway (~60 km). Road is fully open in winter.',
ARRAY['Temperatures drop to -20C to -30C at night; extreme cold weather gear is mandatory.','The ice can crack and shift without warning; always probe ahead with a pole.','No rescue or communication possible in the gorge.'],
ARRAY['Walking on the frozen Zanskar river through a 300m deep gorge for 62 km','Overnight camping in caves carved into the canyon walls','Rare chance to reach the normally inaccessible Zanskar villages in winter'],
ARRAY['river','glacier','desert','cultural'],
'The Chadar Trek is one of the world''s most unique and extreme winter treks, following the frozen surface of the Zanskar river through a gorge that becomes completely inaccessible in summer. Trekkers walk for days through a canyon of sheer walls rising 300m on either side, sleeping in rock overhangs, in temperatures that can plunge to -30C.',
'Route approximate - based on known waypoints',
'[{"name":"Chilling","coords":[77.46,33.82],"altitudeM":3100},{"name":"Tibb cave","coords":[77.38,33.78],"altitudeM":3100},{"name":"Nyrak village","coords":[77.3,33.74],"altitudeM":3100},{"name":"Lingshed","coords":[77.14,33.66],"altitudeM":3200}]'::jsonb,
'[{"day":1,"from":"Leh","to":"Chilling","distanceKm":0,"elevationM":3100,"notes":"Drive to Chilling"},{"day":2,"from":"Chilling","to":"Tibb cave","distanceKm":10,"elevationM":3100,"notes":"First day on the Chadar"},{"day":3,"from":"Tibb","to":"Nyrak","distanceKm":12,"elevationM":3100,"notes":"Walk the frozen river"},{"day":4,"from":"Nyrak","to":"Lingshed","distanceKm":15,"elevationM":3200,"notes":"Deepest gorge section"},{"day":5,"from":"Lingshed","to":"Camp","distanceKm":10,"elevationM":3100,"notes":"Deeper into gorge"},{"day":6,"from":"Camp","to":"Lingshed return","distanceKm":10,"elevationM":3200,"notes":"Begin return"},{"day":7,"from":"Lingshed","to":"Nyrak","distanceKm":15,"elevationM":3100,"notes":"Retrace"},{"day":8,"from":"Nyrak","to":"Tibb","distanceKm":12,"elevationM":3100,"notes":"Continue return"},{"day":9,"from":"Tibb","to":"Chilling","distanceKm":10,"elevationM":3524,"notes":"Drive to Leh"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('sandakphu-phalut','Sandakphu-Phalut','India','West Bengal',ARRAY[88.08,27.0]::numeric[],
'{"type":"LineString","coordinates":[[88.08,27.0],[88.0,27.07],[87.95,27.1],[87.9,27.14],[87.84,27.17]]}'::jsonb,
57,3100,3636,7,'Moderate',
ARRAY['October','November','April','May'],
'Entry to Singalila National Park requires a permit obtainable at Maneybhanjang forest office. Fee Rs 100 Indians.',
'Darjeeling',
'Drive or take a shared jeep from Darjeeling to Maneybhanjang (~26 km, 1.5 hrs).',
ARRAY['The ridge trail is very exposed and cold in Oct-Nov; carry windproof layers.','Leeches are very common in the forest sections in monsoon season.'],
ARRAY['Iconic Sleeping Buddha panorama showing Everest, Lhotse, Makalu, and Kanchenjunga from Sandakphu','Rhododendron forest ablaze with colour in April-May','The trail follows the India-Nepal border'],
ARRAY['peak','forest','snow','pass'],
'The Sandakphu-Phalut ridge trail is the most iconic trek in eastern India. Sandakphu at 3636m is the highest peak in West Bengal and the only place from which four of the world''s five tallest mountains are visible simultaneously, a view known as the Sleeping Buddha.',
'Route approximate - based on known waypoints',
'[{"name":"Maneybhanjang","coords":[88.08,27.0],"altitudeM":2130},{"name":"Tonglu","coords":[88.0,27.07],"altitudeM":3070},{"name":"Sandakphu","coords":[87.95,27.1],"altitudeM":3636},{"name":"Sabarkum","coords":[87.9,27.14],"altitudeM":3200},{"name":"Phalut","coords":[87.84,27.17],"altitudeM":3600}]'::jsonb,
'[{"day":1,"from":"Darjeeling","to":"Tonglu","distanceKm":12,"elevationM":3070,"notes":"Drive to Maneybhanjang. Trek to Tonglu."},{"day":2,"from":"Tonglu","to":"Gairibans","distanceKm":11,"elevationM":2600,"notes":"Into Nepal and back. Forest section."},{"day":3,"from":"Gairibans","to":"Sandakphu","distanceKm":10,"elevationM":3636,"notes":"Summit Sandakphu"},{"day":4,"from":"Sandakphu","to":"Sabarkum","distanceKm":11,"elevationM":3200,"notes":"Ridge walk"},{"day":5,"from":"Sabarkum","to":"Phalut","distanceKm":9,"elevationM":3600,"notes":"Best Kanchenjunga views"},{"day":6,"from":"Phalut","to":"Gorkhey","distanceKm":11,"elevationM":2300,"notes":"Steep descent"},{"day":7,"from":"Gorkhey","to":"Rimbick","distanceKm":7,"elevationM":2286,"notes":"Drive back to Darjeeling"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('dzongri-goechala','Dzongri-Goechala','India','Sikkim',ARRAY[88.23,27.57]::numeric[],
'{"type":"LineString","coordinates":[[88.23,27.57],[88.19,27.55],[88.14,27.52],[88.09,27.5],[88.04,27.48]]}'::jsonb,
90,4300,4940,10,'Hard',
ARRAY['April','May','October','November'],
'Protected Area Permit (PAP) required for West Sikkim. Restricted Area Permit (RAP) required for Goechala viewpoint. Minimum 2 person group.',
'Yuksom',
'Drive from Bagdogra or Siliguri to Yuksom via Jorethang (~130 km, 5 hrs).',
ARRAY['Altitude at Goechala (4940m) requires careful pacing; spend two nights at Dzongri (4020m).','Permits are strictly checked; carry originals and multiple photocopies.'],
ARRAY['Goechala at 4940m: front-row view of the entire Kanchenjunga massif from south face','Pristine Rathong glacier and Zemathang meadows','Dzongri meadow, one of the finest high-altitude camps in India'],
ARRAY['peak','glacier','pass','lake','forest'],
'The Dzongri-Goechala trek is Sikkim''s premier wilderness experience, offering the closest ground-level view of Kanchenjunga''s south face of any trek. From the rhododendron forests above Yuksom, the route ascends to the Dzongri plateau at 4020m and continues to Goechala pass at 4940m.',
'Route approximate - based on known waypoints',
'[{"name":"Yuksom","coords":[88.23,27.57],"altitudeM":1780},{"name":"Tsokha","coords":[88.19,27.55],"altitudeM":2985},{"name":"Dzongri","coords":[88.14,27.52],"altitudeM":4020},{"name":"Thangsing","coords":[88.09,27.5],"altitudeM":3930},{"name":"Goechala","coords":[88.04,27.48],"altitudeM":4940}]'::jsonb,
'[{"day":1,"from":"Siliguri","to":"Yuksom","distanceKm":0,"elevationM":1780,"notes":"Drive"},{"day":2,"from":"Yuksom","to":"Tsokha","distanceKm":11,"elevationM":2985,"notes":"Trek through forest"},{"day":3,"from":"Tsokha","to":"Dzongri","distanceKm":10,"elevationM":4020,"notes":"Ascent through rhododendron"},{"day":4,"from":"Dzongri","to":"Acclimatisation","distanceKm":5,"elevationM":4200,"notes":"Rest day"},{"day":5,"from":"Dzongri","to":"Thangsing","distanceKm":8,"elevationM":3930,"notes":"Zemathang meadows"},{"day":6,"from":"Thangsing","to":"Samiti Lake camp","distanceKm":7,"elevationM":4200,"notes":"High camp"},{"day":7,"from":"Samiti","to":"Goechala and back","distanceKm":10,"elevationM":4940,"notes":"Pre-dawn start"},{"day":8,"from":"Thangsing","to":"Tsokha","distanceKm":18,"elevationM":2985,"notes":"Full day descent"},{"day":9,"from":"Tsokha","to":"Yuksom","distanceKm":11,"elevationM":1780,"notes":"Final descent"},{"day":10,"from":"Yuksom","to":"Siliguri","distanceKm":0,"elevationM":118,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- BATCH 6: India trails 26-35 (South India + Maharashtra)
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('chembra-peak','Chembra Peak','India','Kerala',ARRAY[76.07,11.46]::numeric[],
'{"type":"LineString","coordinates":[[76.07,11.46],[76.07,11.49],[76.07,11.52],[76.08,11.55]]}'::jsonb,
8,700,2100,1,'Moderate',
ARRAY['October','November','December','January','February','March'],
'Entry permit required at forest check-post in Meppadi. Fee Rs 100 per person. Mandatory forest guide. Timing restricted to 7 AM-12 PM.',
'Kalpetta',
'Drive from Calicut to Kalpetta (~75 km, 2 hrs), then to Meppadi (10 km).',
ARRAY['Entry is restricted after noon; ensure you start early.','The heart-shaped lake near the top is a restricted zone; do not enter.'],
ARRAY['Heart-shaped lake (Hridaya Thadakam) near the summit','Panoramic views of the Wayanad plateau and Nilgiris on clear days','Highest peak in Wayanad district'],
ARRAY['peak','lake','forest'],
'Chembra Peak at 2100m is the highest point in Wayanad district. The trail from Meppadi passes through shola grasslands and montane forests typical of the Western Ghats biodiversity hotspot. Near the summit is a heart-shaped lake that reportedly never dries up.',
'Route approximate - based on known waypoints',
'[{"name":"Meppadi check-post","coords":[76.07,11.46],"altitudeM":1200},{"name":"Heart lake","coords":[76.07,11.52],"altitudeM":1900},{"name":"Chembra Peak","coords":[76.08,11.55],"altitudeM":2100}]'::jsonb,
'[{"day":1,"from":"Meppadi","to":"Summit and return","distanceKm":8,"elevationM":2100,"notes":"Start by 7 AM. Return by early afternoon."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kudremukh','Kudremukh Trek','India','Karnataka',ARRAY[75.14,13.19]::numeric[],
'{"type":"LineString","coordinates":[[75.14,13.19],[75.14,13.22],[75.13,13.25],[75.12,13.28]]}'::jsonb,
22,1300,1894,2,'Moderate',
ARRAY['October','November','December','January','February'],
'Forest department permit mandatory; online booking via Karnataka Forest Department portal. Mandatory guide. Limited daily entries.',
'Kalasa',
'Drive from Mangalore (~100 km, 2.5 hrs) or Chikmagalur (~75 km) to Kudremukh via Kalasa.',
ARRAY['The national park is closed during monsoon (June-September) due to flooding.','Wild elephants, leopards, and king cobras inhabit the park; stay on trail.'],
ARRAY['Kudremukh peak (horse-face shape) with 360-degree views of Western Ghats','UNESCO World Heritage Site shola forests and montane grasslands'],
ARRAY['peak','forest','river'],
'Kudremukh at 1894m is the third-highest peak in Karnataka and the centrepiece of one of India''s most biodiverse national parks. The 22km round-trip trail traverses grasslands and dense shola forest, with the chance to spot gaur and lion-tailed macaques.',
'Route approximate - based on known waypoints',
'[{"name":"Kudremukh village","coords":[75.14,13.19],"altitudeM":950},{"name":"Forest camp","coords":[75.13,13.25],"altitudeM":1500},{"name":"Kudremukh Peak","coords":[75.12,13.28],"altitudeM":1894}]'::jsonb,
'[{"day":1,"from":"Kudremukh village","to":"Forest camp","distanceKm":11,"elevationM":1500,"notes":"Trek into the park"},{"day":2,"from":"Forest camp","to":"Summit and return","distanceKm":11,"elevationM":1894,"notes":"Summit Kudremukh"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('tadiandamol','Tadiandamol','India','Karnataka',ARRAY[75.73,12.42]::numeric[],
'{"type":"LineString","coordinates":[[75.73,12.42],[75.73,12.44],[75.72,12.46],[75.72,12.48]]}'::jsonb,
10,700,1748,1,'Moderate',
ARRAY['October','November','December','January','February','March'],
'Forest permit required at Kakkabe forest office. Fee approx Rs 50 per person.',
'Madikeri',
'Drive from Madikeri to Kakkabe (~26 km). Trek starts from behind the forest office.',
ARRAY['Trail is well-marked but slippery in rain; do not attempt in monsoon.','Start early to avoid afternoon clouds.'],
ARRAY['Highest peak in Coorg (Kodagu) district with views of Brahmagiri and Pushpagiri','Rolling hills of coffee and cardamom plantations on the approach'],
ARRAY['peak','forest'],
'Tadiandamol at 1748m is the highest peak in the Coorg (Kodagu) district of Karnataka. The trail ascends through shola forest and open grasslands, passing several smaller hillocks before the final grassy slope to the summit.',
'Route approximate - based on known waypoints',
'[{"name":"Kakkabe","coords":[75.73,12.42],"altitudeM":1070},{"name":"Mid-slope","coords":[75.72,12.46],"altitudeM":1500},{"name":"Tadiandamol Summit","coords":[75.72,12.48],"altitudeM":1748}]'::jsonb,
'[{"day":1,"from":"Kakkabe","to":"Summit and return","distanceKm":10,"elevationM":1748,"notes":"Start by 7 AM. Return for afternoon drive."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kodachadri','Kodachadri','India','Karnataka',ARRAY[74.89,13.84]::numeric[],
'{"type":"LineString","coordinates":[[74.89,13.84],[74.88,13.87],[74.87,13.9],[74.87,13.93]]}'::jsonb,
18,1000,1343,2,'Easy',
ARRAY['October','November','December','January','February'],
'Entry through Mookambika Wildlife Sanctuary requires a forest check-post permit. Fee Rs 50 per person.',
'Kollur',
'Drive from Mangalore to Kollur (~115 km, 3 hrs). Trailhead at Nagodi village accessible via Kollur.',
ARRAY['Leeches are very active during and after monsoon.','Overnight camping requires permission from the wildlife sanctuary.'],
ARRAY['Shankaranarayana peak with Mookambika temple at the summit','Spectacular views of the Arabian Sea coast on clear days','Dense Mookambika Wildlife Sanctuary forest'],
ARRAY['peak','temple','forest','waterfall','cultural'],
'Kodachadri at 1343m is one of Karnataka''s most visited peaks, notable for its sacred Shankaranarayana temple at the summit and its dramatic views of the Arabian Sea coast. The trek through the Mookambika Wildlife Sanctuary passes through dense rainforest typical of the Western Ghats.',
'Route approximate - based on known waypoints',
'[{"name":"Nagodi","coords":[74.89,13.84],"altitudeM":450},{"name":"Forest rest house","coords":[74.87,13.9],"altitudeM":1000},{"name":"Kodachadri Summit","coords":[74.87,13.93],"altitudeM":1343}]'::jsonb,
'[{"day":1,"from":"Kollur","to":"Kodachadri summit camp","distanceKm":11,"elevationM":1343,"notes":"Trek through forest. Overnight at summit."},{"day":2,"from":"Summit","to":"Nagodi","distanceKm":7,"elevationM":450,"notes":"Sunrise views. Descend via forest trail."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('harishchandragad','Harishchandragad','India','Maharashtra',ARRAY[73.98,19.39]::numeric[],
'{"type":"LineString","coordinates":[[73.98,19.39],[73.98,19.42],[73.97,19.45],[73.97,19.48]]}'::jsonb,
20,1300,1424,2,'Hard',
ARRAY['October','November','December','January','February'],
'No entry permit required. The fort is an ASI protected monument. Camping allowed at the cave temple complex.',
'Khireshwar',
'Drive from Pune to Khireshwar via Sangamner (~190 km, 4 hrs) or from Mumbai via Kalyan (~170 km).',
ARRAY['The Konkankada (cliff face) is a 200m vertical rock face; do not approach the edge without protection.','The trail from Khireshwar via Nali Khind involves a steep rocky scramble; do not attempt in rain.'],
ARRAY['Konkankada - a 200m sheer overhang cliff with views of the Konkan plains','Ancient Harishchandreshwar temple cave complex at the summit','The massive mushroom-shaped rock on the plateau'],
ARRAY['peak','cultural','temple','forest'],
'Harishchandragad is one of the most storied hill forts in the Sahyadri combining a trekking challenge with a profound heritage experience. The fort at 1424m is famous for the Konkankada, a nearly 200m vertical overhang cliff from which one can look straight down to the Konkan lowlands.',
'Route approximate - based on known waypoints',
'[{"name":"Khireshwar","coords":[73.98,19.39],"altitudeM":650},{"name":"Nali Khind","coords":[73.97,19.45],"altitudeM":1200},{"name":"Harishchandragad plateau","coords":[73.97,19.48],"altitudeM":1424}]'::jsonb,
'[{"day":1,"from":"Pune","to":"Harishchandragad summit","distanceKm":10,"elevationM":1424,"notes":"Drive to Khireshwar. Trek via Nali Khind. Camp at cave temple."},{"day":2,"from":"Summit","to":"Khireshwar","distanceKm":10,"elevationM":650,"notes":"Explore Konkankada at sunrise. Descend."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kalsubai','Kalsubai Peak','India','Maharashtra',ARRAY[73.72,19.6]::numeric[],
'{"type":"LineString","coordinates":[[73.72,19.6],[73.72,19.62],[73.72,19.65],[73.72,19.67]]}'::jsonb,
8,600,1646,1,'Moderate',
ARRAY['October','November','December','January','February','March'],
'No permit required. Temple entry free.',
'Igatpuri',
'Drive from Mumbai to Bari village via Igatpuri or Ghoti (~170 km, 3 hrs).',
ARRAY['The trail has iron ladders in steep sections; check safety of rungs before climbing.','Very crowded on weekends; consider weekday visit.'],
ARRAY['Highest peak in Maharashtra','Small Kalsubai Devi temple at the summit','Views of Sahyadri range and Bhandardara reservoir','Iron ladder sections add adventure'],
ARRAY['peak','temple','cultural','beginner-friendly'],
'Kalsubai at 1646m is the highest peak in Maharashtra, known locally as the Everest of Maharashtra. Despite this title, the trail is accessible and popular, featuring iron ladders on the steeper sections. The summit holds a small temple dedicated to Goddess Kalsubai.',
'Route approximate - based on known waypoints',
'[{"name":"Bari village","coords":[73.72,19.6],"altitudeM":950},{"name":"Ladder section","coords":[73.72,19.65],"altitudeM":1400},{"name":"Kalsubai Summit","coords":[73.72,19.67],"altitudeM":1646}]'::jsonb,
'[{"day":1,"from":"Bari village","to":"Summit and return","distanceKm":8,"elevationM":1646,"notes":"Start by 7 AM. Iron ladders in steep sections. Temple visit."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('rajmachi','Rajmachi Fort','India','Maharashtra',ARRAY[73.4,18.75]::numeric[],
'{"type":"LineString","coordinates":[[73.4,18.75],[73.42,18.77],[73.44,18.79],[73.46,18.82]]}'::jsonb,
15,800,950,2,'Easy',
ARRAY['October','November','December','January','February','March','June','July','August','September'],
'No permit required.',
'Lonavala',
'Drive from Pune or Mumbai to Lonavala. Trailhead at Udhewadi village accessible by road.',
ARRAY['During monsoon the forest is beautiful but very slippery.','Basic homestays available in Udhewadi village inside the fort complex.'],
ARRAY['Twin forts of Shrivardhan and Manaranjan crowning the hilltop','Spectacular views of the Sahyadri including Visapur and Lohagad forts','Beautiful waterfall hike accessible during monsoon'],
ARRAY['cultural','forest','waterfall','beginner-friendly'],
'Rajmachi Fort consists of twin bastions perched above Lonavala in the Sahyadri range. The trek from Udhewadi village is easy and suitable for families. The village inside the fort complex offers basic homestays with home-cooked Maharashtrian meals.',
'Route approximate - based on known waypoints',
'[{"name":"Lonavala","coords":[73.4,18.75],"altitudeM":625},{"name":"Kondivade junction","coords":[73.44,18.79],"altitudeM":800},{"name":"Rajmachi Fort","coords":[73.46,18.82],"altitudeM":950}]'::jsonb,
'[{"day":1,"from":"Lonavala","to":"Rajmachi Fort","distanceKm":15,"elevationM":950,"notes":"Trek through forest. Overnight homestay at Udhewadi."},{"day":2,"from":"Rajmachi","to":"Lonavala","distanceKm":0,"elevationM":625,"notes":"Explore fort in morning. Drive back."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('dudhsagar-falls','Dudhsagar Falls Trek','India','Goa / Karnataka border',ARRAY[74.17,15.33]::numeric[],
'{"type":"LineString","coordinates":[[74.17,15.33],[74.19,15.35],[74.21,15.37],[74.22,15.38]]}'::jsonb,
14,600,400,1,'Easy',
ARRAY['October','November','December','January','February'],
'Forest permit required from Bhagwan Mahavir Wildlife Sanctuary. No solo trekking; must be in group with guide. Fee Rs 300-400 per person.',
'Collem (Goa)',
'Drive from Panaji (Goa) to Collem/Kulem via Ponda (~60 km). Train to Kulem station on Konkan Railway.',
ARRAY['Jeep safaris also available; the trek is restricted to guided groups only.','River crossings on the trail can be waist-deep in season.','Do not attempt to climb the waterfall rocks.'],
ARRAY['Dudhsagar - one of India''s tallest waterfalls at 310m in four tiers','Railway bridge above the falls is one of India''s most photographed locations','Pool at the base perfect for a swim'],
ARRAY['waterfall','forest','river'],
'Dudhsagar (Sea of Milk) at 310m is one of the tallest waterfalls in India and among the most dramatic, with four tiers of white water plunging through the jungle on the Goa-Karnataka border. The trek to the base passes through the dense Mhadei Wildlife Sanctuary forest.',
'Route approximate - based on known waypoints',
'[{"name":"Kulem check-post","coords":[74.17,15.33],"altitudeM":180},{"name":"Castle Rock junction","coords":[74.19,15.35],"altitudeM":280},{"name":"Dudhsagar Falls base","coords":[74.22,15.38],"altitudeM":150}]'::jsonb,
'[{"day":1,"from":"Kulem","to":"Dudhsagar Falls and return","distanceKm":14,"elevationM":400,"notes":"Trek or jeep to base. Swim in pool. Return by afternoon."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('meesapulimala','Meesapulimala','India','Kerala',ARRAY[77.19,10.1]::numeric[],
'{"type":"LineString","coordinates":[[77.19,10.1],[77.18,10.13],[77.17,10.17],[77.17,10.19]]}'::jsonb,
12,900,2640,2,'Hard',
ARRAY['October','November','December','January','February'],
'Forest permit mandatory; restricted entry through Kerala Forest Department. Online booking required. Only 25-50 trekkers allowed per day. Guide mandatory.',
'Munnar',
'Drive from Munnar to Rajamala (Eravikulam NP entrance) (~13 km).',
ARRAY['The trek is strenuous with very steep sections; good fitness required.','The trail passes through Nilgiri tahr habitat; maintain distance from animals.','Closed in monsoon.'],
ARRAY['Second highest peak in the Western Ghats at 2640m','Nilgiri tahr frequently spotted on the rocky slopes','Pristine shola forest and rolling grasslands of Eravikulam'],
ARRAY['peak','forest'],
'Meesapulimala at 2640m is the second-highest peak in the Western Ghats. The trail from Rajamala passes through rolling shola grasslands, climbing steeply over rocky ridgelines. The route passes through prime Nilgiri tahr habitat.',
'Route approximate - based on known waypoints',
'[{"name":"Rajamala","coords":[77.19,10.1],"altitudeM":1800},{"name":"Meesapulimala Ridge","coords":[77.17,10.17],"altitudeM":2400},{"name":"Meesapulimala Summit","coords":[77.17,10.19],"altitudeM":2640}]'::jsonb,
'[{"day":1,"from":"Munnar","to":"Rajamala to base camp","distanceKm":6,"elevationM":2200,"notes":"Drive to Rajamala. Trek to base camp."},{"day":2,"from":"Base camp","to":"Summit and return to Rajamala","distanceKm":6,"elevationM":2640,"notes":"Summit Meesapulimala. Return."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('anamudi','Anamudi Peak Region','India','Kerala',ARRAY[77.08,10.17]::numeric[],
'{"type":"LineString","coordinates":[[77.08,10.17],[77.07,10.2],[77.06,10.22],[77.06,10.25]]}'::jsonb,
10,800,2695,1,'Moderate',
ARRAY['October','November','December','January','February'],
'The summit of Anamudi is closed to public trekking. The park allows trekking in restricted zones near the base. Permits and guide mandatory.',
'Munnar',
'Drive from Munnar to Eravikulam National Park entrance at Rajamala (~13 km).',
ARRAY['The actual summit of Anamudi is closed to trekkers; access is to the viewing zone only.','Do not approach Nilgiri tahr; they are endangered.'],
ARRAY['Views toward the highest peak in India south of the Himalaya at 2695m','Nilgiri tahr in their natural habitat','Pristine rolling grasslands of Eravikulam National Park'],
ARRAY['peak','forest'],
'Anamudi at 2695m is the highest peak in India south of the Himalaya, rising from the heart of Eravikulam National Park near Munnar. The park protects one of the world''s most important populations of Nilgiri tahr. While the summit is restricted, the visitor trail provides excellent views and guaranteed wildlife encounters.',
'Route approximate - based on known waypoints',
'[{"name":"Rajamala NP entrance","coords":[77.08,10.17],"altitudeM":1900},{"name":"Tahr viewing area","coords":[77.07,10.2],"altitudeM":2200},{"name":"Anamudi viewpoint","coords":[77.06,10.25],"altitudeM":2695}]'::jsonb,
'[{"day":1,"from":"Munnar","to":"Eravikulam NP and return","distanceKm":10,"elevationM":2695,"notes":"Drive to Rajamala. Guided walk on authorised trail. Return to Munnar."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- BATCH 7: Nepal trails 36-43
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('everest-base-camp','Everest Base Camp','Nepal','Khumbu, Sagarmatha',ARRAY[86.73,27.69]::numeric[],
'{"type":"LineString","coordinates":[[86.73,27.69],[86.72,27.72],[86.71,27.76],[86.72,27.85],[86.86,27.99]]}'::jsonb,
130,5080,5364,14,'Hard',
ARRAY['March','April','May','October','November'],
'Sagarmatha National Park Entry Permit ($30 USD) + TIMS card ($10 USD). Obtain both in Kathmandu or Lukla.',
'Namche Bazaar',
'Fly from Kathmandu to Lukla (Tenzing-Hillary Airport) on a 30-min mountain flight.',
ARRAY['Acclimatise carefully; spend 2 nights in Namche Bazaar and an extra night at Dingboche.','Altitude sickness is a real risk above 3500m; descend immediately if symptoms worsen.','Flights from Lukla are frequently cancelled; book a flexible return.'],
ARRAY['Iconic views of Everest, Lhotse, Nuptse, and Ama Dablam','Namche Bazaar, the Sherpa capital at 3440m','Tengboche monastery (3867m) with Everest as backdrop','Kala Patthar (5545m) for the best above-EBC views of Everest'],
ARRAY['peak','glacier','cultural','temple','snow'],
'The Everest Base Camp trek is the most iconic mountain trek in the world, leading to the foot of the world''s highest mountain at 5364m in the Khumbu glacier. The 14-day route from Lukla passes through the Sherpa heartland, visiting monasteries, yak pastures, and high-altitude villages.',
'Route approximate - based on known waypoints',
'[{"name":"Lukla","coords":[86.73,27.69],"altitudeM":2860},{"name":"Namche Bazaar","coords":[86.71,27.76],"altitudeM":3440},{"name":"Tengboche","coords":[86.76,27.84],"altitudeM":3867},{"name":"Dingboche","coords":[86.83,27.9],"altitudeM":4360},{"name":"Everest Base Camp","coords":[86.86,27.99],"altitudeM":5364}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Phakding","distanceKm":7,"elevationM":2610,"notes":"Flight to Lukla. Trek to Phakding."},{"day":2,"from":"Phakding","to":"Namche","distanceKm":11,"elevationM":3440,"notes":"Enter Sagarmatha NP"},{"day":3,"from":"Namche","to":"Acclimatisation","distanceKm":5,"elevationM":3800,"notes":"Rest day hike"},{"day":4,"from":"Namche","to":"Tengboche","distanceKm":10,"elevationM":3867,"notes":"Views of Ama Dablam"},{"day":5,"from":"Tengboche","to":"Dingboche","distanceKm":11,"elevationM":4360,"notes":"Enter high altitude zone"},{"day":6,"from":"Dingboche","to":"Acclimatisation","distanceKm":5,"elevationM":4700,"notes":"Rest day"},{"day":7,"from":"Dingboche","to":"Lobuche","distanceKm":10,"elevationM":4940,"notes":"Glacial moraine terrain"},{"day":8,"from":"Lobuche","to":"EBC via Gorak Shep","distanceKm":11,"elevationM":5364,"notes":"Reach EBC"},{"day":9,"from":"Gorak Shep","to":"Kala Patthar / Pheriche","distanceKm":15,"elevationM":5545,"notes":"Pre-dawn Kala Patthar"},{"day":10,"from":"Pheriche","to":"Namche","distanceKm":18,"elevationM":3440,"notes":"Long descent"},{"day":11,"from":"Namche","to":"Lukla","distanceKm":18,"elevationM":2860,"notes":"Final descent"},{"day":12,"from":"Lukla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Morning flight back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('gokyo-lakes','Gokyo Lakes','Nepal','Khumbu',ARRAY[86.73,27.69]::numeric[],
'{"type":"LineString","coordinates":[[86.73,27.69],[86.71,27.76],[86.68,27.83],[86.68,27.9],[86.68,27.97]]}'::jsonb,
110,4750,5357,12,'Hard',
ARRAY['March','April','May','October','November'],
'Sagarmatha National Park Permit + TIMS card required.',
'Namche Bazaar',
'Fly to Lukla from Kathmandu. Same approach as EBC; branches off at Phortse toward Dole and Gokyo.',
ARRAY['Gokyo Ri (5357m) requires 2 nights at Gokyo (4790m) for acclimatisation.','Crossing the Ngozumpa glacier is for experienced trekkers only.'],
ARRAY['Six turquoise Gokyo lakes in a glacial valley','Gokyo Ri (5357m) with arguably the best view of Everest of any trek viewpoint','Ngozumpa Glacier, the largest glacier in Nepal'],
ARRAY['lake','glacier','peak','snow'],
'The Gokyo Lakes trek is a less crowded alternative to Everest Base Camp that many experienced trekkers consider even more beautiful. A chain of six glacially-fed turquoise lakes at 4700-5000m mirrors the surrounding peaks, with Cho Oyu dominating the valley head.',
'Route approximate - based on known waypoints',
'[{"name":"Lukla","coords":[86.73,27.69],"altitudeM":2860},{"name":"Namche Bazaar","coords":[86.71,27.76],"altitudeM":3440},{"name":"Dole","coords":[86.68,27.83],"altitudeM":4038},{"name":"Machhermo","coords":[86.68,27.9],"altitudeM":4470},{"name":"Gokyo","coords":[86.68,27.97],"altitudeM":4790}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Phakding","distanceKm":7,"elevationM":2610,"notes":"Fly to Lukla"},{"day":2,"from":"Phakding","to":"Namche","distanceKm":11,"elevationM":3440,"notes":"Enter Sagarmatha NP"},{"day":3,"from":"Namche","to":"Acclimatise","distanceKm":5,"elevationM":3800,"notes":"Rest day"},{"day":4,"from":"Namche","to":"Dole","distanceKm":12,"elevationM":4038,"notes":"Branch off toward Gokyo valley"},{"day":5,"from":"Dole","to":"Machhermo","distanceKm":7,"elevationM":4470,"notes":"High altitude"},{"day":6,"from":"Machhermo","to":"Gokyo","distanceKm":7,"elevationM":4790,"notes":"Reach Gokyo"},{"day":7,"from":"Gokyo","to":"Gokyo Ri and upper lakes","distanceKm":10,"elevationM":5357,"notes":"Summit Gokyo Ri at dawn"},{"day":8,"from":"Gokyo","to":"Namche","distanceKm":19,"elevationM":3440,"notes":"Full day descent"},{"day":9,"from":"Namche","to":"Lukla","distanceKm":18,"elevationM":2860,"notes":"Final descent"},{"day":10,"from":"Lukla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Morning flight"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('three-passes','Three Passes Trek','Nepal','Khumbu',ARRAY[86.73,27.69]::numeric[],
'{"type":"LineString","coordinates":[[86.73,27.69],[86.72,27.76],[86.86,27.99],[86.75,27.94],[86.68,27.97],[86.6,27.92]]}'::jsonb,
170,8000,5535,18,'Expert',
ARRAY['April','May','October','November'],
'Sagarmatha National Park Permit + TIMS card.',
'Namche Bazaar',
'Fly to Lukla from Kathmandu.',
ARRAY['The highest pass Kongma La (5535m) requires crampons.','Build in extra acclimatisation days.','Minimum 18 days; rushing this trek is dangerous.'],
ARRAY['Three high passes: Kongma La (5535m), Cho La (5420m), Renjo La (5360m)','Combines EBC and Gokyo circuits into one continuous loop','Full circumnavigation of the Khumbu high country'],
ARRAY['pass','glacier','peak','snow','lake'],
'The Three Passes Trek is the ultimate Khumbu circuit, linking the Everest Base Camp and Gokyo valleys with three crossings above 5000m. The route covers 170km and involves some of the most demanding high-altitude non-technical trekking in the world.',
'Route approximate - based on known waypoints',
'[{"name":"Lukla","coords":[86.73,27.69],"altitudeM":2860},{"name":"Namche Bazaar","coords":[86.71,27.76],"altitudeM":3440},{"name":"Everest Base Camp","coords":[86.86,27.99],"altitudeM":5364},{"name":"Cho La","coords":[86.75,27.94],"altitudeM":5420},{"name":"Gokyo","coords":[86.68,27.97],"altitudeM":4790},{"name":"Renjo La","coords":[86.6,27.92],"altitudeM":5360}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Phakding","distanceKm":7,"elevationM":2610,"notes":"Fly to Lukla"},{"day":2,"from":"Phakding","to":"Namche","distanceKm":11,"elevationM":3440,"notes":"Enter NP"},{"day":3,"from":"Namche","to":"Acclimatisation","distanceKm":5,"elevationM":3800,"notes":"Rest"},{"day":4,"from":"Namche","to":"Dingboche","distanceKm":21,"elevationM":4360,"notes":"Via Tengboche"},{"day":5,"from":"Dingboche","to":"Acclimatisation","distanceKm":5,"elevationM":4700,"notes":"Rest"},{"day":6,"from":"Dingboche","to":"Lobuche","distanceKm":10,"elevationM":4940,"notes":"Moraine"},{"day":7,"from":"Lobuche","to":"EBC","distanceKm":11,"elevationM":5364,"notes":"Reach EBC"},{"day":8,"from":"Gorak Shep","to":"Chhukung via Kongma La","distanceKm":14,"elevationM":5535,"notes":"Cross Kongma La"},{"day":9,"from":"Chhukung","to":"Pheriche","distanceKm":10,"elevationM":4260,"notes":"Rest before Cho La"},{"day":10,"from":"Pheriche","to":"Dzongla via Cho La","distanceKm":12,"elevationM":5420,"notes":"Cross Cho La"},{"day":11,"from":"Dzongla","to":"Gokyo","distanceKm":10,"elevationM":4790,"notes":"Reach Gokyo"},{"day":12,"from":"Gokyo","to":"Gokyo Ri","distanceKm":10,"elevationM":5357,"notes":"Summit Gokyo Ri"},{"day":13,"from":"Gokyo","to":"Lungden via Renjo La","distanceKm":15,"elevationM":5360,"notes":"Cross Renjo La"},{"day":14,"from":"Lungden","to":"Namche","distanceKm":15,"elevationM":3440,"notes":"Descend"},{"day":15,"from":"Namche","to":"Lukla","distanceKm":18,"elevationM":2860,"notes":"Final descent"},{"day":16,"from":"Lukla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Flight back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('annapurna-base-camp','Annapurna Base Camp','Nepal','Annapurna',ARRAY[83.78,28.37]::numeric[],
'{"type":"LineString","coordinates":[[83.78,28.37],[83.76,28.42],[83.74,28.5],[83.74,28.58],[83.88,28.53]]}'::jsonb,
110,3900,4130,10,'Moderate',
ARRAY['March','April','May','October','November'],
'ACAP permit (Annapurna Conservation Area Project, $30 USD) + TIMS card ($10 USD). Obtainable in Pokhara.',
'Pokhara',
'Drive or take a bus from Pokhara to Nayapul (~40 km, 1.5 hrs).',
ARRAY['The base camp sits in a glacial cirque; rockfall and avalanche possible in spring.','The gorge below Himalaya Hotel floods during heavy rain.','Leech alert in lower sections during monsoon.'],
ARRAY['The Annapurna Sanctuary, a glacial amphitheatre surrounded by 8000m peaks','Annapurna I (8091m), Machapuchare (Fishtail, 6993m)','Sunrise on Machapuchare from ABC - one of Nepal''s most iconic views'],
ARRAY['peak','glacier','snow','forest'],
'Annapurna Base Camp at 4130m is set inside the Annapurna Sanctuary, a glacial cirque ringed by 13 peaks above 6000m including Annapurna I (8091m), the tenth-highest mountain on Earth. The trek from Nayapul passes through lush Modi Khola valley and dense rhododendron forests.',
'Route approximate - based on known waypoints',
'[{"name":"Nayapul","coords":[83.78,28.37],"altitudeM":1070},{"name":"Ulleri","coords":[83.76,28.42],"altitudeM":1960},{"name":"Ghorepani","coords":[83.7,28.4],"altitudeM":2874},{"name":"Chomrong","coords":[83.75,28.5],"altitudeM":2170},{"name":"Annapurna Base Camp","coords":[83.88,28.53],"altitudeM":4130}]'::jsonb,
'[{"day":1,"from":"Pokhara","to":"Tikhedhunga","distanceKm":10,"elevationM":1540,"notes":"Drive to Nayapul. Trek to Tikhedhunga."},{"day":2,"from":"Tikhedhunga","to":"Ghorepani","distanceKm":11,"elevationM":2874,"notes":"Steep stone steps past Ulleri"},{"day":3,"from":"Ghorepani","to":"Tadapani","distanceKm":12,"elevationM":2630,"notes":"Poon Hill sunrise. Trek to Tadapani"},{"day":4,"from":"Tadapani","to":"Chomrong","distanceKm":10,"elevationM":2170,"notes":"Views of Annapurna South"},{"day":5,"from":"Chomrong","to":"Himalaya Hotel","distanceKm":11,"elevationM":2900,"notes":"Enter sanctuary gorge"},{"day":6,"from":"Himalaya Hotel","to":"ABC","distanceKm":12,"elevationM":4130,"notes":"Final ascent"},{"day":7,"from":"ABC","to":"Himalaya Hotel","distanceKm":12,"elevationM":2900,"notes":"Sunrise at ABC. Begin descent"},{"day":8,"from":"Himalaya Hotel","to":"Chomrong","distanceKm":11,"elevationM":2170,"notes":"Continue descent"},{"day":9,"from":"Chomrong","to":"Nayapul","distanceKm":21,"elevationM":1070,"notes":"Full descent to road"},{"day":10,"from":"Nayapul","to":"Pokhara","distanceKm":0,"elevationM":820,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('annapurna-circuit','Annapurna Circuit','Nepal','Annapurna',ARRAY[84.39,28.23]::numeric[],
'{"type":"LineString","coordinates":[[84.39,28.23],[84.22,28.35],[83.94,28.68],[83.72,28.82],[83.73,28.78]]}'::jsonb,
160,6600,5416,15,'Hard',
ARRAY['March','April','May','October','November'],
'ACAP permit + TIMS card required.',
'Besisahar / Pokhara',
'Drive from Pokhara or Kathmandu to Besisahar. Buses and jeeps available.',
ARRAY['Thorong La pass (5416m) must be crossed early in the morning before afternoon storms.','The descent from Thorong La to Muktinath (1600m) is very long and demanding.','AMS risk is high; acclimatise at Manang for 2 nights.'],
ARRAY['Thorong La pass (5416m), one of the highest trekking passes in the world','Manang valley and Gangapurna glacier viewpoint','Muktinath temple complex (3800m) sacred to Hindus and Buddhists'],
ARRAY['pass','peak','cultural','temple','glacier','desert'],
'The Annapurna Circuit is one of the world''s great trek classics, circumnavigating the entire Annapurna massif over 160km. The route crosses the Thorong La pass at 5416m and traverses one of the most dramatic landscapes in Asia.',
'Route approximate - based on known waypoints',
'[{"name":"Besisahar","coords":[84.39,28.23],"altitudeM":760},{"name":"Chame","coords":[84.22,28.35],"altitudeM":2630},{"name":"Manang","coords":[83.98,28.67],"altitudeM":3500},{"name":"Thorong La","coords":[83.93,28.75],"altitudeM":5416},{"name":"Muktinath","coords":[83.87,28.82],"altitudeM":3800}]'::jsonb,
'[{"day":1,"from":"Besisahar","to":"Bahundanda","distanceKm":18,"elevationM":1310,"notes":"Lower Marshyangdi valley"},{"day":2,"from":"Bahundanda","to":"Jagat","distanceKm":15,"elevationM":1300,"notes":"Narrow gorge"},{"day":3,"from":"Jagat","to":"Dharapani","distanceKm":15,"elevationM":1960,"notes":"Enter restricted area"},{"day":4,"from":"Dharapani","to":"Chame","distanceKm":15,"elevationM":2630,"notes":"Pine forests"},{"day":5,"from":"Chame","to":"Pisang","distanceKm":15,"elevationM":3100,"notes":"Views of Annapurna II"},{"day":6,"from":"Pisang","to":"Manang","distanceKm":15,"elevationM":3500,"notes":"Via Upper Pisang"},{"day":7,"from":"Manang","to":"Acclimatisation","distanceKm":5,"elevationM":3900,"notes":"Hike to Ice Lake"},{"day":8,"from":"Manang","to":"High camp","distanceKm":12,"elevationM":4850,"notes":"Trek to high camp"},{"day":9,"from":"High camp","to":"Muktinath via Thorong La","distanceKm":15,"elevationM":5416,"notes":"Cross the pass"},{"day":10,"from":"Muktinath","to":"Marpha","distanceKm":18,"elevationM":2670,"notes":"Kali Gandaki valley"},{"day":11,"from":"Marpha","to":"Ghasa","distanceKm":20,"elevationM":2010,"notes":"Windy gorge"},{"day":12,"from":"Ghasa","to":"Tatopani","distanceKm":15,"elevationM":1190,"notes":"Hot springs"},{"day":13,"from":"Tatopani","to":"Ghorepani","distanceKm":12,"elevationM":2874,"notes":"Steep ascent"},{"day":14,"from":"Ghorepani","to":"Nayapul","distanceKm":15,"elevationM":1070,"notes":"Dawn at Poon Hill then descend"},{"day":15,"from":"Nayapul","to":"Pokhara","distanceKm":0,"elevationM":820,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('poon-hill','Poon Hill / Ghorepani','Nepal','Annapurna',ARRAY[83.78,28.37]::numeric[],
'{"type":"LineString","coordinates":[[83.78,28.37],[83.76,28.4],[83.7,28.4],[83.75,28.5],[83.78,28.37]]}'::jsonb,
42,2900,3210,4,'Easy',
ARRAY['October','November','December','January','February','March','April'],
'ACAP permit + TIMS card required.',
'Pokhara',
'Drive from Pokhara to Nayapul (~40 km, 1.5 hrs). Trek starts at Nayapul or Tikhedhunga.',
ARRAY['Very popular trail; can be crowded at Poon Hill viewpoint at sunrise.','Ghorepani (2874m) is high enough for cold nights.'],
ARRAY['Poon Hill sunrise: Dhaulagiri, Annapurna I, Annapurna South, Machapuchare all in one frame','Rhododendron forests among the most spectacular in Nepal in March-April','Best short scenic trek accessible from Pokhara'],
ARRAY['peak','forest','beginner-friendly','snow'],
'Poon Hill at 3210m is the most popular viewpoint in Nepal, offering a sunrise panorama of Dhaulagiri (8167m), Annapurna I (8091m), Annapurna South, and Machapuchare that is recognised worldwide. The 4-day circuit is the ideal first Nepal trek.',
'Route approximate - based on known waypoints',
'[{"name":"Nayapul","coords":[83.78,28.37],"altitudeM":1070},{"name":"Ulleri","coords":[83.76,28.42],"altitudeM":1960},{"name":"Ghorepani","coords":[83.7,28.4],"altitudeM":2874},{"name":"Poon Hill","coords":[83.69,28.4],"altitudeM":3210}]'::jsonb,
'[{"day":1,"from":"Pokhara","to":"Tikhedhunga","distanceKm":12,"elevationM":1540,"notes":"Drive to Nayapul. Trek to Tikhedhunga."},{"day":2,"from":"Tikhedhunga","to":"Ghorepani","distanceKm":11,"elevationM":2874,"notes":"Steep stone steps through rhododendron"},{"day":3,"from":"Ghorepani","to":"Tadapani","distanceKm":12,"elevationM":2630,"notes":"Pre-dawn Poon Hill. Trek to Tadapani."},{"day":4,"from":"Tadapani","to":"Nayapul","distanceKm":15,"elevationM":1070,"notes":"Descent to Nayapul. Drive to Pokhara."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('mardi-himal','Mardi Himal Trek','Nepal','Annapurna',ARRAY[83.95,28.26]::numeric[],
'{"type":"LineString","coordinates":[[83.95,28.26],[83.93,28.3],[83.91,28.35],[83.89,28.42],[83.88,28.46]]}'::jsonb,
35,2800,4500,5,'Moderate',
ARRAY['October','November','March','April','May'],
'ACAP permit + TIMS card. Mardi Himal Base Camp entry fee collected at the register post.',
'Pokhara',
'Drive from Pokhara to Kande (~35 km, 1 hr).',
ARRAY['The high camp at 4500m can get very cold; carry a 4-season sleeping bag.','The final section above High Camp is steep and exposed.'],
ARRAY['Mardi Himal Base Camp (4500m) with a unique close-up view of Machapuchare (Fishtail)','Dense rhododendron forest canopy in full bloom in spring','Very few trekkers compared to EBC and ABC routes'],
ARRAY['peak','glacier','forest','snow'],
'Mardi Himal Trek offers a close-up view of Machapuchare (Fishtail) and the Mardi Himal glacier from a high camp at 4500m. The trail from Kande climbs through one of the most beautiful rhododendron forests in Nepal before emerging onto the high ridge.',
'Route approximate - based on known waypoints',
'[{"name":"Kande","coords":[83.95,28.26],"altitudeM":1770},{"name":"Forest Camp","coords":[83.93,28.3],"altitudeM":2520},{"name":"Low Camp","coords":[83.91,28.35],"altitudeM":3050},{"name":"High Camp","coords":[83.89,28.42],"altitudeM":4100},{"name":"Mardi Himal Base Camp","coords":[83.88,28.46],"altitudeM":4500}]'::jsonb,
'[{"day":1,"from":"Pokhara","to":"Forest Camp","distanceKm":11,"elevationM":2520,"notes":"Drive to Kande. Trek through forest."},{"day":2,"from":"Forest Camp","to":"Low Camp","distanceKm":7,"elevationM":3050,"notes":"Rhododendron forest"},{"day":3,"from":"Low Camp","to":"High Camp","distanceKm":7,"elevationM":4100,"notes":"Alpine zone"},{"day":4,"from":"High Camp","to":"Mardi BC and back to Forest Camp","distanceKm":10,"elevationM":4500,"notes":"Push to base camp"},{"day":5,"from":"Forest Camp","to":"Pokhara","distanceKm":11,"elevationM":1070,"notes":"Descend to Siding. Drive."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('langtang-valley','Langtang Valley','Nepal','Langtang',ARRAY[85.36,28.16]::numeric[],
'{"type":"LineString","coordinates":[[85.36,28.16],[85.44,28.21],[85.52,28.25],[85.57,28.29],[85.61,28.22]]}'::jsonb,
65,3100,3870,7,'Moderate',
ARRAY['March','April','May','October','November'],
'Langtang National Park entry permit ($30 USD) + TIMS card ($10 USD).',
'Syabrubesi',
'Take a bus from Kathmandu to Syabrubesi (~120 km, 7 hrs).',
ARRAY['The 2015 earthquake devastated Langtang village; infrastructure rebuilt but trail can be unstable.','Altitude at Kyanjin Gompa (3870m) requires care; spend 2 nights.'],
ARRAY['Kyanjin Gompa monastery and cheese factory','Tserko Ri (4984m) optional viewpoint with panoramic Himalayan views','Langtang Lirung (7227m) towering above the valley'],
ARRAY['glacier','cultural','temple','peak','forest'],
'Langtang Valley is Nepal''s closest high-altitude trekking region to Kathmandu, sitting just 32km from the Tibetan border. Kyanjin Gompa at 3870m features an ancient monastery and a traditional yak-cheese factory. The valley is known for its Buddhist culture and the dominant wall of Langtang Lirung at 7227m.',
'Route approximate - based on known waypoints',
'[{"name":"Syabrubesi","coords":[85.36,28.16],"altitudeM":1460},{"name":"Lama Hotel","coords":[85.44,28.21],"altitudeM":2380},{"name":"Langtang village","coords":[85.52,28.25],"altitudeM":3430},{"name":"Kyanjin Gompa","coords":[85.57,28.29],"altitudeM":3870}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Syabrubesi","distanceKm":0,"elevationM":1460,"notes":"Drive 7 hrs"},{"day":2,"from":"Syabrubesi","to":"Lama Hotel","distanceKm":11,"elevationM":2380,"notes":"Trek through forest"},{"day":3,"from":"Lama Hotel","to":"Langtang village","distanceKm":11,"elevationM":3430,"notes":"Valley opens"},{"day":4,"from":"Langtang","to":"Kyanjin Gompa","distanceKm":7,"elevationM":3870,"notes":"Short day. Cheese factory visit."},{"day":5,"from":"Kyanjin","to":"Tserko Ri / Acclimatisation","distanceKm":10,"elevationM":4984,"notes":"Optional Tserko Ri"},{"day":6,"from":"Kyanjin","to":"Lama Hotel","distanceKm":18,"elevationM":2380,"notes":"Begin descent"},{"day":7,"from":"Lama Hotel","to":"Syabrubesi","distanceKm":11,"elevationM":1460,"notes":"Drive to Kathmandu"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- BATCH 8: Nepal trails 44-51
-- ══════════════════════════════════════════════
BEGIN;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('gosaikunda','Gosaikunda Lakes','Nepal','Langtang',ARRAY[85.3,28.11]::numeric[],
'{"type":"LineString","coordinates":[[85.3,28.11],[85.32,28.14],[85.34,28.17],[85.36,28.2],[85.38,28.21]]}'::jsonb,
42,2900,4380,5,'Moderate',
ARRAY['March','April','May','October','November'],
'Langtang National Park permit ($30 USD) + TIMS card ($10 USD).',
'Dhunche',
'Drive from Kathmandu to Dhunche (~110 km, 6 hrs).',
ARRAY['The highest lake at 4380m requires careful acclimatisation.','During Janai Purnima (August full moon) the route is packed with Hindu pilgrims.'],
ARRAY['Sacred Gosaikunda lake (4380m) and its mythological connection to Lord Shiva','Views of Langtang Lirung, Ganesh Himal, and Himalchuli','Series of 9 glacially-fed lakes in the Gosaikunda basin'],
ARRAY['lake','cultural','temple','snow','peak'],
'Gosaikunda is a sacred Hindu lake at 4380m in Langtang National Park, mentioned in the Shiva Purana as the abode of Lord Shiva. The lake is one of Nepal''s most important pilgrimage sites. The approach from Dhunche climbs through rhododendron forests before emerging onto alpine terrain.',
'Route approximate - based on known waypoints',
'[{"name":"Dhunche","coords":[85.3,28.11],"altitudeM":1950},{"name":"Sing Gompa","coords":[85.32,28.14],"altitudeM":3330},{"name":"Laurebina","coords":[85.34,28.17],"altitudeM":3912},{"name":"Gosaikunda Lake","coords":[85.38,28.21],"altitudeM":4380}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Dhunche","distanceKm":0,"elevationM":1950,"notes":"Drive"},{"day":2,"from":"Dhunche","to":"Sing Gompa","distanceKm":10,"elevationM":3330,"notes":"Steep ascent through rhododendron"},{"day":3,"from":"Sing Gompa","to":"Gosaikunda","distanceKm":11,"elevationM":4380,"notes":"Reach sacred lake"},{"day":4,"from":"Gosaikunda","to":"Dhunche","distanceKm":21,"elevationM":1950,"notes":"Retrace route"},{"day":5,"from":"Dhunche","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('manaslu-circuit','Manaslu Circuit','Nepal','Manaslu',ARRAY[84.72,28.43]::numeric[],
'{"type":"LineString","coordinates":[[84.72,28.43],[84.63,28.56],[84.52,28.63],[84.4,28.75],[84.17,28.75]]}'::jsonb,
177,7000,5106,14,'Hard',
ARRAY['March','April','May','September','October','November'],
'Manaslu Restricted Area Permit ($100 USD/week), MCAP permit ($30 USD), TIMS card, ACAP permit. Minimum 2 persons; registered guide mandatory.',
'Soti Khola / Arughat',
'Drive from Kathmandu to Soti Khola via Arughat (~180 km, 7 hrs).',
ARRAY['Larke La pass (5106m) requires crampons in early and late season.','The pass day is very long; start before dawn.','AMS risk is high; acclimatise at Samagaun for 2 nights.'],
ARRAY['Larke La pass (5106m) with views of Manaslu (8163m)','Remote Nubri and Tsum valleys with traditional Tibetan Buddhist culture','Birendra Tal glacial lake near Samagaun'],
ARRAY['pass','peak','glacier','cultural','lake','snow'],
'The Manaslu Circuit is a wilder and more remote alternative to the Annapurna Circuit, circling the 8163m Manaslu massif and crossing the challenging Larke La pass at 5106m. The route traverses the Nubri and Tsum valleys with ancient monasteries and traditional villages.',
'Route approximate - based on known waypoints',
'[{"name":"Soti Khola","coords":[84.72,28.43],"altitudeM":710},{"name":"Jagat","coords":[84.63,28.56],"altitudeM":1340},{"name":"Deng","coords":[84.52,28.63],"altitudeM":1860},{"name":"Samagaun","coords":[84.4,28.75],"altitudeM":3530},{"name":"Larke La","coords":[84.17,28.75],"altitudeM":5106}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Soti Khola","distanceKm":0,"elevationM":710,"notes":"Drive 7 hrs"},{"day":2,"from":"Soti Khola","to":"Maccha Khola","distanceKm":12,"elevationM":870,"notes":"Budhi Gandaki river"},{"day":3,"from":"Maccha Khola","to":"Jagat","distanceKm":14,"elevationM":1340,"notes":"Narrow gorge"},{"day":4,"from":"Jagat","to":"Deng","distanceKm":15,"elevationM":1860,"notes":"Enter restricted area"},{"day":5,"from":"Deng","to":"Namrung","distanceKm":15,"elevationM":2630,"notes":"Forests"},{"day":6,"from":"Namrung","to":"Samagaun","distanceKm":15,"elevationM":3530,"notes":"First views of Manaslu"},{"day":7,"from":"Samagaun","to":"Acclimatisation","distanceKm":10,"elevationM":4480,"notes":"Hike to Manaslu BC"},{"day":8,"from":"Samagaun","to":"Samdo","distanceKm":10,"elevationM":3860,"notes":"High camp prep"},{"day":9,"from":"Samdo","to":"Larke Phedi","distanceKm":10,"elevationM":4460,"notes":"Last camp"},{"day":10,"from":"Larke Phedi","to":"Bimthang via Larke La","distanceKm":14,"elevationM":5106,"notes":"Cross the pass"},{"day":11,"from":"Bimthang","to":"Tilje","distanceKm":15,"elevationM":2300,"notes":"Rapid descent"},{"day":12,"from":"Tilje","to":"Dharapani","distanceKm":15,"elevationM":1860,"notes":"Join Annapurna Circuit road"},{"day":13,"from":"Dharapani","to":"Besisahar","distanceKm":0,"elevationM":760,"notes":"Jeep to Besisahar"},{"day":14,"from":"Besisahar","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('tsum-valley','Tsum Valley','Nepal','Manaslu / Gorkha',ARRAY[84.72,28.43]::numeric[],
'{"type":"LineString","coordinates":[[84.72,28.43],[84.65,28.5],[84.6,28.6],[84.55,28.72],[84.5,28.83]]}'::jsonb,
150,5500,3700,16,'Moderate',
ARRAY['March','April','May','September','October','November'],
'Restricted Area Permit required (same as Manaslu). Tsum Valley additional special restricted area permit required. Minimum 2 persons; guide mandatory.',
'Soti Khola',
'Drive from Kathmandu to Soti Khola via Arughat (~180 km).',
ARRAY['Tsum Valley is at a relatively lower altitude (max 3700m) but the journey is long.','Very limited medical facilities in Tsum; carry a comprehensive first-aid kit.'],
ARRAY['The hidden Valley of Happiness - one of the most culturally pristine Tibetan regions','Mu Gompa (3700m), the highest monastery in the valley','Views of Ganesh Himal, Sringi Himal, and Boudha Himal'],
ARRAY['cultural','temple','forest','river','glacier'],
'Tsum Valley is a hidden Himalayan valley in the Manaslu region, known as a beyul - a hidden sacred land described in Tibetan Buddhist scriptures. The route passes ancient monasteries, chortens, and mani walls. Mu Gompa at 3700m is the valley''s spiritual heart. With fewer than 3000 visitors per year, Tsum offers the most authentic cultural immersion of any accessible Nepal trek.',
'Route approximate - based on known waypoints',
'[{"name":"Soti Khola","coords":[84.72,28.43],"altitudeM":710},{"name":"Lokpa","coords":[84.6,28.6],"altitudeM":2040},{"name":"Chumling","coords":[84.55,28.72],"altitudeM":2386},{"name":"Nile village","coords":[84.52,28.8],"altitudeM":3361},{"name":"Mu Gompa","coords":[84.5,28.83],"altitudeM":3700}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Soti Khola","distanceKm":0,"elevationM":710,"notes":"Drive day"},{"day":2,"from":"Soti Khola","to":"Maccha Khola","distanceKm":12,"elevationM":870,"notes":"Tropical forest"},{"day":3,"from":"Maccha Khola","to":"Jagat","distanceKm":14,"elevationM":1340,"notes":"Enter Manaslu approach"},{"day":4,"from":"Jagat","to":"Lokpa","distanceKm":10,"elevationM":2040,"notes":"Branch off for Tsum"},{"day":5,"from":"Lokpa","to":"Chumling","distanceKm":10,"elevationM":2386,"notes":"First Tsum village"},{"day":6,"from":"Chumling","to":"Chokhangparo","distanceKm":10,"elevationM":3031,"notes":"Deep valley walking"},{"day":7,"from":"Chokhangparo","to":"Nile","distanceKm":10,"elevationM":3361,"notes":"Sacred sites"},{"day":8,"from":"Nile","to":"Mu Gompa","distanceKm":7,"elevationM":3700,"notes":"Highest monastery"},{"day":9,"from":"Mu Gompa","to":"Rachen Gompa","distanceKm":7,"elevationM":3200,"notes":"Visit nunnery"},{"day":10,"from":"Rachen","to":"Chumling","distanceKm":15,"elevationM":2386,"notes":"Begin return"},{"day":11,"from":"Chumling","to":"Jagat","distanceKm":14,"elevationM":1340,"notes":"Continue descent"},{"day":12,"from":"Jagat","to":"Soti Khola","distanceKm":26,"elevationM":710,"notes":"Long descent"},{"day":13,"from":"Soti Khola","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Drive back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('upper-mustang','Upper Mustang','Nepal','Mustang',ARRAY[83.73,28.78]::numeric[],
'{"type":"LineString","coordinates":[[83.73,28.78],[83.72,28.9],[83.72,29.0],[83.73,29.1],[83.75,29.18]]}'::jsonb,
190,4000,3840,14,'Moderate',
ARRAY['March','April','May','June','July','August','September','October'],
'Upper Mustang Restricted Area Permit ($500 USD for 10 days, $50/extra day). ACAP permit and TIMS card also required. Guide and agency mandatory.',
'Jomsom',
'Fly from Pokhara to Jomsom (25-min flight) or drive via Prithvi and Beni (~220 km, 8 hrs).',
ARRAY['Very dry and windy; sun and wind protection critical.','The $500 permit makes this one of Nepal''s most expensive treks.','The road to Lo Manthang is passable by jeep; most trekkers still walk.'],
ARRAY['Lo Manthang, the ancient walled capital of the Kingdom of Mustang','Dramatic eroded red-and-white cliff formations unique in Nepal','Chosar caves - ancient artificial cave dwellings carved into cliff faces'],
ARRAY['cultural','desert','temple','pass'],
'Upper Mustang is the last remaining forbidden Himalayan kingdom, a high-altitude desert enclosed by the rain shadow of the Annapurna and Dhaulagiri ranges. The ancient walled city of Lo Manthang sits at 3840m in a landscape of eroded ochre cliffs. The region only opened to foreigners in 1992.',
'Route approximate - based on known waypoints',
'[{"name":"Jomsom","coords":[83.73,28.78],"altitudeM":2720},{"name":"Kagbeni","coords":[83.78,28.83],"altitudeM":2800},{"name":"Chele","coords":[83.76,28.94],"altitudeM":3050},{"name":"Ghami","coords":[83.77,29.09],"altitudeM":3520},{"name":"Lo Manthang","coords":[83.97,29.18],"altitudeM":3840}]'::jsonb,
'[{"day":1,"from":"Pokhara","to":"Jomsom","distanceKm":0,"elevationM":2720,"notes":"Fly or drive"},{"day":2,"from":"Jomsom","to":"Kagbeni","distanceKm":10,"elevationM":2800,"notes":"Cross into restricted area"},{"day":3,"from":"Kagbeni","to":"Chele","distanceKm":15,"elevationM":3050,"notes":"Red cliffs and narrow gorge"},{"day":4,"from":"Chele","to":"Syangboche","distanceKm":15,"elevationM":3800,"notes":"High point of day"},{"day":5,"from":"Syangboche","to":"Ghami","distanceKm":15,"elevationM":3520,"notes":"Cave monasteries"},{"day":6,"from":"Ghami","to":"Tsarang","distanceKm":15,"elevationM":3620,"notes":"Ancient dzong"},{"day":7,"from":"Tsarang","to":"Lo Manthang","distanceKm":10,"elevationM":3840,"notes":"Enter the walled city"},{"day":8,"from":"Lo Manthang","to":"Exploration","distanceKm":10,"elevationM":3900,"notes":"Day hike to Chosar caves"},{"day":9,"from":"Lo Manthang","to":"Drakmar","distanceKm":15,"elevationM":3810,"notes":"Begin return via different route"},{"day":10,"from":"Drakmar","to":"Ghiling","distanceKm":15,"elevationM":3570,"notes":"Red cliffs and barren plateau"},{"day":11,"from":"Ghiling","to":"Kagbeni","distanceKm":20,"elevationM":2800,"notes":"Long descent"},{"day":12,"from":"Kagbeni","to":"Jomsom","distanceKm":10,"elevationM":2720,"notes":"Return to Jomsom"},{"day":13,"from":"Jomsom","to":"Pokhara","distanceKm":0,"elevationM":820,"notes":"Fly back"},{"day":14,"from":"Pokhara","to":"Buffer","distanceKm":0,"elevationM":820,"notes":"Contingency day"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('kanchenjunga-base-camp','Kanchenjunga Base Camp','Nepal','Taplejung',ARRAY[87.67,27.35]::numeric[],
'{"type":"LineString","coordinates":[[87.67,27.35],[87.73,27.5],[87.79,27.65],[87.83,27.78],[87.87,27.9]]}'::jsonb,
200,6300,5143,18,'Expert',
ARRAY['March','April','May','October','November'],
'Kanchenjunga Conservation Area permit ($30 USD) + Restricted Area Permit ($10/week) + TIMS card. Guide mandatory; minimum 2 persons.',
'Taplejung',
'Fly from Kathmandu to Taplejung (1 hr) or Suketar. The route is very remote; flying is strongly recommended.',
ARRAY['The trek is extremely remote with no rescue infrastructure beyond basic teahouses.','The route visits both north (Pangpema) and south (Oktang) base camps.','Build in 2-3 buffer days for weather.'],
ARRAY['Views of Kanchenjunga (8586m) from both base camps','Completely remote and pristine wilderness','Ramche glacier and Pangpema (north BC at 5143m)'],
ARRAY['peak','glacier','snow','pass','lake'],
'The Kanchenjunga Base Camp trek visits the northern (Pangpema, 5143m) and southern (Oktang, 4750m) base camps of the world''s third-highest peak. The 18-day route begins in the remote Taplejung district and traverses pristine forest, alpine meadows, and glaciated high terrain in complete isolation.',
'Route approximate - based on known waypoints',
'[{"name":"Taplejung","coords":[87.67,27.35],"altitudeM":1820},{"name":"Chirwa","coords":[87.73,27.5],"altitudeM":1270},{"name":"Ghunsa","coords":[87.79,27.65],"altitudeM":3595},{"name":"Khambachen","coords":[87.83,27.78],"altitudeM":4050},{"name":"Pangpema (North BC)","coords":[87.87,27.9],"altitudeM":5143}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Taplejung","distanceKm":0,"elevationM":1820,"notes":"Fly to Taplejung"},{"day":2,"from":"Taplejung","to":"Chirwa","distanceKm":15,"elevationM":1270,"notes":"Descend to Tamur river"},{"day":3,"from":"Chirwa","to":"Sekathum","distanceKm":15,"elevationM":1660,"notes":"Subtropical forest"},{"day":4,"from":"Sekathum","to":"Amjilosa","distanceKm":15,"elevationM":2490,"notes":"Steep ascent"},{"day":5,"from":"Amjilosa","to":"Gyabla","distanceKm":10,"elevationM":2730,"notes":"Dense forests"},{"day":6,"from":"Gyabla","to":"Ghunsa","distanceKm":10,"elevationM":3595,"notes":"Tibetan-influenced zone"},{"day":7,"from":"Ghunsa","to":"Acclimatisation","distanceKm":5,"elevationM":3900,"notes":"Rest day"},{"day":8,"from":"Ghunsa","to":"Khambachen","distanceKm":12,"elevationM":4050,"notes":"First glacier views"},{"day":9,"from":"Khambachen","to":"Acclimatisation","distanceKm":5,"elevationM":4350,"notes":"Rest day"},{"day":10,"from":"Khambachen","to":"Pangpema","distanceKm":14,"elevationM":5143,"notes":"North base camp"},{"day":11,"from":"Pangpema","to":"Ghunsa","distanceKm":26,"elevationM":3595,"notes":"Long return descent"},{"day":12,"from":"Ghunsa","to":"Tseram via Sele La","distanceKm":15,"elevationM":3870,"notes":"Cross to south side"},{"day":13,"from":"Tseram","to":"Acclimatisation","distanceKm":5,"elevationM":4000,"notes":"Rest day"},{"day":14,"from":"Tseram","to":"Oktang (South BC)","distanceKm":10,"elevationM":4750,"notes":"South base camp"},{"day":15,"from":"Oktang","to":"Tseram","distanceKm":10,"elevationM":3870,"notes":"Return"},{"day":16,"from":"Tseram","to":"Taplejung","distanceKm":30,"elevationM":1820,"notes":"Long descent"},{"day":17,"from":"Taplejung","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Fly back"},{"day":18,"from":"Kathmandu","to":"Buffer","distanceKm":0,"elevationM":1400,"notes":"Buffer day"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('upper-dolpo','Upper Dolpo','Nepal','Dolpo',ARRAY[82.95,29.0]::numeric[],
'{"type":"LineString","coordinates":[[82.95,29.0],[83.0,29.06],[83.08,29.12],[83.15,29.2],[83.22,29.3]]}'::jsonb,
180,7000,5190,20,'Expert',
ARRAY['June','July','August','September'],
'Upper Dolpo Restricted Area Permit ($500 USD for 10 days, $50/extra day). Shey Phoksundo National Park permit. Guide mandatory.',
'Juphal',
'Fly from Nepalgunj to Juphal (Dolpo airport, 40-min flight). Nepalgunj accessible by daily flights from Kathmandu.',
ARRAY['Upper Dolpo has no rescue infrastructure; a satellite phone or personal locator beacon is essential.','Multi-pass crossing at 5000m+ requires crampons and high-altitude experience.','Minimum 20 days with zero shortcuts; this is a true expedition.'],
ARRAY['Shey Phoksundo Lake (3611m), the deepest lake in Nepal, with turquoise waters','Shey Gompa (Crystal Mountain) monastery','Most remote Bon and Tibetan Buddhist culture in Nepal','Peter Matthiessen''s The Snow Leopard immortalised this landscape'],
ARRAY['lake','glacier','pass','cultural','temple','desert','snow'],
'Upper Dolpo is the most remote trekking destination in Nepal, immortalised in Peter Matthiessen''s classic book The Snow Leopard. Shey Phoksundo, the deepest lake in Nepal at 145m depth, is a jewel of turquoise water in a landscape of red cliffs. The trek crosses multiple high passes in a 20-day wilderness expedition.',
'Route approximate - based on known waypoints',
'[{"name":"Juphal","coords":[82.95,29.0],"altitudeM":2470},{"name":"Phoksundo Lake","coords":[83.0,29.06],"altitudeM":3611},{"name":"Shey Gompa","coords":[83.08,29.12],"altitudeM":4200},{"name":"Saldang","coords":[83.15,29.2],"altitudeM":3980},{"name":"Saldang La","coords":[83.22,29.3],"altitudeM":5190}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Nepalgunj","distanceKm":0,"elevationM":150,"notes":"Fly to Nepalgunj"},{"day":2,"from":"Nepalgunj","to":"Juphal","distanceKm":0,"elevationM":2470,"notes":"Fly to Juphal"},{"day":3,"from":"Juphal","to":"Ankhe","distanceKm":15,"elevationM":2550,"notes":"Trek through Dolpo foothills"},{"day":4,"from":"Ankhe","to":"Phoksundo Lake","distanceKm":15,"elevationM":3611,"notes":"Arrive at Phoksundo"},{"day":5,"from":"Phoksundo","to":"Acclimatisation","distanceKm":5,"elevationM":3800,"notes":"Rest day"},{"day":6,"from":"Phoksundo","to":"High camp","distanceKm":15,"elevationM":4000,"notes":"Head north toward Shey"},{"day":7,"from":"High camp","to":"Shey Gompa","distanceKm":15,"elevationM":4200,"notes":"Crystal Mountain monastery"},{"day":8,"from":"Shey","to":"Acclimatisation","distanceKm":5,"elevationM":4400,"notes":"Visit Shey La"},{"day":9,"from":"Shey","to":"Namgung","distanceKm":15,"elevationM":4000,"notes":"Trek toward Saldang"},{"day":10,"from":"Namgung","to":"Saldang","distanceKm":15,"elevationM":3980,"notes":"Reach Saldang village"},{"day":11,"from":"Saldang","to":"Camp below Saldang La","distanceKm":10,"elevationM":4700,"notes":"High camp"},{"day":12,"from":"Camp","to":"Cross Saldang La to lower camp","distanceKm":12,"elevationM":5190,"notes":"Cross high pass"},{"day":13,"from":"Lower camp","to":"Phoksundo area","distanceKm":15,"elevationM":3600,"notes":"Descent"},{"day":14,"from":"Phoksundo area","to":"Juphal","distanceKm":20,"elevationM":2470,"notes":"Return to airstrip"},{"day":15,"from":"Juphal","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Fly out"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('rara-lake','Rara Lake','Nepal','Mugu',ARRAY[82.18,29.27]::numeric[],
'{"type":"LineString","coordinates":[[82.18,29.27],[82.12,29.33],[82.07,29.4],[82.01,29.5],[82.08,29.52]]}'::jsonb,
112,2800,2990,7,'Moderate',
ARRAY['March','April','May','October','November'],
'Rara National Park permit ($30 USD) + TIMS card. No special restricted area permit needed.',
'Jumla',
'Fly from Kathmandu or Nepalgunj to Jumla (~50 min). Trek starts from Jumla.',
ARRAY['Jumla is at 2370m; acclimatise before trekking if flying from low altitude.','Carry sufficient food supplies from Jumla.'],
ARRAY['Rara Lake (2990m), Nepal''s largest lake, famous for its extraordinary changing colours','Red pandas, Himalayan black bears, and snow leopards in the national park','Apple orchards of Jumla and traditional villages'],
ARRAY['lake','forest','snow'],
'Rara Lake at 2990m is Nepal''s largest and most beautiful lake, set in the high-altitude Rara National Park in the remote Mugu district. The lake is famous for its extraordinary colour shifts from deep blue to turquoise to emerald green. The national park protects one of Nepal''s last red panda populations.',
'Route approximate - based on known waypoints',
'[{"name":"Jumla","coords":[82.18,29.27],"altitudeM":2370},{"name":"Khalanga","coords":[82.12,29.33],"altitudeM":2900},{"name":"Ghurchi Lagna","coords":[82.07,29.4],"altitudeM":3450},{"name":"Rara Lake","coords":[82.08,29.52],"altitudeM":2990}]'::jsonb,
'[{"day":1,"from":"Kathmandu","to":"Jumla","distanceKm":0,"elevationM":2370,"notes":"Fly to Jumla"},{"day":2,"from":"Jumla","to":"Khalanga Lagna","distanceKm":16,"elevationM":2900,"notes":"Trek through forest"},{"day":3,"from":"Khalanga","to":"Ghurchi Lagna","distanceKm":15,"elevationM":3450,"notes":"Reach ridge with views"},{"day":4,"from":"Ghurchi","to":"Rara Lake","distanceKm":15,"elevationM":2990,"notes":"Descend to lake"},{"day":5,"from":"Rara","to":"Exploration","distanceKm":10,"elevationM":2990,"notes":"Circumnavigate lake"},{"day":6,"from":"Rara","to":"Jumla","distanceKm":30,"elevationM":2370,"notes":"Return via different trail"},{"day":7,"from":"Jumla","to":"Kathmandu","distanceKm":0,"elevationM":1400,"notes":"Fly back"}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

INSERT INTO trails (slug,name,country,region,start_coords,route,distance_km,elevation_gain_m,max_altitude_m,duration_days,difficulty,best_months,permit_info,nearest_town,how_to_reach,safety_notes,highlights,tags,description,data_source,waypoints,itinerary)
VALUES ('khopra-danda','Khopra Danda','Nepal','Annapurna',ARRAY[83.78,28.37]::numeric[],
'{"type":"LineString","coordinates":[[83.78,28.37],[83.74,28.4],[83.72,28.36],[83.69,28.32],[83.68,28.28]]}'::jsonb,
55,3400,3660,6,'Moderate',
ARRAY['October','November','March','April','May'],
'ACAP permit + TIMS card. Community-managed trail; small trail maintenance fee collected at Khopra camp.',
'Pokhara',
'Drive from Pokhara to Nayapul (~40 km). Same approach as ABC and Poon Hill.',
ARRAY['The Khopra Ridge is exposed; cold and windy above 3000m.','The optional Khayer Lake (4500m) extension requires crampons in spring.'],
ARRAY['Khopra Danda ridge with views of Dhaulagiri, Annapurna South, and Nilgiri','Khayer Lake (4500m) - an optional and very rewarding high-altitude lake extension','Very few trekkers; authentic village homestay culture'],
ARRAY['peak','lake','snow','forest'],
'Khopra Danda offers superb Himalayan views from a high ridge at 3660m with far fewer crowds than the classic Poon Hill and ABC routes. The optional extension to Khayer Lake at 4500m is one of the finest high-altitude lake experiences in the Annapurna region.',
'Route approximate - based on known waypoints',
'[{"name":"Nayapul","coords":[83.78,28.37],"altitudeM":1070},{"name":"Ghorepani","coords":[83.7,28.4],"altitudeM":2874},{"name":"Bayeli Kharka","coords":[83.68,28.35],"altitudeM":3100},{"name":"Khopra Danda","coords":[83.68,28.28],"altitudeM":3660}]'::jsonb,
'[{"day":1,"from":"Pokhara","to":"Tikhedhunga","distanceKm":12,"elevationM":1540,"notes":"Drive to Nayapul. Trek to Tikhedhunga."},{"day":2,"from":"Tikhedhunga","to":"Ghorepani","distanceKm":11,"elevationM":2874,"notes":"Stone staircase through rhododendron"},{"day":3,"from":"Ghorepani","to":"Bayeli Kharka","distanceKm":10,"elevationM":3100,"notes":"Branch south toward Khopra"},{"day":4,"from":"Bayeli","to":"Khopra Danda","distanceKm":10,"elevationM":3660,"notes":"Reach ridge. Spectacular panorama."},{"day":5,"from":"Khopra","to":"Swanta village","distanceKm":15,"elevationM":1980,"notes":"Descent to warm Swanta valley"},{"day":6,"from":"Swanta","to":"Nayapul / Pokhara","distanceKm":7,"elevationM":1070,"notes":"Trek to road. Drive to Pokhara."}]'::jsonb
) ON CONFLICT (slug) DO NOTHING;

COMMIT;

-- ══════════════════════════════════════════════
-- END OF SEED DATA
-- 51 trails total: 35 India + 16 Nepal
-- All routes marked "Route approximate - based on known waypoints"
-- ══════════════════════════════════════════════
