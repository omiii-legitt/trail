-- Trail images from Wikimedia Commons (free licenses only).
-- Review before running. Run migration-add-image-columns.sql first.

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/6/68/Kedarkantha_Peak.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Kedarkantha_Peak.jpg/1920px-Kedarkantha_Peak.jpg$$,
  image_credit     = 'Kanthi Kiran',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Kedarkantha_Peak.jpg$$
WHERE slug = 'kedarkantha';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/7/77/Hampta_Pass_Himachal_Pradesh_India.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Hampta_Pass_Himachal_Pradesh_India.jpg/1920px-Hampta_Pass_Himachal_Pradesh_India.jpg$$,
  image_credit     = 'Raja Selvaraj',
  image_license    = 'CC BY 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Hampta_Pass_Himachal_Pradesh_India.jpg$$
WHERE slug = 'hampta-pass';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/5/50/Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg/1920px-Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg$$,
  image_credit     = 'Original: Rohit Sharma Derivative work: UnpetitproleX',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Valley_of_flowers_national_park,_Uttarakhand,_India_03_(edit).jpg$$
WHERE slug = 'valley-of-flowers';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/c/c9/Laxman_temple_at_Hemkund_Sahib_at_an_altitude_14%2C200_ft_DSCN3775.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Laxman_temple_at_Hemkund_Sahib_at_an_altitude_14%2C200_ft_DSCN3775.jpg/1920px-Laxman_temple_at_Hemkund_Sahib_at_an_altitude_14%2C200_ft_DSCN3775.jpg$$,
  image_credit     = 'Sumita Roy Dutta',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Laxman_temple_at_Hemkund_Sahib_at_an_altitude_14,200_ft_DSCN3775.jpg$$
WHERE slug = 'hemkund-sahib';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/8/89/Roopkund_-_The_Mystery_Lake.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Roopkund_-_The_Mystery_Lake.jpg/1920px-Roopkund_-_The_Mystery_Lake.jpg$$,
  image_credit     = 'Shubhamrathod15',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Roopkund_-_The_Mystery_Lake.jpg$$
WHERE slug = 'roopkund';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/b/b7/Entering_Har_Ki_Dun.JPG$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Entering_Har_Ki_Dun.JPG/1920px-Entering_Har_Ki_Dun.JPG$$,
  image_credit     = 'Omkar',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Entering_Har_Ki_Dun.JPG$$
WHERE slug = 'har-ki-dun';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/1e/View_of_Himalayan_Peaks_Chaukhamba%2C_Neelkanth%2C_Kamet%2C_Mana%2C_Gori_Parbat_and_Hathi_Parbat_from_Kuari_Pass.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/View_of_Himalayan_Peaks_Chaukhamba%2C_Neelkanth%2C_Kamet%2C_Mana%2C_Gori_Parbat_and_Hathi_Parbat_from_Kuari_Pass.jpg/1920px-View_of_Himalayan_Peaks_Chaukhamba%2C_Neelkanth%2C_Kamet%2C_Mana%2C_Gori_Parbat_and_Hathi_Parbat_from_Kuari_Pass.jpg$$,
  image_credit     = 'Bidhubhusan Patel',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:View_of_Himalayan_Peaks_Chaukhamba,_Neelkanth,_Kamet,_Mana,_Gori_Parbat_and_Hathi_Parbat_from_Kuari_Pass.jpg$$
WHERE slug = 'kuari-pass';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/e/ef/Tungnath%2C_highest_Shiva_temple_in_the_world.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Tungnath%2C_highest_Shiva_temple_in_the_world.jpg/1920px-Tungnath%2C_highest_Shiva_temple_in_the_world.jpg$$,
  image_credit     = 'Sujy40',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Tungnath,_highest_Shiva_temple_in_the_world.jpg$$
WHERE slug = 'chopta-tungnath';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/4/40/Brahmatal_%28cropped%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Brahmatal_%28cropped%29.jpg/1920px-Brahmatal_%28cropped%29.jpg$$,
  image_credit     = 'Arijit95jitu',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Brahmatal_(cropped).jpg$$
WHERE slug = 'brahmatal';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/4/45/Beas_kund_holy_place.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Beas_kund_holy_place.jpg/1920px-Beas_kund_holy_place.jpg$$,
  image_credit     = 'Gaurav Dhingra',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Beas_kund_holy_place.jpg$$
WHERE slug = 'beas-kund';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/c/c8/Morning_in_Triund%2C_Himachal_Pradesh%2C_India.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Morning_in_Triund%2C_Himachal_Pradesh%2C_India.jpg/1920px-Morning_in_Triund%2C_Himachal_Pradesh%2C_India.jpg$$,
  image_credit     = 'Shijoy M Mathew',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Morning_in_Triund,_Himachal_Pradesh,_India.jpg$$
WHERE slug = 'triund';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/3/34/Kheerganga_is_a_pious_hot_water_spring_Himachal_India.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/3/34/Kheerganga_is_a_pious_hot_water_spring_Himachal_India.jpg$$,
  image_credit     = 'Photos Worldwide',
  image_license    = 'CC0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Kheerganga_is_a_pious_hot_water_spring_Himachal_India.jpg$$
WHERE slug = 'kheerganga';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/e/e7/Bhrigu_Lake_by_Ahmad_Faiz_Mustafa_%283%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Bhrigu_Lake_by_Ahmad_Faiz_Mustafa_%283%29.jpg/1920px-Bhrigu_Lake_by_Ahmad_Faiz_Mustafa_%283%29.jpg$$,
  image_credit     = 'In Transit',
  image_license    = 'CC BY 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Bhrigu_Lake_by_Ahmad_Faiz_Mustafa_(3).jpg$$
WHERE slug = 'bhrigu-lake';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/17/Mantalai_Lake_%28Pin_Parvati-20000_ft.%29-1.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Mantalai_Lake_%28Pin_Parvati-20000_ft.%29-1.jpg/1920px-Mantalai_Lake_%28Pin_Parvati-20000_ft.%29-1.jpg$$,
  image_credit     = 'Bharatkaistha',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Mantalai_Lake_(Pin_Parvati-20000_ft.)-1.jpg$$
WHERE slug = 'pin-parvati';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/f/f2/Rupin_Pass.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Rupin_Pass.jpg/1920px-Rupin_Pass.jpg$$,
  image_credit     = 'Nikitaparwani',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Rupin_Pass.jpg$$
WHERE slug = 'rupin-pass';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/9/9a/Chandrakhani_pass_1%2C_himachal_pradesh.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Chandrakhani_pass_1%2C_himachal_pradesh.jpg/1920px-Chandrakhani_pass_1%2C_himachal_pradesh.jpg$$,
  image_credit     = 'Premdasan',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Chandrakhani_pass_1,_himachal_pradesh.jpg$$
WHERE slug = 'chandrakhani-pass';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/3/38/Sar_pass%2C_himachal_pradesh.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Sar_pass%2C_himachal_pradesh.jpg/1920px-Sar_pass%2C_himachal_pradesh.jpg$$,
  image_credit     = 'T.prachi',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Sar_pass,_himachal_pradesh.jpg$$
WHERE slug = 'sar-pass';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/8/8c/Nundkol_and_Gangabal_Lakes_of_Kashmir.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Nundkol_and_Gangabal_Lakes_of_Kashmir.jpg/1920px-Nundkol_and_Gangabal_Lakes_of_Kashmir.jpg$$,
  image_credit     = 'Rohit Sharma',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Nundkol_and_Gangabal_Lakes_of_Kashmir.jpg$$
WHERE slug = 'kashmir-great-lakes';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/e/e5/Tarsar_Marsar_Trek.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/e/e5/Tarsar_Marsar_Trek.jpg$$,
  image_credit     = 'Riteshmishera951150',
  image_license    = 'CC0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Tarsar_Marsar_Trek.jpg$$
WHERE slug = 'tarsar-marsar';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/a/aa/Kongmaru_La_Pass%2C_Markha_Valley_trek%2C_Ladakh%2C_India_%282018%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Kongmaru_La_Pass%2C_Markha_Valley_trek%2C_Ladakh%2C_India_%282018%29.jpg/1920px-Kongmaru_La_Pass%2C_Markha_Valley_trek%2C_Ladakh%2C_India_%282018%29.jpg$$,
  image_credit     = 'Chris Hunkeler from Carlsbad, California, USA',
  image_license    = 'CC BY-SA 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Kongmaru_La_Pass,_Markha_Valley_trek,_Ladakh,_India_(2018).jpg$$
WHERE slug = 'markha-valley';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/5/55/Stok_Kangri_.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/5/55/Stok_Kangri_.jpg$$,
  image_credit     = 'Aksveer',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Stok_Kangri_.jpg$$
WHERE slug = 'stok-kangri';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/5/58/Chadar-Zanskar.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Chadar-Zanskar.jpg/1920px-Chadar-Zanskar.jpg$$,
  image_credit     = 'Atulbhats',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Chadar-Zanskar.jpg$$
WHERE slug = 'chadar';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/d/d6/Sunkissed_Trail_of_Tumling.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Sunkissed_Trail_of_Tumling.jpg/1920px-Sunkissed_Trail_of_Tumling.jpg$$,
  image_credit     = 'Satadru306',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Sunkissed_Trail_of_Tumling.jpg$$
WHERE slug = 'sandakphu-phalut';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/0a/En_Ooru_-_Chembra_Peak_View.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/En_Ooru_-_Chembra_Peak_View.jpg/1920px-En_Ooru_-_Chembra_Peak_View.jpg$$,
  image_credit     = 'Ingo Mehling',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:En_Ooru_-_Chembra_Peak_View.jpg$$
WHERE slug = 'chembra-peak';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/3/36/Kudremukha_Mushroom.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Kudremukha_Mushroom.jpg/1920px-Kudremukha_Mushroom.jpg$$,
  image_credit     = 'Bhanurising',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Kudremukha_Mushroom.jpg$$
WHERE slug = 'kudremukh';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/9/9a/Tadiandamol_landscape_-_vrvkbgmtmk1024_%28408%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Tadiandamol_landscape_-_vrvkbgmtmk1024_%28408%29.jpg/1920px-Tadiandamol_landscape_-_vrvkbgmtmk1024_%28408%29.jpg$$,
  image_credit     = 'Vinayaraj',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Tadiandamol_landscape_-_vrvkbgmtmk1024_(408).jpg$$
WHERE slug = 'tadiandamol';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/08/Kodachadri%2CKarnataka%2CIndia.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Kodachadri%2CKarnataka%2CIndia.jpg/1920px-Kodachadri%2CKarnataka%2CIndia.jpg$$,
  image_credit     = 'Rayabhari',
  image_license    = 'CC BY 3.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Kodachadri,Karnataka,India.jpg$$
WHERE slug = 'kodachadri';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/4/4b/Harishchandragad_view_from_caves.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Harishchandragad_view_from_caves.jpg/1920px-Harishchandragad_view_from_caves.jpg$$,
  image_credit     = 'Tokendra',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Harishchandragad_view_from_caves.jpg$$
WHERE slug = 'harishchandragad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/c/cc/Sunrise_from_Kalsubai_peak_1.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Sunrise_from_Kalsubai_peak_1.jpg/1920px-Sunrise_from_Kalsubai_peak_1.jpg$$,
  image_credit     = 'Ragz13',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Sunrise_from_Kalsubai_peak_1.jpg$$
WHERE slug = 'kalsubai';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/7/7c/Rajmachi_fort_-_Pune_-Maharashtra_-DSC001.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Rajmachi_fort_-_Pune_-Maharashtra_-DSC001.jpg/1920px-Rajmachi_fort_-_Pune_-Maharashtra_-DSC001.jpg$$,
  image_credit     = 'Nikhil Thokal',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Rajmachi_fort_-_Pune_-Maharashtra_-DSC001.jpg$$
WHERE slug = 'rajmachi';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/b/ba/Dudhsagar_Falls%2C_Goa.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Dudhsagar_Falls%2C_Goa.jpg/1920px-Dudhsagar_Falls%2C_Goa.jpg$$,
  image_credit     = 'Dipayan Choudhury',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Dudhsagar_Falls,_Goa.jpg$$
WHERE slug = 'dudhsagar-falls';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/8/8f/MEESAPULIMALA_IDUKKI.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/MEESAPULIMALA_IDUKKI.jpg/1920px-MEESAPULIMALA_IDUKKI.jpg$$,
  image_credit     = 'Niyas8001',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:MEESAPULIMALA_IDUKKI.jpg$$
WHERE slug = 'meesapulimala';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/6/63/Nilgir_Pipit_anamudi_shola_kerala_IMG_2074.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Nilgir_Pipit_anamudi_shola_kerala_IMG_2074.jpg/1920px-Nilgir_Pipit_anamudi_shola_kerala_IMG_2074.jpg$$,
  image_credit     = 'Firos AK',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Nilgir_Pipit_anamudi_shola_kerala_IMG_2074.jpg$$
WHERE slug = 'anamudi';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/03/Everest_base_camp_%28EBC%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Everest_base_camp_%28EBC%29.jpg/1920px-Everest_base_camp_%28EBC%29.jpg$$,
  image_credit     = 'Sangyam adventurer',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Everest_base_camp_(EBC).jpg$$
WHERE slug = 'everest-base-camp';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/9/92/Aerial_View_of_Peaks_of_Khumbu%2C_Ngozumpa_Glacier_and_Gokyo_Lakes_%28crop%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Aerial_View_of_Peaks_of_Khumbu%2C_Ngozumpa_Glacier_and_Gokyo_Lakes_%28crop%29.jpg/1920px-Aerial_View_of_Peaks_of_Khumbu%2C_Ngozumpa_Glacier_and_Gokyo_Lakes_%28crop%29.jpg$$,
  image_credit     = 'Original: Megaurab09 Derivative work: UnpetitproleX',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Aerial_View_of_Peaks_of_Khumbu,_Ngozumpa_Glacier_and_Gokyo_Lakes_(crop).jpg$$
WHERE slug = 'gokyo-lakes';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/7/74/Renjola_Pass_Lake.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Renjola_Pass_Lake.jpg/1920px-Renjola_Pass_Lake.jpg$$,
  image_credit     = 'Aalokshishya',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Renjola_Pass_Lake.jpg$$
WHERE slug = 'three-passes';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/1a/Annapurna_Massif-IMG_5221-Pano.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Annapurna_Massif-IMG_5221-Pano.jpg/1920px-Annapurna_Massif-IMG_5221-Pano.jpg$$,
  image_credit     = 'Bijay Chaurasia',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Annapurna_Massif-IMG_5221-Pano.jpg$$
WHERE slug = 'annapurna-base-camp';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/0e/Bos_grunniens_at_Letdar_on_Annapurna_Circuit.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Bos_grunniens_at_Letdar_on_Annapurna_Circuit.jpg/1920px-Bos_grunniens_at_Letdar_on_Annapurna_Circuit.jpg$$,
  image_credit     = 'travelwayoflife',
  image_license    = 'CC BY-SA 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Bos_grunniens_at_Letdar_on_Annapurna_Circuit.jpg$$
WHERE slug = 'annapurna-circuit';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/7/7a/Ghorepani_poon_hill_trek.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Ghorepani_poon_hill_trek.jpg/1920px-Ghorepani_poon_hill_trek.jpg$$,
  image_credit     = 'Nir gurung',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Ghorepani_poon_hill_trek.jpg$$
WHERE slug = 'poon-hill';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/b/b5/Annapurna_Range_as_Seen_during_Mardi_Himal_Trek.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Annapurna_Range_as_Seen_during_Mardi_Himal_Trek.jpg/1920px-Annapurna_Range_as_Seen_during_Mardi_Himal_Trek.jpg$$,
  image_credit     = 'Kuber Rana Magar',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Annapurna_Range_as_Seen_during_Mardi_Himal_Trek.jpg$$
WHERE slug = 'mardi-himal';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/b/bf/Langtang_Range_from_Pangsanglaa.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Langtang_Range_from_Pangsanglaa.jpg/1920px-Langtang_Range_from_Pangsanglaa.jpg$$,
  image_credit     = 'Bibek010',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Langtang_Range_from_Pangsanglaa.jpg$$
WHERE slug = 'langtang-valley';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/a/ae/Gosaikunda_lake-Langtang_National_Park.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Gosaikunda_lake-Langtang_National_Park.jpg/1920px-Gosaikunda_lake-Langtang_National_Park.jpg$$,
  image_credit     = 'Sangyam adventurer',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Gosaikunda_lake-Langtang_National_Park.jpg$$
WHERE slug = 'gosaikunda';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/15/12_Days_Manaslu_circuit_trek.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/12_Days_Manaslu_circuit_trek.jpg/1920px-12_Days_Manaslu_circuit_trek.jpg$$,
  image_credit     = 'Nepalgram',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:12_Days_Manaslu_circuit_trek.jpg$$
WHERE slug = 'manaslu-circuit';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/4/4b/Tsum_Valley.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Tsum_Valley.jpg/1920px-Tsum_Valley.jpg$$,
  image_credit     = 'Tsephu',
  image_license    = 'CC BY 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Tsum_Valley.jpg$$
WHERE slug = 'tsum-valley';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/17/Jharkot_Village-Upper_Mustang_Trek-1281.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Jharkot_Village-Upper_Mustang_Trek-1281.jpg/1920px-Jharkot_Village-Upper_Mustang_Trek-1281.jpg$$,
  image_credit     = 'Bijay Chaurasia',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Jharkot_Village-Upper_Mustang_Trek-1281.jpg$$
WHERE slug = 'upper-mustang';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/b/bd/Kanchnjunga.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Kanchnjunga.jpg/1920px-Kanchnjunga.jpg$$,
  image_credit     = 'Nir gurung',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Kanchnjunga.jpg$$
WHERE slug = 'kanchenjunga-base-camp';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/1c/Upper_Dolpo_2017_Oct.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Upper_Dolpo_2017_Oct.jpg/1920px-Upper_Dolpo_2017_Oct.jpg$$,
  image_credit     = 'Outlaw Django',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Upper_Dolpo_2017_Oct.jpg$$
WHERE slug = 'upper-dolpo';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/b/bf/Rara_Lake%2C_Mugu%2C_Nepal.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Rara_Lake%2C_Mugu%2C_Nepal.jpg/1920px-Rara_Lake%2C_Mugu%2C_Nepal.jpg$$,
  image_credit     = 'Chandra Chakradhar',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Rara_Lake,_Mugu,_Nepal.jpg$$
WHERE slug = 'rara-lake';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/1b/Khopra_Danda.png$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/1/1b/Khopra_Danda.png$$,
  image_credit     = 'Vishalmag',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Khopra_Danda.png$$
WHERE slug = 'khopra-danda';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/c/cc/Lohagad_Fort_Tomb_3.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Lohagad_Fort_Tomb_3.jpg/1920px-Lohagad_Fort_Tomb_3.jpg$$,
  image_credit     = 'Rangan Datta Wiki',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Lohagad_Fort_Tomb_3.jpg$$
WHERE slug = 'lohagad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/a/ad/Fortified_Wall_Visapur_Fort_Pune_Maharashtra.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/a/ad/Fortified_Wall_Visapur_Fort_Pune_Maharashtra.jpg$$,
  image_credit     = 'Tejas168',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Fortified_Wall_Visapur_Fort_Pune_Maharashtra.jpg$$
WHERE slug = 'visapur';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/e/e2/Tikona_fort_ramparts.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/e/e2/Tikona_fort_ramparts.jpg$$,
  image_credit     = 'Hrishikesh Burkule',
  image_license    = 'CC BY 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Tikona_fort_ramparts.jpg$$
WHERE slug = 'tikona';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/4/49/Fort_Tung_%28or_Kathingad%29_seen_from_base_%2852561096645%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Fort_Tung_%28or_Kathingad%29_seen_from_base_%2852561096645%29.jpg/1920px-Fort_Tung_%28or_Kathingad%29_seen_from_base_%2852561096645%29.jpg$$,
  image_credit     = 'Dinesh Valke from Thane, India',
  image_license    = 'CC BY-SA 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Fort_Tung_(or_Kathingad)_seen_from_base_(52561096645).jpg$$
WHERE slug = 'tung-fort';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/7/79/A_view_of_fort_torna_in_monsoon.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/A_view_of_fort_torna_in_monsoon.jpg/1920px-A_view_of_fort_torna_in_monsoon.jpg$$,
  image_credit     = 'Pushpak14795',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:A_view_of_fort_torna_in_monsoon.jpg$$
WHERE slug = 'torna';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/7/73/Bali_Khila_Rajgad_Maharashtra.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Bali_Khila_Rajgad_Maharashtra.jpg/1920px-Bali_Khila_Rajgad_Maharashtra.jpg$$,
  image_credit     = 'Cj.samson',
  image_license    = 'CC BY 3.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Bali_Khila_Rajgad_Maharashtra.jpg$$
WHERE slug = 'rajgad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/9/93/Raigad_Fort-Rigad.JPG$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Raigad_Fort-Rigad.JPG/1920px-Raigad_Fort-Rigad.JPG$$,
  image_credit     = 'Gbaadkar',
  image_license    = 'CC BY-SA 3.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Raigad_Fort-Rigad.JPG$$
WHERE slug = 'raigad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/e/e3/Sinhagad_Fort_%2864325%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Sinhagad_Fort_%2864325%29.jpg/1920px-Sinhagad_Fort_%2864325%29.jpg$$,
  image_credit     = 'Suraj Digrase',
  image_license    = 'CC0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Sinhagad_Fort_(64325).jpg$$
WHERE slug = 'sinhagad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/3/39/Pratapgad_Fort%2CMaharashtra%2CIndia.JPG$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Pratapgad_Fort%2CMaharashtra%2CIndia.JPG/1920px-Pratapgad_Fort%2CMaharashtra%2CIndia.JPG$$,
  image_credit     = 'Aniket Wadkar',
  image_license    = 'CC BY-SA 3.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Pratapgad_Fort,Maharashtra,India.JPG$$
WHERE slug = 'pratapgad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/c/c0/Purandar_fort_107.JPG$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Purandar_fort_107.JPG/1920px-Purandar_fort_107.JPG$$,
  image_credit     = 'Abhijeet Safai',
  image_license    = 'CC BY-SA 3.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Purandar_fort_107.JPG$$
WHERE slug = 'purandar';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/b/b0/Korigad_Fort_20180923_141321.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Korigad_Fort_20180923_141321.jpg/1920px-Korigad_Fort_20180923_141321.jpg$$,
  image_credit     = 'Vengolis',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Korigad_Fort_20180923_141321.jpg$$
WHERE slug = 'korigad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/5/5e/Kothaligad_Fort.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Kothaligad_Fort.jpg/1920px-Kothaligad_Fort.jpg$$,
  image_credit     = 'Ankit Patel',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Kothaligad_Fort.jpg$$
WHERE slug = 'kothaligad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/02/Peb_Fort_%28Wikatgadh%29_-_panoramio.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/0/02/Peb_Fort_%28Wikatgadh%29_-_panoramio.jpg$$,
  image_credit     = 'Rohan Patil',
  image_license    = 'CC BY-SA 3.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Peb_Fort_(Wikatgadh)_-_panoramio.jpg$$
WHERE slug = 'peb-vikatgad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/c/c9/Andharban_Jungle_Pune.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Andharban_Jungle_Pune.jpg/1920px-Andharban_Jungle_Pune.jpg$$,
  image_credit     = 'Rushikesh Convirza',
  image_license    = 'CC0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Andharban_Jungle_Pune.jpg$$
WHERE slug = 'andharban';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/08/Maharashtra%2C_Devkund.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Maharashtra%2C_Devkund.jpg/1920px-Maharashtra%2C_Devkund.jpg$$,
  image_credit     = 'Abhinav Varshney',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Maharashtra,_Devkund.jpg$$
WHERE slug = 'devkund-waterfall';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/18/Harihar_-_View_from_Harihar_%2811253965356%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Harihar_-_View_from_Harihar_%2811253965356%29.jpg/1920px-Harihar_-_View_from_Harihar_%2811253965356%29.jpg$$,
  image_credit     = 'Elroy Serrao',
  image_license    = 'CC BY-SA 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Harihar_-_View_from_Harihar_(11253965356).jpg$$
WHERE slug = 'harihar-fort';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/9/9b/Ratangad_fort_from_ratanwadi.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Ratangad_fort_from_ratanwadi.jpg/1920px-Ratangad_fort_from_ratanwadi.jpg$$,
  image_credit     = 'Ccmarathe',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Ratangad_fort_from_ratanwadi.jpg$$
WHERE slug = 'ratangad';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/c/cd/Salher_fort_-_Parshuram_temple_at_the_summit-_as_seen_from_Fort_Salota.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/c/cd/Salher_fort_-_Parshuram_temple_at_the_summit-_as_seen_from_Fort_Salota.jpg$$,
  image_credit     = 'Shirishghan',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Salher_fort_-_Parshuram_temple_at_the_summit-_as_seen_from_Fort_Salota.jpg$$
WHERE slug = 'salher-salota';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/02/Naneghat_Maharashtra_India_geography.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Naneghat_Maharashtra_India_geography.jpg/1920px-Naneghat_Maharashtra_India_geography.jpg$$,
  image_credit     = 'soumitra911 from Pune, India',
  image_license    = 'CC BY 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Naneghat_Maharashtra_India_geography.jpg$$
WHERE slug = 'naneghat-pass';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/0/0b/KALAVANTIN_DURG_%28FORT%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/KALAVANTIN_DURG_%28FORT%29.jpg/1920px-KALAVANTIN_DURG_%28FORT%29.jpg$$,
  image_credit     = 'Anthonyrosyl',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:KALAVANTIN_DURG_(FORT).jpg$$
WHERE slug = 'kalavantin-durg';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/d/d6/Double_decker_living_root_bridge_02.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Double_decker_living_root_bridge_02.jpg/1920px-Double_decker_living_root_bridge_02.jpg$$,
  image_credit     = 'Chiranjeeb Baul',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Double_decker_living_root_bridge_02.jpg$$
WHERE slug = 'living-root-bridges';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/4/44/Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_%28edit%29.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_%28edit%29.jpg/1920px-Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_%28edit%29.jpg$$,
  image_credit     = 'Original: Samudra Bikash Hazarika Derivative work: UnpetitproleX',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Breathtaking_beauty_of_Dzukou_Valley_in_Manipur-Nagaland_border_(edit).jpg$$
WHERE slug = 'dzukou-valley';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/8/8e/Mullayanagiri%2C_Chikmagalur_district_of_Karnataka.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Mullayanagiri%2C_Chikmagalur_district_of_Karnataka.jpg/1920px-Mullayanagiri%2C_Chikmagalur_district_of_Karnataka.jpg$$,
  image_credit     = 'RakeshRaju M',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Mullayanagiri,_Chikmagalur_district_of_Karnataka.jpg$$
WHERE slug = 'mullayanagiri';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/a/ad/KumaraParvata.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/KumaraParvata.jpg/1920px-KumaraParvata.jpg$$,
  image_credit     = 'Sujay Kulkarni',
  image_license    = 'Public domain',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:KumaraParvata.jpg$$
WHERE slug = 'kumara-parvatha';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/1/1e/Way_to_agasthyamala.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Way_to_agasthyamala.jpg/1920px-Way_to_agasthyamala.jpg$$,
  image_credit     = 'Arun Gopi',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Way_to_agasthyamala.jpg$$
WHERE slug = 'agasthyakoodam';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/d/df/Board_description_of_the_tea_estate_-_panoramio.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Board_description_of_the_tea_estate_-_panoramio.jpg/1920px-Board_description_of_the_tea_estate_-_panoramio.jpg$$,
  image_credit     = 'Arun Muralidhar',
  image_license    = 'CC BY-SA 3.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Board_description_of_the_tea_estate_-_panoramio.jpg$$
WHERE slug = 'kolukkumalai';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/6/69/Angry_Birds.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Angry_Birds.jpg/1920px-Angry_Birds.jpg$$,
  image_credit     = 'Vinoth Selvaraj',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Angry_Birds.jpg$$
WHERE slug = 'velliangiri-hills';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/3/3f/Girnar_Jain_temple_-_Neminath_temple.jpg$$,
  image_thumb_url  = $$https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Girnar_Jain_temple_-_Neminath_temple.jpg/1920px-Girnar_Jain_temple_-_Neminath_temple.jpg$$,
  image_credit     = 'Emmanuel DYAN from Paris, France',
  image_license    = 'CC BY 2.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Girnar_Jain_temple_-_Neminath_temple.jpg$$
WHERE slug = 'girnar';

UPDATE trails SET
  image_url        = $$https://upload.wikimedia.org/wikipedia/commons/5/5f/Guru_Shikhar_Mount_Abu.jpg$$,
  image_thumb_url  = $$https://upload.wikimedia.org/wikipedia/commons/5/5f/Guru_Shikhar_Mount_Abu.jpg$$,
  image_credit     = 'Mschhipa',
  image_license    = 'CC BY-SA 4.0',
  image_source_url = $$https://commons.wikimedia.org/wiki/File:Guru_Shikhar_Mount_Abu.jpg$$
WHERE slug = 'guru-shikhar-mount-abu';
