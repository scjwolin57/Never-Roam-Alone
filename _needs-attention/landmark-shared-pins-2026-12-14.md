# Landmark pins: items to decide (shared-pin pass, 2026-12-14)

The shared-pin pass found every pair of landmarks in one guide that sat on the same pin (or within 50 m). 305 pairs, 452 slots, 182 guides. 83 pairs are genuinely side by side and were left alone. The rest were researched (OpenStreetMap, Wikidata, official pages) and 113 pins were moved; 179 pairs are still within 50 m (32 exactly the same), and every one is explained: side by side for real, flagged below, or a duplicate entry. See the five commits "Landmark pins: fix shared pins, batch N of 5" for the full log.

These items were not moved, because moving them is your call or no source confirms a location. Nothing here was guessed.

## 1. Landmarks that are really day trips (outside the city)

Question: move each to the guide's day trips (half or full day), or keep as a landmark? The pin is already the true location (except where noted), so the 30-minute rule (decisions.md 2026-09-23) will flag them.

| Guide | Landmark | True pin | Distance | Source |
|---|---|---|---|---|
| Sana'a | #9 Wadi Dhahr Valley | 15.44101, 44.12516 | 11.82 km straight line | OSM way 1530760059 'دار الحجر' (tourism=museum); Wikidata Q3025692 'Dar al-Hajar' P625 15.4412,44.1253; OSM node 1222651084 'وادي ظهر' (natural=valley) 15.45,44 |
| Abha | #7 Asir National Park | 18.31020, 42.35229 | 19.23 km straight line | Wikidata Q21074636 P625 (18.310203, 42.352294); en.wikipedia 'Asir National Park' (6,490 km2, Red Sea coast to the mountains; infobox point 17.92222, 42.22778) |
| Mamoudzou | #10 Saziley Point and Marine Turtle Beaches | -12.97456, 45.20436 | 21.72 km straight line | OSM node 4808621423 'Pointe Saziley' (natural=cape); OSM way 828205003 'Plage de Saziley' -12.9854446, 45.1804759; Wikidata Q7429414 'Pointes et plages de Sazil |
| Baracoa | #5 Yumurí Canyon | 20.30103, -74.29476 | 23.12 km straight line | OSM node 1997958330 'Boca de Yumurí' (tourism=viewpoint); OSM node 2160810865 Boca de Yumurí (place=village); Wikidata Q23785993 (Río Yumurí mouth) P625 20.3027 |
| Siddharthanagar | #1 Maya Devi Temple, Lumbini | 27.46955, 83.27579 | 17.76 km straight line | Wikidata Q15238480 P625 27.469554,83.275788; OSM node 4285950089 Ashoka Pillar beside it |
| Laayoune | #9 Foum el Oued Beach | 27.17750, -13.39806 | 19.45 km straight line | Wikidata Q23939038 'Foum el Oued' P625; OSM relation 3417102 'Foum El Oued' (boundary=administrative) 27.176799,-13.3925657; Wikidata Q25454472 Foum El Oued |
| Marsa Alam | #1 Abu Dabbab Bay | 25.33889, 34.73722 | 33.79 km straight line | Wikidata Q14548758 'Marsa Abu Dabbab' P625; Wikidata Q108887804 'Abu Dabbab Reef' 25.3156,34.7677 |
| Marsa Alam | #5 Sikait Roman Emerald Mines | 24.63156, 34.79599 | 49.54 km straight line | Wikidata Q9336835 'Sikait' P625; Wikidata Q23936918 'Wadi Sikait' 24.583333,34.8 |

Also outside the city, with pins already right: Siddharthanagar's #2 Ashoka Pillar stands beside the Maya Devi Temple in Lumbini (about 22 km by road), and Sana'a's Dar al-Hajar (Rock Palace) is the anchor of Wadi Dhahr (about 15 km by road). Each now shares a pin with its partner, which is correct; if one moves to day trips, the other should too.

## 2. Location not confirmed (pin left as it was, still shared)

Question for each: accept the candidate below, give a pin (a Google Maps link settles it), or remove the landmark.

| Guide | Landmark | Stored pin | What was found |
|---|---|---|---|
| Douala | #10 Monument des Rois Akwa | 4.05314, 9.69958 | No source gives the monument's location. The Akwa chiefdom seat (Q130425744) is 100 m from the stored pin but it is not confirmed that the monument stands there. |
| Goma | #7 Goma Cathedral Ruins (Notre-Dame ruins) | -1.65850, 29.22045 | No source names a 'Notre-Dame' cathedral ruin in Goma. The diocese cathedral is Saint-Joseph (OSM and Wikidata agree, Murara, 1.1 km from centre), but no source confirms it is the 2002 lava ruin or that ruins are still visible. Name and blurb need checking before any pin. |
| Mek'ele | #5 Kedamay Weyane Market | 13.49633, 39.47427 | Kedamay Weyane is the name of a Mekelle sub-city, not a confirmed market. No source places a market by that name. The stored pin is a placeholder. |
| Saint Martin's Island | #5 Saint Martin's Jetty | 20.63324, 92.32479 | No mapped jetty object. Stored pin is the OSM village node 'সেন্ট মার্টিন' in the north, where the jetty is said to be, but not confirmed. |
| Saint Martin's Island | #8 Saint Martin's Bazaar | 20.63324, 92.32479 | No source places the bazaar. Stored pin is the village node in the north. |
| Timbuktu | #8 Well of Old Bouctou | 16.77020, -3.00825 | Sources place the well in the Ethnological Museum courtyard near Sidi Yahia Mosque (Wikidata Q2843735 16.772333,-3.007167), but the museum is not mapped, and one source doubts the well survives. |
| Timbuktu | #10 Grand Marché and Saharan Dunes | 16.77020, -3.00825 | Only one source (OSM) for the market, 0.5 km from the stored pin. The 'Saharan dunes' half is not a place. Candidate pin 16.7743697,-3.0071022 if one OSM source is accepted. |
| Kaş | #6 Doric Rock Tomb | 36.19991, 29.63955 | Only Wikidata gives a point (about 160 m NE of the theatre); no named OSM object, vici.org has no Doric Tomb entry, and written sources disagree on whether it is above or below the theatre. Candidate is the Wikidata point, not confirmed. The stored pin is wrong either way (it is the town square, 300 m away). |
| Leticia | #3 Mundo Amazónico Ethnobotanical Park | -4.20316, -69.93591 | The park is clearly out on the Leticia-Tarapacá road, not at the stored in-town pin. OSM has a named polygon about 8 km north, which fits Km 7.7, but the OSM address label says 'Kilometro 11' and no second source gives coordinates, so it is not confirmed within 300 m. Candidate: -4.1440228, -69.9304367 (8 km from centre, inside the city's reach, not a day trip). |
| Osogbo | #5 Nike Centre for Art and Culture | 7.78267, 4.54181 | No source gives the Osogbo centre's address or coordinates. The stored pin is a city placeholder (Olaiya flyover) and should not be trusted. |
| Puerto Natales | #9 Estación de Ferrocarril de Puerto Natales | -51.72620, -72.50600 | No source locates a railway station in Puerto Natales; the old line served Puerto Bories (5 km north). The stored pin is the town-square placeholder. Worth checking whether this landmark exists as a visitor site at all. |
| Puerto Natales | #10 Cementerio Municipal de Puerto Natales | -51.72620, -72.50600 | Two cemeteries in town and no source names either as the 'Cementerio Municipal'. The old cemetery (San Alberto Hurtado, OSM way 302696743) is the likely one, but only OSM gives its location. The stored pin is the town-square placeholder. |
| Saint-Pierre | #10 Quai de la République Waterfront | 46.78137, -56.16611 | No source shows a 'Quai de la République' in Saint-Pierre, so the name itself may be wrong. If the entry simply means the town-centre harbour front, Place du Général de Gaulle on the waterfront (OSM way 1352967166, 46.7793095, -56.1724821) would be an honest area point, but that is a rename for Jeff to decide. The stored pin is a copy of the Pointe aux Canons lighthouse pin. |
| Timimoun | #3 Hôtel de l'Oasis Rouge | 29.26169, 0.24160 | No OSM or Wikidata object is named Oasis Rouge. The likely candidate is the CAPTERRE earthen-heritage centre on Avenue du 1er Novembre (29.2624601, 0.2305536), which may occupy the old hotel, but that link is not sourced. The stored pin is a mosque in the 'Cité 450 Logements' housing estate, 1 km east, and is wrong. |
| Timimoun | #4 Palmeraie of Timimoun | 29.26169, 0.24160 | The palm grove is west of the town, the stored pin is east in a housing estate, so it is wrong. OSM has no mapped palm-grove polygon, so no sourced point inside it was found; the Hôtel Gourara edge (29.2631463, 0.2219937) is the best candidate. |
| Timimoun | #5 Grande Sebkha Viewpoint | 29.26169, 0.24160 | No named viewpoint exists in the sources. The commonly cited vantage point is the Hôtel Gourara terrace on the western cliff edge; whether to pin that is Jeff's call. The stored pin (east side of town) cannot see the sebkha. |
| Timimoun | #8 Old Mosque of Timimoun | 29.26169, 0.24160 | Only one source (Wikidata) places an 'old mosque', 240 m NW of the centre in the old ksar; OSM has no matching object. Candidate 29.2650246, 0.2284969, not confirmed. The stored pin is a different mosque (Sayed Hamza, Wikidata Q137879665) in the eastern housing estate. |
| Agadez | #4 Kaocen Palace | 16.97417, 7.98653 | The Kaocen Palace is the Hôtel de l'Aïr, but the two map sources disagree by about 500 m (Wikidata next to the Grand Mosque, OSM on the airport road). Candidate is the Wikidata point 16.97361,7.98884; not confirmed by a second source. |
| Agadez | #5 Maison de Heinrich Barth | 16.97417, 7.98653 | No map object exists in OSM or Wikidata. Sources place it only in the Oumourdan Magass quarter, east of the Sidi Yahiya mosque; not precise enough to pin. |
| Agadez | #7 Camel Market | 16.97417, 7.98653 | No source gives a location for the camel (livestock) market on the town's edge. |
| Ibadan | #8 Oyo State Museum of Natural History | 7.37754, 3.94704 | No museum by this name could be found in Ibadan. The blurb (University of Ibadan campus) may mean the UI Cultural Heritage Museum, which is ethnographic, not natural history. Likely needs replacing or removing. |
| Morondava | #5 Sacred Baobab of Mahabo | -20.29851, 44.28449 | Two OSM trees named 'Baobab Sacré' lie on the RN8 north of town, and no source ties either to Mahabo (a town 45 km east). The name does not match whole, so no pin is set; the Andranomena tree is the likely one and would be a day trip. |
| Morondava | #8 Morondava Mangroves and River Delta | -20.29851, 44.28449 | No mapped mangrove area or named put-in point was found. The stored pin is on a town street. Betania village (OSM node 5617699388, -20.3122167,44.2648547) across the channel is the likely pirogue destination, but no source confirmed it. |
| Funafuti | #10 Funafuti Te Ano Beach and Foreshore | -8.52115, 179.19619 | No source names a 'Te Ano Beach'; te ano is a traditional Tuvaluan ball game, so the name may be a mix-up. Could not confirm a location; the lagoon foreshore at Vaiaku is a guess and was not used. |
| Harar | #7 Sherif Harar City Museum | 9.31244, 42.12184 | The museum is in Ras Tafari's House in the middle of the Jugol, near Rimbaud House, but no OSM or Wikidata object gives its point. The stored pin (outside the walls) is wrong; nearest honest area point is the Jugol point given for idx 0. |
| Inhambane | #5 Inhambane Railway Station and jetty (Ponte-cais) | -23.87902, 35.40250 | The entry joins two places about 650 m apart (old station and the passenger jetty). Station candidate found in OSM only, the jetty not found as an object. Stored pin (2.6 km SE) is wrong; needs a split or a choice. |
| Malabo | #3 Malabo Central Market | 3.75496, 8.78213 | Candidate on Avenida de las Naciones Unidas, Los Ángeles, about 720 m from the stored pin, but OSM is the only source and another 'Mercado Público' node sits 300 m north. Not moved. |
| Malabo | #5 Parque de la Amistad (Friendship Park) | 3.75496, 8.78213 | No source confirms a 'Parque de la Amistad' in Malabo. Could be Malabo National Park on the west side, unverified. |
| Djibouti City | #2 Djibouti Central Market | 11.57210, 43.14560 | Sources only say the central market is a few minutes from Place Mahmoud Harbi / Hamoudi Mosque (about 11.5911, 43.1463) with no exact location. Stored pin is the city-centre placeholder in the wrong district; needs a pin. |
| Ghardaïa | #10 Ghardaïa Panoramic Viewpoint | 32.49437, 3.64446 | No source names the panoramic viewpoint the blurb describes; two unnamed OSM viewpoints exist but neither can be tied to it. Not guessed. |
| Laayoune | #4 Colline aux Oiseaux | 27.15004, -13.19908 | The park exists and is central, but no source gives its location. Not guessed. |
| Tarawa | #8 South Tarawa Lagoon Beaches | 1.43333, 173.00000 | Generic entry with no named beach. Stored pin (1.433333, 173.0) looks like a rounded placeholder, likely in the lagoon. Needs a named beach or removal. |
| Tarawa | #9 London Village and Church, North Tarawa | 1.43333, 173.00000 | London is a village on Kiritimati (Christmas Island), over 3,000 km away, not North Tarawa. The entry looks wrong; recommend removal. |

## 3. Not one place (an activity, a view, or scenery)

Question: remove these as landmarks, or name one site for each? They keep their old pin for now.

| Guide | Landmark | Stored pin | Note |
|---|---|---|---|
| Majuro | #2 WWII Japanese Bunkers and Relics | 7.06667, 171.26667 | The entry describes relics 'scattered around the atoll', with no single site, and no source names a visitable bunker site on Majuro. The stored pin (7.066667,171.266667) is a generic atoll coordinate, likely in the lagoon. Recommend review or removal. |
| Saint Martin's Island | #7 Coral Reefs and Snorkelling Shallows | 20.62370, 92.32339 | Fringing reefs all around the island with no single named site; no source names a snorkel put-in point. |
| Saint Martin's Island | #10 Keya Groves along the Shoreline | 20.62370, 92.32339 | Screw-pine belts along the shoreline, no single site. Scenery rather than a landmark. |
| Leticia | #2 Amazon River excursions | -4.20316, -69.93591 | An activity with no single site. The natural anchor is Leticia's river boat terminal on the malecón (OSM way 830503754, 0.5 km from the centre), but no tour source was checked naming it as the departure point, so it is offered as a suggestion only. |
| Ibadan | #10 Ibadan's Seven Hills Viewpoints | 7.37754, 3.94704 | Views over the seven hills are an experience across many vantage points, not one site. Bower's Tower on Oke Aare is the usual lookout, but I could not confirm its coordinates from OSM or Wikidata today. |
| Victoria Falls | #6 Zambezi River White-Water Rafting | -17.93158, 25.83017 | Rafting is an activity in the Batoka Gorge below the falls with operator-specific put-ins; no source gave one anchor point. |
| Victoria Falls | #8 Lunar Rainbow (Moonbow) at Victoria Falls | -17.93158, 25.83017 | The moonbow is a phenomenon seen in the spray on full-moon nights. Viewing is from the Rainforest walk inside the national park; if an anchor is wanted, the OSM Rainforest area is the honest one, but no official page with a point was checked. |
| Bujumbura | #8 Lake Tanganyika Sunset Viewpoint | -3.36138, 29.35988 | A sunset view along the lake shore, not a named site; no source names a specific viewpoint or promenade. FLAG for removal or merge with the beach entry. |
| Bujumbura | #9 Royal Drummers of Burundi Performance | -3.36138, 29.35988 | A performance staged at varying venues, not a place. No source names a fixed Bujumbura venue. |
| Bujumbura | #10 Bujumbura Skyline from the Surrounding Hills | -3.36138, 29.35988 | A view of the city from unnamed hills, not a site; no source names the spot. |

## 4. Duplicate entries (two landmarks, one place)

Question: merge each pair into one landmark? The shared pin is correct for both.

| Guide | Landmark | Note |
|---|---|---|
| Belize City | #3 Belize City Lighthouse (Baron Bliss Memorial) | Wikidata labels the Fort George Lighthouse itself 'Baron Bliss Light'; the lighthouse and Bliss's tomb beside it are one site, so this duplicates idx 5. Keep pins; consider merging the two entries. |
| Malé | #9 Islamic Centre | The Islamic Centre and the Grand Friday Mosque (slot 1) are one building complex, so this is effectively a duplicate entry. Stored pin is on that building; pins kept. |
| Guarujá | #10 Mirante da Campina (Campina Hill Lookout) | Morro da Campina is another name for Morro do Maluf (landmark 3), so this is a duplicate entry. The hang-gliding claim in the blurb is not supported by these sources. |
| Ulaanbaatar | #4 Bogd Khan Palace Museum and #8 Winter Palace of Bogd Khan (Green Palace) | Same palace complex; OSM and Wikidata both put them on one point. |

## 5. Blurbs found wrong while checking pins (not changed)

- Yamoussoukro, Grand Mosque: blurb says "near the palace quarter"; the mosque is 2.5 km south-east of the palace.
- Majuro, Assumption of Mary Catholic Church: it is the Cathedral of the Assumption, not a "modest" church.
- Goma, Virunga Market and Birere District: two places about 2 km apart; the pin is on Virunga Market.
- Goma, Cathedral Ruins (Notre-Dame): the cathedral is Saint-Joseph; no source names a Notre-Dame ruin.
- Tarawa, London Village and Church, North Tarawa: London is a village on Kiritimati, not Tarawa. Likely a wrong entry.
- Guarujá, Mirante da Campina: the hang-gliding claim is not supported by any source checked.
- Wikidata Q3639076 (Bete Amanuel, Lalibela) carries Bete Maryam's coordinates; the guide's own pin is right per OpenStreetMap. Do not let a later pass copy the Wikidata point.
- Two guide centre points look off: Conakry (20 km from Kaloum, the historic centre), Khartoum (well south of the centre), Qingdao (east of the old town). Not changed.

Research files: session scratchpad (pins/result1-5.json), rebuildable from the commits.
