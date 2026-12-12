# Hero facts sources (PHASE 4)

Facts live in `data/hero-facts.json`; SQL updates live in `supabase/hero-facts.sql`
(run after `supabase/migration-hero-fact.sql`). Every fact is ≤ 140 characters,
plain text, and altitude figures match the `maxAltitudeM` field in `data/trails.ts`.

## Facts written (51 of 51 trails)

| slug | fact | source / basis |
| --- | --- | --- |
| kedarkantha | A 3,800 m winter summit in Govind Wildlife Sanctuary, loved for its snow-covered oak forests and 360-degree Himalayan panorama. | Dataset description; Govind Wildlife Sanctuary winter summit, widely documented. |
| hampta-pass | A 4,270 m crossover pass linking the lush Kullu valley with the arid Lahaul-Spiti desert in one short trek. | Standard Kullu–Lahaul crossover route description (Wikipedia/guides). |
| valley-of-flowers | A UNESCO World Heritage meadow in Uttarakhand where over 300 species of alpine flowers bloom beneath snow peaks each monsoon. | UNESCO World Heritage listing (Nanda Devi National Park). |
| hemkund-sahib | One of the highest Sikh pilgrimage sites: a gurudwara beside a glacial lake at 4,329 m, ringed by seven Himalayan peaks. | Widely documented Sikh pilgrimage site at 4,329 m beside a glacial lake. |
| roopkund | A 5,029 m glacial lake where several hundred human skeletons, dated to around the 9th century, appear as the snow melts. | Published radiocarbon studies of the skeletal remains (~9th century). |
| har-ki-dun | The 'Valley of Gods' in Govind Wildlife Sanctuary, linked to the Mahabharata and reached past Osla's carved wooden temples. | Dataset description; Pandava association and Osla village temples. |
| kuari-pass | Lord Curzon's 1905 route to a 4,268 m pass that frames close views of Nanda Devi, Dronagiri and Kamet. | Curzon Trail history (trekked by Lord Curzon, 1905). |
| chopta-tungnath | Tungnath at 3,680 m is the highest of the five Panch Kedar temples; Chandrashila above adds a full peak panorama. | Tungnath as the highest of the Panch Kedar temples, widely documented. |
| brahmatal | A quiet winter trek in Uttarakhand to a frozen lake at 3,800 m with unobstructed views of Trishul and Nanda Ghunti. | Dataset description; frozen winter lake with Trishul/Nanda Ghunti views. |
| dodital-darwa | A trout-filled lake revered as the birthplace of Lord Ganesha, with the trek continuing over Darwa Pass at 4,110 m. | Ganesha birthplace legend and trout lake, widely documented. |
| beas-kund | A glacial lake at 3,540 m held to be the mythological source of the Beas river, a short climb above Solang near Manali. | Beas river source lake, standard guide and dataset description. |
| triund | The classic ridge camp above Dharamshala at 2,875 m with a front-row view of the Dhauladhar snow line. | Standard Dharamshala/Dhauladhar ridge day trek description. |
| kheerganga | A pilgrimage trail up the Parvati valley to a natural hot-spring bathing pool at 2,960 m. | Natural hot spring at Kheerganga, widely documented. |
| bhrigu-lake | A sacred glacial lake at 4,300 m where the sage Bhrigu is said to have meditated, a short climb above Manali's meadows. | Sage Bhrigu meditation tradition at the lake, widely documented. |
| pin-parvati | A demanding 5,319 m glacier pass that links the green Parvati valley of Kullu with the Buddhist desert of Spiti. | Parvati valley–Spiti glacier crossing, standard route description. |
| rupin-pass | A dramatic 4,650 m crossover, famous for its hanging village of Jakha and a trail that passes beneath frozen waterfalls. | Hanging village of Jakha and frozen waterfall section, documented. |
| chandrakhani-pass | A 3,660 m pass above Naggar that crosses into the isolated Malana valley, whose village long governed itself by its own laws. | Malana valley isolation and self-governance, widely documented. |
| sar-pass | A classic YHAI summer trek in Kullu to a 4,250 m snow pass named for the small lake, or sar, just beneath it. | YHAI-organised summer trek to Sar Pass, widely documented. |
| kashmir-great-lakes | A ridge-and-pass traverse linking seven alpine lakes, including Vishansar, Krishansar, Gadsar and Gangabal, above Sonamarg. | Named chain of lakes (Vishansar, Gadsar, Gangabal) on the standard route. |
| tarsar-marsar | A Kashmir trek pairing the intensely blue cirque lake of Tarsar with the wider, wilder basin of Marsar in the Lidder valley. | Twin lakes in the Lidder valley, standard route description. |
| markha-valley | Ladakh's classic homestay trek, crossing Ganda La and Kongmaru La beneath the 6,400 m peak of Kang Yatze. | Ganda La/Kongmaru La crossings below Kang Yatze, documented. |
| stok-kangri | A 6,153 m summit above Leh, often the first 6,000 m peak for trekkers, with views across the Ladakh and Zanskar ranges. | Popular 6,000 m trekking summit near Leh, widely documented. |
| chadar | A winter walk on the frozen sheet of the Zanskar river through a gorge that becomes unreachable once the ice melts. | Frozen Zanskar river winter route, widely documented. |
| sandakphu-phalut | Sandakphu, the highest point of West Bengal at 3,636 m, shows Everest, Lhotse, Makalu and Kanchenjunga from one ridge. | Highest point of West Bengal; four-peak ridge panorama (dataset-supported). |
| dzongri-goechala | Sikkim's premier trek to Goechala at 4,940 m, the closest a walking trail comes to Kanchenjunga's south face. | Goechala viewpoint facing Kanchenjunga south face, documented. |
| chembra-peak | Wayanad's highest summit at 2,100 m, reached past a heart-shaped lake that locals say never dries up. | Highest summit in Wayanad; heart-shaped lake, widely documented. |
| kudremukh | A 1,894 m peak named for its horse-face profile, inside a national park famed for its shola grasslands and lion-tailed macaques. | Horse-face peak profile; national park shola grasslands and lion-tailed macaques. |
| tadiandamol | The highest peak of Coorg district at 1,748 m, a grass-ridge day walk through shola forest above coffee estates. | Highest peak of Kodagu (Coorg) district, documented. |
| kodachadri | A 1,343 m Western Ghats summit with a temple at its top and, on clear evenings, a distant view of the Arabian Sea coast. | Summit temple inside Mookambika Wildlife Sanctuary, documented. |
| harishchandragad | A 1,424 m hill fort famed for Konkankada, a sheer overhanging cliff that looks straight down on the Konkan plains. | Konkankada overhanging cliff, widely documented. |
| kalsubai | Maharashtra's highest peak at 1,646 m, nicknamed the Everest of Maharashtra, with iron ladders on its final slopes. | Highest peak in Maharashtra; 'Everest of Maharashtra' nickname. |
| rajmachi | Twin Sahyadri forts, Shrivardhan and Manaranjan, above Lonavala, linked by a classic monsoon valley trek. | Twin forts Shrivardhan and Manaranjan above Lonavala, documented. |
| dudhsagar-falls | A four-tier 'Sea of Milk' waterfall on the Goa-Karnataka border, crossed by a railway bridge made famous by films. | Four-tier 'Sea of Milk' falls on the Goa–Karnataka border; railway bridge. |
| meesapulimala | The second-highest peak of the Western Ghats at 2,640 m, a high ridge walk above Munnar's tea estates. | Second-highest Western Ghats peak, commonly cited alongside Anamudi. |
| anamudi | Anamudi at 2,695 m is the highest peak in India south of the Himalaya, rising above Eravikulam National Park near Munnar. | Highest peak in India south of the Himalaya, widely documented. |
| everest-base-camp | The classic walk through Sherpa villages to the foot of the world's highest mountain, ending at 5,364 m on the Khumbu Glacier. | Everest as the world's highest mountain; EBC at 5,364 m, documented. |
| gokyo-lakes | A chain of six turquoise glacial lakes beneath Cho Oyu, with the Gokyo Ri viewpoint at 5,357 m over the Everest range. | Six Gokyo lakes and Gokyo Ri viewpoint, documented. |
| three-passes | The fullest Khumbu circuit, crossing Kongma La, Cho La and Renjo La above 5,000 m to link Everest Base Camp with Gokyo. | Kongma La, Cho La and Renjo La crossings, documented. |
| annapurna-base-camp | A trek into the Annapurna Sanctuary, a glacial cirque ringed by high peaks that include Annapurna I at 8,091 m. | Annapurna Sanctuary cirque and Annapurna I (8,091 m). |
| annapurna-circuit | One of the world's classic long treks, circling the Annapurna massif and crossing Thorong La at 5,416 m. | Classic circuit of the Annapurna massif; Thorong La at 5,416 m. |
| poon-hill | A famous sunrise viewpoint at 3,210 m framing Dhaulagiri, Annapurna I and Machapuchare in a single panorama. | Sunrise viewpoint over Dhaulagiri and the Annapurna range, documented. |
| mardi-himal | A quieter Annapurna route whose high camp at 4,500 m looks onto Machapuchare, the sacred peak that has never been summited. | Machapuchare has never been summited (climbing permit ban since 1960s attempt). |
| langtang-valley | Nepal's closest high valley to Kathmandu, with Kyanjin Gompa's monastery and yak-cheese factory under Langtang Lirung's 7,227 m wall. | Kyanjin Gompa and Langtang Lirung (7,227 m), documented. |
| gosaikunda | A sacred alpine lake at 4,380 m named in Hindu scripture, drawing thousands of pilgrims each August for Janai Purnima. | Sacred lake; Janai Purnima pilgrimage each August, documented. |
| manaslu-circuit | A remote circuit of Manaslu, the world's eighth-highest peak at 8,163 m, crossing the Larke La pass at 5,106 m. | Manaslu (8,163 m) as the world's eighth-highest; Larke La at 5,106 m. |
| tsum-valley | A secluded Tibetan Buddhist valley off the Manaslu route, long closed to outsiders and known for its intact monastery culture. | Tibetan Buddhist valley long restricted to trekkers (opened 2008). |
| upper-mustang | A restricted rain-shadow kingdom north of the Annapurna range, centred on the walled medieval capital of Lo Manthang. | Restricted region opened in 1992; walled capital Lo Manthang. |
| kanchenjunga-base-camp | A long, remote traverse to the north and south base camps of Kanchenjunga, at 8,586 m the world's third-highest mountain. | Kanchenjunga (8,586 m), world's third-highest; Pangpema/Oktang camps. |
| upper-dolpo | A remote trans-Himalayan region behind Dhaulagiri, home to Shey Phoksundo lake and the setting of the book The Snow Leopard. | Shey Phoksundo lake; setting of Peter Matthiessen's The Snow Leopard. |
| rara-lake | Nepal's largest lake at 2,990 m, the centrepiece of Rara National Park in the remote Mugu district. | Nepal's largest lake; centrepiece of Rara National Park, Mugu. |
| khopra-danda | A quiet community-lodge ridge at 3,660 m with continuous views of Dhaulagiri and the Annapurna range above Ghorepani. | Khopra ridge community-lodge trek with Dhaulagiri views, documented. |

## Trails left NULL (0)

None — every trail in the dataset has at least one well-documented claim to fame.
