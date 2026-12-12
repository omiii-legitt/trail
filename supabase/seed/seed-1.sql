-- Seed batch 1 / 6 — 20 trails.
-- Idempotent: ON CONFLICT (slug) DO NOTHING.
-- Run schema.sql first; run batches in order seed-1.sql … seed-6.sql
BEGIN;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'deomali-peak',
  'Deomali Peak Trek',
  'India',
  'Odisha',
  $json$[82.57,18.38]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[82.71,18.81],[82.6,18.5],[82.57,18.38]]}$json$::jsonb,
  14,
  800,
  1672,
  2,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Forest department permission required at Koraput. Guide recommended and may be mandatory; check with Koraput district forest office before visit.',
  'Koraput',
  'Fly or take train to Koraput (Koraput railway station on Visakhapatnam-Jagdalpur line). Drive or take shared vehicle about 40 km south-east toward the peak.',
  ARRAY['Monsoon (June-September) brings dense mist and slippery paths; avoid.', 'Leeches common in forest sections in wet season.', 'Tribal-sensitive area; respect local customs and do not enter villages without permission.']::text[],
  ARRAY['Highest peak in Odisha at 1672 m', 'Panoramic views across the Eastern Ghats and into Andhra Pradesh', 'Dense moist deciduous forest with wildlife']::text[],
  ARRAY['peak', 'forest']::text[],
  'Deomali at 1672 m is the highest summit in Odisha, rising from the southern Eastern Ghats in Koraput district. The approach trail passes through dense tribal forest before the final open ridge with sweeping views toward the Andhra Pradesh border. It is relatively unfrequented and the forest is well preserved.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Koraput base","coords":[82.71,18.81],"altitudeM":900},{"name":"Forest camp","coords":[82.6,18.5],"altitudeM":1300},{"name":"Deomali summit","coords":[82.57,18.38],"altitudeM":1672}]$json$::jsonb,
  $json$[{"day":1,"from":"Koraput","to":"Forest camp","distanceKm":7,"elevationM":1300,"notes":"Drive to road-end, then forest walk to camp."},{"day":2,"from":"Forest camp","to":"Summit and return to Koraput","distanceKm":7,"elevationM":1672,"notes":"Summit push, then descend to vehicle."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'simlipal-forest-trek',
  'Similipal Forest Trek',
  'India',
  'Odisha',
  $json$[86.55,21.65]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[86.55,21.65],[86.57,21.72],[86.5,21.84]]}$json$::jsonb,
  20,
  600,
  1158,
  2,
  'Moderate',
  ARRAY['November', 'December', 'January', 'February', 'March']::text[],
  'Similipal National Park entry permit required. The park is a Tiger Reserve; visitor numbers are controlled. Book permits through Odisha Tourism or the Similipal field office at Baripada. The park is closed approximately June to October for the monsoon.',
  'Baripada',
  'Train to Baripada (Baripada station) or Balasore, then taxi about 65 km to Pithabata gate, the main entry point.',
  ARRAY['Tiger, elephant and leopard habitat; stay on marked trails and with guides.', 'Park is closed in monsoon; verify current open dates before visiting.', 'No solo trekking; registered guides compulsory.']::text[],
  ARRAY['One of India''s largest Tiger Reserves', 'Joranda and Barehipani waterfalls among the highest in India', 'Sal and bamboo forest with rare orchids']::text[],
  ARRAY['forest', 'waterfall', 'river']::text[],
  'Similipal, in the Mayurbhanj district of Odisha, is one of India''s largest biosphere reserves and a designated Tiger Reserve. The trekking routes pass through corridors of sal forest to the spectacular Joranda (150 m) and Barehipani (399 m) waterfalls, with reasonable chance of spotting elephant herds.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Pithabata gate","coords":[86.55,21.65],"altitudeM":350},{"name":"Joranda falls viewpoint","coords":[86.57,21.72],"altitudeM":600},{"name":"Barehipani falls","coords":[86.5,21.84],"altitudeM":900}]$json$::jsonb,
  $json$[{"day":1,"from":"Pithabata gate","to":"Joranda camp","distanceKm":10,"elevationM":600,"notes":"Forest trek with guide. Joranda waterfall en route."},{"day":2,"from":"Joranda","to":"Barehipani and return to gate","distanceKm":10,"elevationM":900,"notes":"Full day hike to Barehipani, the taller waterfall."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'mahendragiri-odisha',
  'Mahendragiri Hill Trek',
  'India',
  'Odisha',
  $json$[84.35,19]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[84.35,19],[84.34,19.03],[84.33,19.05]]}$json$::jsonb,
  12,
  900,
  1501,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Forest check-post entry at the base; small fee. No special permit currently required for Indian nationals.',
  'Paralakhemundi',
  'Drive from Paralakhemundi (about 55 km) or Berhampur toward Mohana, then to the forest base. Closest railway: Palasa-Kasibugga station on Visakhapatnam-Kolkata line.',
  ARRAY['Summer (April-June) is very hot; start early.', 'Some sections are steep; trekking poles helpful.', 'Wild boar and occasional sloth bear; do not stray off trail.']::text[],
  ARRAY['Second highest peak in Odisha at 1501 m', 'Ancient Mohana Devi shrine and Jharnadevi temple at the top', 'Views across the Odisha-Andhra border hills']::text[],
  ARRAY['peak', 'temple', 'cultural', 'forest']::text[],
  'Mahendragiri, the second-highest summit in Odisha at 1501 m, is sacred to both Hindus and local tribal communities. The route climbs through mixed deciduous forest to an ancient hilltop shrine. It is one of the few peaks in the Eastern Ghats reachable in a single day from a district headquarters.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Forest base","coords":[84.35,19],"altitudeM":600},{"name":"Mid-ridge rest point","coords":[84.34,19.03],"altitudeM":1100},{"name":"Mahendragiri summit","coords":[84.33,19.05],"altitudeM":1501}]$json$::jsonb,
  $json$[{"day":1,"from":"Forest base","to":"Summit and return","distanceKm":12,"elevationM":1501,"notes":"Full day hike; temple at summit. Return by late afternoon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'talakona-waterfall-trek',
  'Talakona Waterfall Trek',
  'India',
  'Andhra Pradesh',
  $json$[79.03,13.6]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.03,13.6],[79.03,13.57],[79.03,13.55]]}$json$::jsonb,
  8,
  350,
  920,
  1,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Sri Venkateswara National Park entry permit; fee collected at the forest check-post. Guide recommended in the forest sections.',
  'Tirupati',
  'Drive about 65 km from Tirupati or Chittoor through the Seshachalam hills to the forest entrance near Talakona.',
  ARRAY['Leopard and bear habitat; stay on marked paths.', 'Waterfall pool can be unsafe during and after heavy rain.', 'Heat intense April-June; carry ample water.']::text[],
  ARRAY['Tallest waterfall in Andhra Pradesh at about 270 m', 'Dense Seshachalam forest, a UNESCO biodiversity hotspot', 'Medapattu, the forest rest-house, as an optional overnight base']::text[],
  ARRAY['waterfall', 'forest', 'beginner-friendly']::text[],
  'Talakona, in the Seshachalam hills of the Eastern Ghats, is Andhra Pradesh''s tallest waterfall at around 270 m and the centrepiece of the Sri Venkateswara National Park. The easy forest walk from the check-post to the base of the falls passes through one of South India''s most intact dry evergreen forests.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Forest check-post","coords":[79.03,13.6],"altitudeM":600},{"name":"Forest trail midpoint","coords":[79.03,13.57],"altitudeM":750},{"name":"Talakona falls base","coords":[79.03,13.55],"altitudeM":850}]$json$::jsonb,
  $json$[{"day":1,"from":"Forest check-post","to":"Falls and return","distanceKm":8,"elevationM":920,"notes":"Half-day walk; return by noon to avoid afternoon heat."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'gandikota-gorge-trek',
  'Gandikota Gorge Trek',
  'India',
  'Andhra Pradesh',
  $json$[78.27,15.26]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[78.27,15.26],[78.26,15.27],[78.25,15.28]]}$json$::jsonb,
  10,
  150,
  400,
  1,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No trekking permit required. The fort is an ASI-protected monument; no entry fee. Camping near the gorge requires prior permission from the local administration.',
  'Kadapa',
  'Drive about 70 km from Kadapa or Kurnool to Gandikota village on the banks of the Penna river. APSRTC buses from Kadapa.',
  ARRAY['Cliffs above the gorge are unguarded; keep a safe distance from the edge.', 'Very hot April-June; visit only in winter months.', 'The gorge floor track is rocky and uneven.']::text[],
  ARRAY['The ''Grand Canyon of India'' — sheer red quartzite gorge 300 m deep', '14th-century Gandikota fort on the cliff edge', 'Madhava Perumal temple and Jamia Masjid inside the fort']::text[],
  ARRAY['cultural', 'river', 'beginner-friendly']::text[],
  'Gandikota, on the banks of the Penna river in Kadapa district, is often called the Grand Canyon of India. The Penna has carved a 300 m deep gorge through red quartzite cliffs, topped by the well-preserved 14th-century Gandikota fort. The walk along the cliff edge and down to the river bank is one of South India''s most dramatic day walks.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Fort entrance","coords":[78.27,15.26],"altitudeM":350},{"name":"Gorge viewpoint","coords":[78.26,15.27],"altitudeM":380},{"name":"River bank","coords":[78.25,15.28],"altitudeM":250}]$json$::jsonb,
  $json$[{"day":1,"from":"Gandikota village","to":"Fort, gorge viewpoints and river bank","distanceKm":10,"elevationM":400,"notes":"Half-day circuit; fort in morning, gorge in afternoon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'tirumala-alipiri-steps',
  'Tirumala Alipiri Steps Trek',
  'India',
  'Andhra Pradesh',
  $json$[79.37,13.63]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[79.37,13.63],[79.36,13.67],[79.35,13.68]]}$json$::jsonb,
  11,
  850,
  853,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'No trekking permit. The Alipiri footpath is a free pilgrimage path managed by the Tirumala Tirupati Devasthanams (TTD). Keep footwear on below Mahadvaram arch; remove inside the temple complex.',
  'Tirupati',
  'Alipiri gate is 3 km from Tirupati railway station by auto-rickshaw. The 3,500-step footpath is the traditional pilgrimage route.',
  ARRAY['About 3,500 granite steps in full sun; start very early to avoid midday heat.', 'Very crowded on festival days; prefer weekdays.', 'Carry enough water; tea stalls only at Mahadvaram archway.']::text[],
  ARRAY['One of India''s most visited pilgrimage treks', '3,500 granite steps through Seshachalam forest', 'Tirumala Sri Venkateswara temple at the summit, one of the world''s richest temples']::text[],
  ARRAY['temple', 'cultural', 'beginner-friendly', 'forest']::text[],
  'The Alipiri footpath is the traditional ascent to the Sri Venkateswara temple at Tirumala, one of the most visited religious sites on earth. Around 50,000 pilgrims climb the 3,500 granite steps each day, passing through Seshachalam forest with periodic rest points, lanterns and tea stalls. The climb is considered an act of devotion.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Alipiri gate","coords":[79.37,13.63],"altitudeM":160},{"name":"Mahadvaram archway","coords":[79.36,13.67],"altitudeM":600},{"name":"Tirumala temple","coords":[79.35,13.68],"altitudeM":853}]$json$::jsonb,
  $json$[{"day":1,"from":"Alipiri gate","to":"Tirumala temple and return by road","distanceKm":11,"elevationM":853,"notes":"Start by 4 AM. Return by shared bus from Tirumala to Tirupati."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'araku-valley-coffee-trail',
  'Araku Valley Coffee Trail',
  'India',
  'Andhra Pradesh',
  $json$[82.87,18.33]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[82.87,18.33],[82.84,18.36],[82.82,18.4]]}$json$::jsonb,
  15,
  600,
  1300,
  2,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No permit required for the valley walks. Some tribal village sections may have restricted areas; enquire locally at Araku.',
  'Araku',
  'Train to Araku on the scenic Kirandul Express from Visakhapatnam (5 hrs through the Eastern Ghats). One of India''s most scenic mountain railway journeys.',
  ARRAY['Summer heat is intense; walk only in cool months.', 'Leeches in forest sections after rain.', 'Stay on marked paths near tribal villages; request permission before photographing.']::text[],
  ARRAY['Scenic valley at 900-1300 m with organic coffee and pepper plantations', 'Tribal museum at Araku showcasing Kondh, Gadaba and Koya cultures', 'Borra Caves limestone caverns 10 km away']::text[],
  ARRAY['cultural', 'forest', 'beginner-friendly']::text[],
  'Araku Valley, reached by one of India''s most beautiful mountain rail journeys from Visakhapatnam, sits at around 1000 m in the Eastern Ghats. The gentle walks through coffee and pepper plantations connect Kondh and Gadaba tribal villages. It is one of the best-known easy cultural treks in Andhra Pradesh.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Araku town","coords":[82.87,18.33],"altitudeM":980},{"name":"Coffee plantation viewpoint","coords":[82.84,18.36],"altitudeM":1100},{"name":"Tribal village Neelapalli","coords":[82.82,18.4],"altitudeM":1200}]$json$::jsonb,
  $json$[{"day":1,"from":"Araku","to":"Coffee trail and village walk","distanceKm":8,"elevationM":1200,"notes":"Visit plantation and tribal museum."},{"day":2,"from":"Araku","to":"Return and optional Borra Caves","distanceKm":7,"elevationM":1300,"notes":"Morning walk on ridge; Borra Caves visit by vehicle."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'dhupgarh-pachmarhi',
  'Dhupgarh and Pachmarhi Trails',
  'India',
  'Madhya Pradesh',
  $json$[78.44,22.47]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[78.44,22.47],[78.42,22.48],[78.4,22.45]]}$json$::jsonb,
  18,
  700,
  1352,
  2,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Satpura National Park entry permit required for most trails. Some areas inside the core zone need prior permission from the Madhya Pradesh Forest Department. The Dhupgarh summit road is accessible by vehicle; the trail section needs a guide.',
  'Pachmarhi',
  'Train to Pipariya on the Howrah-Mumbai main line, then road 47 km to Pachmarhi. Buses from Bhopal (5 hrs) and Nagpur (4 hrs).',
  ARRAY['Leopard, bison and sloth bear in the Satpura forest; use a guide for forest trails.', 'Waterfalls unsafe to swim in during and after monsoon.', 'Bee Falls section is slippery; wear non-slip shoes.']::text[],
  ARRAY['Dhupgarh at 1352 m, highest peak of the Satpura range', 'Bee Falls and Apsara Vihar waterfalls', 'Pandav Caves, ancient rock-cut cave dwellings']::text[],
  ARRAY['peak', 'waterfall', 'cultural', 'forest', 'beginner-friendly']::text[],
  'Pachmarhi, the only hill station in Madhya Pradesh, sits in the Satpura range at around 1050 m. The town is the base for a network of easy walks to Dhupgarh (1352 m, highest Satpura peak), several waterfalls, ancient Buddhist and Hindu cave sites, and viewpoints across the MP plateau.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Pachmarhi town","coords":[78.44,22.47],"altitudeM":1067},{"name":"Bee Falls","coords":[78.42,22.48],"altitudeM":950},{"name":"Dhupgarh summit","coords":[78.4,22.45],"altitudeM":1352}]$json$::jsonb,
  $json$[{"day":1,"from":"Pachmarhi","to":"Bee Falls and Pandav Caves","distanceKm":8,"elevationM":1067,"notes":"Morning walk to falls and cave sites."},{"day":2,"from":"Pachmarhi","to":"Dhupgarh sunrise and return","distanceKm":10,"elevationM":1352,"notes":"Drive to road-end, short walk to summit."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kanger-valley-chhattisgarh',
  'Kanger Valley National Park Trek',
  'India',
  'Chhattisgarh',
  $json$[81.97,19.08]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[81.97,19.08],[81.95,19.05],[81.92,19.03]]}$json$::jsonb,
  16,
  300,
  600,
  2,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'Kanger Ghati (Kanger Valley) National Park permit required. Available at the forest office in Jagdalpur. Guide compulsory for the forest routes. The park is closed approximately July-September.',
  'Jagdalpur',
  'Train to Jagdalpur on the Visakhapatnam-Jagdalpur KK Express. The national park entrance is about 25 km from Jagdalpur by road.',
  ARRAY['Park is in a Maoist-sensitive region of Bastar; check current travel advisories before visiting.', 'Wild elephant herds present; follow guide instructions.', 'Kotumsar Cave entry can be claustrophobic; torch mandatory.']::text[],
  ARRAY['Kotumsar Cave, one of India''s longest cave systems (1150 m)', 'Tirathgarh waterfall (91 m) inside the park', 'Bastar tribal culture and dense tropical forest']::text[],
  ARRAY['waterfall', 'cultural', 'forest', 'river', 'beginner-friendly']::text[],
  'Kanger Valley National Park in the Bastar region of Chhattisgarh contains one of India''s most intact tropical forests. The park''s highlights include Tirathgarh Falls, the Kutumsar and Dandak limestone caves, and the chance to observe Bastar tribal life at the edges of the reserve.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Park gate","coords":[81.97,19.08],"altitudeM":400},{"name":"Tirathgarh falls","coords":[81.95,19.05],"altitudeM":350},{"name":"Kotumsar cave","coords":[81.92,19.03],"altitudeM":450}]$json$::jsonb,
  $json$[{"day":1,"from":"Jagdalpur","to":"Tirathgarh falls and forest camp","distanceKm":8,"elevationM":400,"notes":"Drive to gate, guided forest walk to falls."},{"day":2,"from":"Forest camp","to":"Kotumsar cave and return to Jagdalpur","distanceKm":8,"elevationM":450,"notes":"Morning cave visit, return by afternoon."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'parasnath-hill',
  'Parasnath Hill Jain Pilgrimage',
  'India',
  'Jharkhand',
  $json$[86.08,23.95]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[86.08,23.95],[86.09,23.98],[86.09,24]]}$json$::jsonb,
  24,
  900,
  1365,
  2,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No trekking permit. The hill is a sacred Jain pilgrimage site; access is unrestricted but visitors should dress modestly and respect the sanctuaries. Hiring a doli (palanquin) or guide available at the base.',
  'Madhuban',
  'Train to Parasnath railway station (on Howrah-Delhi Grand Chord line), then 10 km to Madhuban, the base village. Buses from Dhanbad and Giridih.',
  ARRAY['24 km circuit with over 20 shrines; a full day''s hard walking.', 'Very cold in December-January nights; warm gear needed for overnight.', 'Pilgrimage circuit is constantly busy during Jain festivals; go on weekdays for peace.']::text[],
  ARRAY['Highest peak in Jharkhand at 1365 m', '24-shrine Jain pilgrimage circuit, sacred since at least 1st century CE', 'Sunrise views across the Chota Nagpur plateau']::text[],
  ARRAY['peak', 'temple', 'cultural']::text[],
  'Parasnath, the highest summit in Jharkhand at 1365 m, is the most sacred site in Jainism, believed to be where 20 of the 24 Tirthankaras attained moksha. The 24 km pilgrimage circuit visits each shrine, making it a demanding full-day walk. For non-pilgrims it is also a fine Eastern Indian hill trek with excellent views.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Madhuban base","coords":[86.08,23.95],"altitudeM":480},{"name":"Mid-circuit shrine","coords":[86.09,23.98],"altitudeM":1100},{"name":"Parasnath summit","coords":[86.09,24],"altitudeM":1365}]$json$::jsonb,
  $json$[{"day":1,"from":"Madhuban","to":"Summit via circuit (first half)","distanceKm":12,"elevationM":1365,"notes":"Start by 4 AM to reach summit before midday."},{"day":2,"from":"Summit","to":"Return circuit to Madhuban","distanceKm":12,"elevationM":480,"notes":"Complete the remaining shrines and descend."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'netarhat-jharkhand',
  'Netarhat Plateau Walks',
  'India',
  'Jharkhand',
  $json$[84.26,23.48]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[84.26,23.48],[84.27,23.45],[84.24,23.47]]}$json$::jsonb,
  14,
  300,
  1198,
  1,
  'Easy',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'No permit required.',
  'Netarhat',
  'Drive from Ranchi (about 156 km, 4-5 hrs) or Latehar. No direct rail to Netarhat; nearest station is Latehar (50 km).',
  ARRAY['Road to Netarhat is winding mountain road; allow extra time.', 'Very cold December-January nights; carry warm layers.', 'Limited accommodation; book in advance during holidays.']::text[],
  ARRAY['Spectacular sunrise and sunset over the Chota Nagpur plateau', 'Upper and Lower Ghagri Falls in the sal forest below the plateau', 'Magnolia Point and Sadni Falls viewpoints']::text[],
  ARRAY['waterfall', 'forest', 'beginner-friendly']::text[],
  'Netarhat, the Queen of Chotanagpur, is a small plateau station at 1198 m in Jharkhand, known for stunning sunrises and sunsets over the forest-covered plateau. Easy walks from the town lead to waterfall viewpoints and forest viewpoints across the Betla reserve.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Netarhat town","coords":[84.26,23.48],"altitudeM":1198},{"name":"Upper Ghagri Falls viewpoint","coords":[84.27,23.45],"altitudeM":1000},{"name":"Magnolia Point","coords":[84.24,23.47],"altitudeM":1150}]$json$::jsonb,
  $json$[{"day":1,"from":"Netarhat","to":"Ghagri Falls, Magnolia Point, sunset point","distanceKm":14,"elevationM":1198,"notes":"Full-day walking circuit; watch sunrise and sunset from designated viewpoints."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'living-root-bridges',
  'Double Decker Living Root Bridge Trek',
  'India',
  'Meghalaya',
  $json$[91.7,25.27]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[91.7,25.27],[91.71,25.25],[91.71,25.24]]}$json$::jsonb,
  8,
  700,
  1300,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February', 'March', 'April']::text[],
  'No Inner Line Permit for Indian nationals in Meghalaya; foreign nationals register at entry points. Village eco-fee at Nongriat.',
  'Cherrapunji',
  'Fly or drive to Shillong, then taxi to Tyrna village, the trailhead (about 60 km).',
  ARRAY['Around 3,500 steps down and back up; knees matter more than lungs.', 'Carry cash; no network or ATMs beyond Tyrna.', 'Rain is possible year-round; the steps get slick.']::text[],
  ARRAY['The famous double-decker Jingkieng Nongriat root bridge', 'Khasi tribal bio-engineering: bridges grown from Ficus roots', 'Natural swimming pools below rainbow falls']::text[],
  ARRAY['cultural', 'forest', 'river', 'waterfall']::text[],
  'The Khasi hills of Meghalaya hold the world''s only living root bridges, grown over generations from rubber-fig roots. The walk from Tyrna descends over 3,000 steps to Nongriat, whose double-decker bridge is the most celebrated of them all.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Tyrna","coords":[91.7,25.27],"altitudeM":1300},{"name":"Nongriat","coords":[91.71,25.25],"altitudeM":700},{"name":"Double decker bridge","coords":[91.71,25.24],"altitudeM":720}]$json$::jsonb,
  $json$[{"day":1,"from":"Tyrna","to":"Nongriat and return","distanceKm":8,"elevationM":720,"notes":"Steep steps; stay overnight at Nongriat for the falls."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'dzukou-valley',
  'Dzukou Valley Trek',
  'India',
  'Nagaland',
  $json$[94.05,25.62]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[94.05,25.62],[94.08,25.6],[94.1,25.58]]}$json$::jsonb,
  16,
  900,
  2450,
  2,
  'Moderate',
  ARRAY['June', 'July', 'September', 'October']::text[],
  'Nagaland requires an Inner Line Permit for all Indian and foreign visitors, obtained online before arrival.',
  'Kohima',
  'Fly to Dimapur, drive to Kohima (about 3 hrs), then taxi to Zakhama and the Japfu base.',
  ARRAY['Carry your ILP at all times; checkpoints are strict.', 'The valley is a fragile ecosystem; camping in designated spots only.', 'Weather turns fast at 2400m; carry rain protection.']::text[],
  ARRAY['The rolling valley of flowers below Japfu peak', 'Dzukou lily, endemic to this valley', 'Views toward the Barail range on the Manipur border']::text[],
  ARRAY['lake', 'forest', 'cultural']::text[],
  'Dzukou, the valley of flowers of the east, rolls out green bowls and seasonal lily blooms at around 2400m on the Nagaland-Manipur border. Reached on foot from Zakhama near Kohima, it is the Northeast''s most iconic alpine walk.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Zakhama","coords":[94.05,25.62],"altitudeM":1700},{"name":"Japfu base","coords":[94.08,25.6],"altitudeM":2100},{"name":"Dzukou valley","coords":[94.1,25.58],"altitudeM":2450}]$json$::jsonb,
  $json$[{"day":1,"from":"Zakhama","to":"Dzukou valley","distanceKm":8,"elevationM":2450,"notes":"Camp or rest-house at the valley."},{"day":2,"from":"Dzukou","to":"Zakhama","distanceKm":8,"elevationM":1700,"notes":"Explore the valley bowl, then descend."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'mullayanagiri',
  'Mullayanagiri',
  'India',
  'Karnataka',
  $json$[75.72,13.39]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[75.72,13.39],[75.73,13.38],[75.73,13.39]]}$json$::jsonb,
  6,
  500,
  1930,
  1,
  'Moderate',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February']::text[],
  'No permit required.',
  'Chikmagalur',
  'Drive 20 km from Chikmagalur to Sarpadaari, the stair trailhead on the Baba Budangiri road.',
  ARRAY['The Sarpadaari stair route is steep with exposed railings; avoid in heavy wind.', 'Mist rolls in fast in the afternoon.']::text[],
  ARRAY['Highest peak in Karnataka at 1930m', 'Sarpadaari, a dramatic stone stairway through a cleft', 'Shiva temple at the summit']::text[],
  ARRAY['peak', 'temple', 'cultural']::text[],
  'Mullayanagiri (1930m) is the highest point in Karnataka, a granite dome on the Baba Budangiri range above Chikmagalur. The Sarpadaari stairway, a rock-cut cleft climb, is the classic route to its summit temple.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Sarpadaari base","coords":[75.72,13.39],"altitudeM":1450},{"name":"Stone stairway","coords":[75.73,13.38],"altitudeM":1750},{"name":"Mullayanagiri summit","coords":[75.73,13.39],"altitudeM":1930}]$json$::jsonb,
  $json$[{"day":1,"from":"Sarpadaari","to":"Summit and return","distanceKm":6,"elevationM":1930,"notes":"Half-day; can drive nearly to the top."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kumara-parvatha',
  'Kumara Parvatha (Pushpagiri)',
  'India',
  'Karnataka',
  $json$[75.06,12.89]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[75.06,12.89],[75.08,12.87],[75.09,12.85],[75.1,12.84]]}$json$::jsonb,
  22,
  1300,
  1712,
  2,
  'Hard',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'Pushpagiri Wildlife Sanctuary rules apply; camping only at designated spots. Forest fee at Kukke Subramanya check-post.',
  'Kukke Subramanya',
  'Bus from Mangaluru or Bengaluru to Kukke Subramanya temple town.',
  ARRAY['The Girigadde-Battaradka section is steep with no water in summer.', 'Leeches abundant until December; carry salt.', 'Elephant country lower down; make noise while walking.']::text[],
  ARRAY['The 1712m roof of the Pushpagiri sanctuary', 'Shesha Parvatha''s distinctive serpent-hood summit', 'Start and finish at the sacred Kukke Subramanya temple']::text[],
  ARRAY['peak', 'forest', 'temple', 'cultural']::text[],
  'Kumara Parvatha, the second-highest Kodagu peak, rises from behind the famous Subramanya temple and offers one of the toughest two-day climbs in the Western Ghats. The summit panorama of Coorg''s green waves of hills is the reward.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kukke Subramanya","coords":[75.06,12.89],"altitudeM":300},{"name":"Girigadde","coords":[75.08,12.87],"altitudeM":1100},{"name":"Shesha Parvatha","coords":[75.09,12.85],"altitudeM":1600},{"name":"Kumara Parvatha","coords":[75.1,12.84],"altitudeM":1712}]$json$::jsonb,
  $json$[{"day":1,"from":"Kukke Subramanya","to":"Girigadde","distanceKm":10,"elevationM":1100,"notes":"Steep forest climb; camp at Girigadde."},{"day":2,"from":"Girigadde","to":"Summit and return","distanceKm":12,"elevationM":1712,"notes":"Ridge walk, then descend to temple."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'agasthyakoodam',
  'Agasthyakoodam (Agastya Mala)',
  'India',
  'Kerala',
  $json$[77.14,8.61]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.14,8.61],[77.12,8.66],[77.13,8.63]]}$json$::jsonb,
  24,
  1500,
  1868,
  2,
  'Hard',
  ARRAY['January', 'February', 'March']::text[],
  'Neyyar Wildlife Sanctuary permits only, issued by the Kerala Forest Department for a limited January-March window; daily quotas; advance online booking essential.',
  'Neyyar Dam',
  'Drive 30 km from Thiruvananthapuram to the Neyyar Dam forest office.',
  ARRAY['The trail is closed outside the January-March season to protect wildlife.', 'Only 100 trekkers per day; book well ahead.', 'Nilgiri tahr and elephant country; follow guide instructions.']::text[],
  ARRAY['Second-highest peak in Kerala at 1868m', 'Aimil elephants, tahr and endemic orchids on the climb', 'Agastya sage shrine at the summit, sacred to both Kerala and Tamil Nadu']::text[],
  ARRAY['peak', 'forest', 'cultural', 'temple']::text[],
  'Agasthyakoodam, the 1868m holy peak of the southern Western Ghats, is a regulated two-day sanctuary trek open only in the January-March season. Its rainforest slopes hold endemic wildlife and a summit shrine revered across two states.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Neyyar Dam","coords":[77.14,8.61],"altitudeM":100},{"name":"Bonakkad base","coords":[77.12,8.66],"altitudeM":900},{"name":"Agasthyakoodam summit","coords":[77.13,8.63],"altitudeM":1868}]$json$::jsonb,
  $json$[{"day":1,"from":"Bonakkad","to":"Camp midway","distanceKm":12,"elevationM":1400,"notes":"Forest camp; sanctuary permit required."},{"day":2,"from":"Camp","to":"Summit and back to Bonakkad","distanceKm":12,"elevationM":1868,"notes":"Steep grass ridge to the summit."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'kolukkumalai',
  'Kolukkumalai Tea Estate Trail',
  'India',
  'Tamil Nadu',
  $json$[77.23,10.14]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[77.23,10.14],[77.24,10.13],[77.25,10.12]]}$json$::jsonb,
  10,
  400,
  2170,
  1,
  'Moderate',
  ARRAY['January', 'February', 'March', 'April', 'November', 'December']::text[],
  'Estate access fee; jeeps from Kurangani. No ILP needed.',
  'Munnar',
  'Drive from Munnar to Kurangani, then jeep (or a hard 10 km walk) up to the estate.',
  ARRAY['Bitter cold before sunrise; carry thermals.', 'The jeep track is rough; walking up is safer in monsoon.']::text[],
  ARRAY['One of the world''s highest organically grown tea estates at 2170m', 'Sunrise over the Munnar tea country', 'Views across to Meesapulimala and the Kodaikanal ridges']::text[],
  ARRAY['peak', 'cultural', 'beginner-friendly']::text[],
  'Kolukkumalai, at 2170m, is among the highest tea estates on earth, reached by a rough jeep track or a walk from Kurangani. The sunrise from its ridge over an ocean of tea is one of Tamil Nadu''s great mountain mornings.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Kurangani","coords":[77.23,10.14],"altitudeM":1750},{"name":"Estate gate","coords":[77.24,10.13],"altitudeM":2000},{"name":"Kolukkumalai top","coords":[77.25,10.12],"altitudeM":2170}]$json$::jsonb,
  $json$[{"day":1,"from":"Kurangani","to":"Estate summit and return","distanceKm":10,"elevationM":2170,"notes":"Sunrise start; tea-factory visit on top."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'velliangiri-hills',
  'Velliangiri Hills',
  'India',
  'Tamil Nadu',
  $json$[76.68,11.05]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[76.68,11.05],[76.66,11.03],[76.65,11.02]]}$json$::jsonb,
  24,
  1500,
  1846,
  1,
  'Hard',
  ARRAY['February', 'March', 'April', 'November', 'December', 'January']::text[],
  'Forest permission at Poondi check-post; pilgrimage route, no fee for trekkers in season.',
  'Coimbatore',
  'Drive 40 km west of Coimbatore to Poondi village, the pilgrimage base.',
  ARRAY['A long 24 km day; most walkers take a pre-dawn start.', 'Seven hills must each be crossed; no water after the third.', 'Elephant presence in the forest belt; travel in groups.']::text[],
  ARRAY['The sacred Seven Hills of Shiva', 'An Isha-foundation pilgrimage path to a Shiva shrine', 'Views over the Coimbatore plains to the west coast on clear days']::text[],
  ARRAY['peak', 'temple', 'cultural', 'forest']::text[],
  'The Velliangiri range, the Seven Hills west of Coimbatore, is a demanding day pilgrimage over seven summits to a natural Shiva shrine near the top. Devotees and trekkers alike start before dawn for the 24 km round trip.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Poondi","coords":[76.68,11.05],"altitudeM":500},{"name":"Fourth hill","coords":[76.66,11.03],"altitudeM":1400},{"name":"Velliangiri shrine","coords":[76.65,11.02],"altitudeM":1846}]$json$::jsonb,
  $json$[{"day":1,"from":"Poondi","to":"Summit shrine and return","distanceKm":24,"elevationM":1846,"notes":"Pre-dawn start; carry 3+ litres."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'girnar',
  'Girnar Neminath Trail',
  'India',
  'Gujarat',
  $json$[70.55,21.52]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[70.55,21.52],[70.54,21.53],[70.53,21.54]]}$json$::jsonb,
  18,
  1000,
  1145,
  1,
  'Moderate',
  ARRAY['October', 'November', 'December', 'January', 'February']::text[],
  'No permit. Ropeway to Gorakhnath for the first peak; the highest is walked.',
  'Junagadh',
  'Auto-rickshaw from Junagadh station to the Girnar Taleti (trail base), 5 km.',
  ARRAY['About 10,000 steps in total; start at first light.', 'The final Amba Mata to Gorakhnath ridge is exposed to sun; carry water.', 'Monkeys snatch loose food.']::text[],
  ARRAY['A 10,000-step sacred climb older than most hill stations', 'Jain Neminath temple and Ashoka''s rock edict en route', 'The 1145m Gorakhnath summit over the Saurashtra plains']::text[],
  ARRAY['temple', 'cultural']::text[],
  'Girnar, the holy mountain of Saurashtra, rises from the plains near Junagadh in a great rock bastion. The stone stairway of roughly 10,000 steps passes Jain and Hindu temples, Ashoka''s edict, and ends at the Gorakhnath summit.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Girnar Taleti","coords":[70.55,21.52],"altitudeM":200},{"name":"Neminath temple","coords":[70.54,21.53],"altitudeM":700},{"name":"Gorakhnath top","coords":[70.53,21.54],"altitudeM":1145}]$json$::jsonb,
  $json$[{"day":1,"from":"Taleti","to":"Gorakhnath and return","distanceKm":18,"elevationM":1145,"notes":"Full-day; ropeway cuts the first climb."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.trails (slug, name, country, region, start_coords, route, distance_km, elevation_gain_m, max_altitude_m, duration_days, difficulty, best_months, permit_info, nearest_town, how_to_reach, safety_notes, highlights, tags, description, data_source, waypoints, itinerary)
VALUES (
  'guru-shikhar-mount-abu',
  'Guru Shikhar (Mount Abu)',
  'India',
  'Rajasthan',
  $json$[72.7,24.59]$json$::jsonb,
  $json${"type":"LineString","coordinates":[[72.7,24.59],[72.71,24.59],[72.71,24.58]]}$json$::jsonb,
  7,
  300,
  1722,
  1,
  'Easy',
  ARRAY['September', 'October', 'November', 'December', 'January', 'February', 'March']::text[],
  'No permit required.',
  'Mount Abu',
  'Drive 15 km from Mount Abu town to the Guru Shikhar road head, then a short walk.',
  ARRAY['Winter mornings are near freezing; the Aravalli wind bites.', 'Monkeys around the summit temple.']::text[],
  ARRAY['Highest peak of the Aravalli range at 1722m', 'Peaceful Guru Dattatreya temple at the top', 'Views over the whole Aravalli crest toward Gujarat']::text[],
  ARRAY['peak', 'temple', 'cultural', 'beginner-friendly']::text[],
  'Guru Shikhar, the 1722m roof of the Aravalli range, stands above the Mount Abu plateau. A short, pleasant walk from the road head leads to the Dattatreya temple and a panorama stretching across Rajasthan''s oldest mountains.',
  'Route approximate - based on known waypoints',
  $json$[{"name":"Road head","coords":[72.7,24.59],"altitudeM":1500},{"name":"Steps","coords":[72.71,24.59],"altitudeM":1650},{"name":"Guru Shikhar","coords":[72.71,24.58],"altitudeM":1722}]$json$::jsonb,
  $json$[{"day":1,"from":"Road head","to":"Summit and return","distanceKm":7,"elevationM":1722,"notes":"Easy half-day; combine with Toad Rock."}]$json$::jsonb
)
ON CONFLICT (slug) DO NOTHING;

COMMIT;
