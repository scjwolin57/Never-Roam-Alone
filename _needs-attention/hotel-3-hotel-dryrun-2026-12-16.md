# Hotel price figures: 3-hotel rule dry run (2026-12-16)

Dry run only. Nothing on the site, in citydata or in the sheet changed.

**Question for Jeff:** should a tier get a figure from 3 or 4 hotels (today it needs 5)?

## What changes

| | Count |
|---|---|
| Empty tiers that would get a figure | 165 (Budget 85, Comfort 27, Luxury 53) |
| Guides affected | 161 |
| Figures resting on exactly 3 hotels | 105 |
| Figures resting on 4 hotels | 60 |
| Guides going from 2 tiers to 3 | 70 |
| Guides going from 1 tier to 2 | 56 |
| Guides going from 1 tier to 3 | 4 |
| Guides going from no tier to 1 | 31 (23 of them now show "Typical price", 8 show no price) |
| Order breaks (a tier at or under the one below) | 0 |
| Figures where the dearest hotel costs over 2x the cheapest | 75 of 165 |

With 3 hotels the figure is the middle hotel's price on each night. The "over 2x" figures are the shaky ones:
one hotel more or less would move them a lot (Dali Luxury 6.8x, Kumasi Budget 6.7x, Davao Luxury 4.2x, Baden-Baden Luxury 3.8x).

Same rules otherwise: Agoda only (no Google, no mixing), star screening unchanged, Luxury at or above Comfort,
Budget at or below Comfort, at least 2 nights with 3+ hotels on sale.

## Every figure it would add

Spread = dearest hotel's price / cheapest. Card = the guide's three tiers after the change.

| Guide | Tier | Figure | Hotels | Spread | Card after | The hotels (Agoda, typical price) |
|---|---|---|---|---|---|---|
| Abha, Saudi Arabia | Budget | $70 | 3 | x2.5 | b $70 / m $175 / h – | Abha Gardn Millennium Hotel $65; Alqasr Alrabwa $62; Hotel Fasl Al-Sayf Aman - Al-Munsak $157 |
| Abu Dhabi, UAE | Budget | $60 | 3 | x1.1 | b $60 / m $115 / h $305 | Al Diar Dana Hotel $67; Emirates Plaza Hotel $60; Amazing Grace Homes $59 |
| Acapulco de Juarez, Mexico | Budget | $28 | 4 | x1.5 | b $28 / m $80 / h $115 | Capital O Hotel El Mejicano, Acapulco $31; Hotel San Carlos $28; Capital O Hotel Los Caracoles, Acapulco $42; Ashly Boulevard $35 |
| Alanya, Türkiye | Luxury | $165 | 3 | x1.3 | b $60 / m $70 / h $165 | Sunprime C-Lounge - Adult Only $169; Day One Beach Resort & SPA - Adult Only $170; COOK 'S CLUB ALANYA $126 |
| Andorra la Vella, Andorra | Budget | $60 | 3 | x2.0 | b $60 / m $105 / h $275 | Hotel Sant Jordi $67; Hotel Sant Eloi $47; Glaner Hotel Cafe $94 |
| Angra dos Reis, Brazil | Budget | $50 | 3 | x1.6 | b $50 / m $85 / h – | Pousada do Cardoso $67; VELINN Pousada Angra Sunset $50; Sea Blue Suites $43 |
| Annecy, France | Luxury | $275 | 3 | x1.8 | b $65 / m $130 / h $275 | Le Palace de Menthon $323; Black Bass Hotel $212; Hotel La Maison Bleue par Yoann CONTE $381 |
| Asunción, Paraguay | Luxury | $185 | 3 | x2.4 | b – / m $95 / h $185 | Five Hotel & Residences $103; Factoria Hotel $186; La Mision Hotel Boutique $248 |
| Baden-Baden, Germany | Luxury | $215 | 3 | x3.8 | b $100 / m $150 / h $215 | Maison Messmer - ein Mitglied der Hommage Luxury Hotels Collection $216; Roomers Baden-Baden, Autograph Collection $204; Brenners Park Hotel & Spa, Oetker Hotels $768 |
| Banda Aceh, Indonesia | Luxury | $65 | 3 | x1.4 | b $7 / m $13 / h $65 | The Pade Hotel $52; Hermes Palace Hotel Banda Aceh  $71; Sribudaya Resort Aceh $70 |
| Bandar Seri Begawan, Brunei | Budget | $45 | 3 | x1.4 | b $45 / m $60 / h – | Times Hotel $49; Jubilee Hotel $35; Hotel Gina Suite $45 |
| Banjul, Gambia | Budget | $45 | 3 | x1.9 | b $45 / m $120 / h – | Kololi Beach Resort $69; Leybato Beach Hotel $37; Roc Heights $47 |
| Bariloche, Argentina | Luxury | $305 | 4 | x2.5 | b $110 / m $125 / h $305 | Alma Del Lago Suites & Spa $199; Llao Llao Resort, Golf-Spa $294; Charming Residences & Suites with Private Spa $492; Radisson Blu Bariloche $316 |
| Battambang, Cambodia | Budget | $21 | 4 | x3.0 | b $21 / m $40 / h – | Ramchang Guesthouse $11; Blue Diamond Guesthouse $33; Por Chey $18; AGA Stay Battambang $24 |
| Beirut, Lebanon | Budget | $65 | 3 | x1.3 | b $65 / m $80 / h $265 | Duroy Hotel $69; The Grand Meshmosh Hotel $56; Elite Hotel By Beverly $75 |
| Belfast, United Kingdom | Budget | $85 | 3 | x1.5 | b $85 / m $120 / h $235 | easyHotel Belfast $85; OYO Queens Quarter $70; House Belfast Hotel $107 |
| Belfast, United Kingdom | Luxury | $235 | 4 | x3.4 | b $85 / m $120 / h $235 | Grand Central Hotel Belfast $212; Hilton Belfast $141; The Fitzwilliam Hotel Belfast $263; The Merchant Hotel $482 |
| Belize City, Belize | Budget | $100 | 3 | x1.7 | b $100 / m $150 / h – | The Red Hut Inn $80; Seaside Chateau Resort $139; Easy Inn Hotel $99 |
| Bergen, Norway | Luxury | $335 | 3 | x1.9 | b – / m $170 / h $335 | Opus XVI $535; Skostredet Hotel & Spa $439; Charmante Skostredet Hotel $280 |
| Bern, Switzerland | Budget | $155 | 4 | x1.4 | b $155 / m $225 / h – | ibis budget Bern Expo $135; Ibis Bern Expo Hotel $172; Akomo Bern $190; Hotel Marthahaus $153 |
| Bilbao, Spain | Luxury | $185 | 4 | x1.6 | b $100 / m $130 / h $185 | Hotel Carlton $208; Radisson Collection Bilbao $172; Meliá Bilbao $268; Gran Hotel Domine Bilbao $193 |
| Bishkek, Kyrgyzstan | Budget | $50 | 4 | x1.6 | b $50 / m $85 / h $145 | Hotel Flagman $42; Salut Hotel $68; Cozy Hotel 华谊酒店 $58; Sky Hotel $46 |
| Blantyre, Malawi | Comfort | $215 | 3 | x3.0 | b $120 / m $215 / h – | Casa Mia Lodge & Restaurant $118; Protea Hotel Blantyre Ryalls $354; Sunbird Mount Soche $209 |
| Bologna, Italy | Budget | $135 | 4 | x2.0 | b $135 / m $170 / h – | Hotel Panorama Bologna $71; Camplus Living Bononia Lodge $136; Ostello Bello Bologna $120; Hotel Pedrini $144 |
| Brasília, Brazil | Budget | $90 | 3 | x1.4 | b $90 / m $125 / h $165 | Lets Idea Hotel Flat Particular $101; Riviera Hotel by Bsb Inn $71; Multiparque Hplus $95 |
| Bratislava, Slovakia | Budget | $110 | 3 | x1.1 | b $110 / m $140 / h – | Hotel Taxis Bratislava $109; Pension Petit $99; Centrum Salvator $112 |
| Brazzaville, Republic of the Congo | Budget | $135 | 4 | x1.4 | b $135 / m $170 / h $225 | Hotel Golf Coast $130; Protea Hotel by Marriott Kinshasa $162; Hotel EDEN $115; Four Points by Sheraton Kinshasa $140 |
| Bujumbura, Burundi | Comfort | $75 | 4 | x3.4 | b – / m $75 / h – | Dolce Vita Resort Hotel $87; Kiriri Garden Hotel $205; KING'S CONFERENCE CENTRE $61; Hotel Kangaroo Bujumbura $61 |
| Cadiz, Spain | Budget | $65 | 3 | x3.0 | b $65 / m $135 / h – | Apodaca Rooms $66; Pension La Cantarera $40; Hotel Boutique Convento Cadiz $122 |
| Cape Coast, Ghana | Budget | $50 | 3 | x3.0 | b $50 / m – / h – | Oasis beach resort $139; Ragant Hotel $52; RAGANT Hotel $47 |
| Carcassonne, France | Luxury | $260 | 3 | x2.2 | b $60 / m $90 / h $260 | Hotel de la Cité Carcassonne - MGallery Collection $332; Hotel du Roi & Spa by SOWELL COLLECTION $149; Hotel Le Parc - La Table de Franck Putelat $261 |
| Castries, Saint Lucia | Budget | $135 | 3 | x2.0 | b $135 / m $335 / h – | Tropical Paradise View $139; Hilltop View Guesthouse $74; Hammock Suites MUP - by ZenBreak $151 |
| Catania, Italy | Budget | $65 | 3 | x1.9 | b $65 / m $115 / h – | Plebis - Camere & Suites in Sicilia nel centro storico di Catania $105; Corte dei medici - Palace $63; Casa Verdi - House of Travelers $56 |
| Charlotte Amalie, U.S. Virgin Islands | Budget | $180 | 4 | x3.0 | b $180 / m $320 / h – | Sunset Gardens Guesthouse $119; Galleon House Hotel $99; The Green Iguana Hotel $294; Boundless Bliss Hotel $232 |
| Chengde, China | Comfort | $40 | 3 | x1.7 | b – / m $40 / h – | Holiday Inn Express Chengde Downtown By IHG $59; Atour Hotel Chengde Summer Resort $45; Hilton Garden Inn Chengde Mountain Resort $34 |
| Chios, Greece | Comfort | $120 | 3 | x1.2 | b – / m $120 / h – | Chios Chandris $128; Grecian Castle Chios $134; Promenade Chios Port Residences $114 |
| Chișinău, Moldova | Budget | $50 | 3 | x1.6 | b $50 / m $120 / h $185 | Hotel Tulip Residence  Spa $49; Wine Hotel Chisinau $79; TipTop Hotel CITY CENTER $51 |
| Cluj-Napoca, Romania | Luxury | $135 | 3 | x1.2 | b – / m $80 / h $135 | Grand Hotel Italia $134; Hotel Vibre $154; Elania Resort & Spa $131 |
| Coimbra, Portugal | Budget | $75 | 4 | x1.6 | b $75 / m $125 / h – | ibis Coimbra Centro Hotel $70; ibis Coimbra Centro $73; Hotel Vitoria $109; Hotel Botanico de Coimbra $76 |
| Constantine, Algeria | Comfort | $85 | 3 | x1.2 | b – / m $85 / h – | ibis Constantine $83; Novotel Constantine $94; Hotel El Bey Constantine $76 |
| Cotonou, Benin | Budget | $40 | 3 | x1.5 | b $40 / m $95 / h – | Hotels Residences Easy $31; Nora Hotel $37; Le Hublot $48 |
| Dali, China | Luxury | $110 | 4 | x6.8 | b – / m $60 / h $110 | WENSHUO HOTEL $64; Dali Yuanlu Hidden Luxury Hotel  $81; Hong Long Jing Hotel $138; The Dali EDITION $437 |
| Dar es Salaam, Tanzania | Luxury | $190 | 3 | x1.1 | b $50 / m $75 / h $190 | Johari Rotana $178; Hyatt Regency Dar es Salaam, The Kilimanjaro $192; dar es salaam serena hotel $199 |
| Datong, China | Comfort | $40 | 3 | x2.0 | b – / m $40 / h – | Pi Pa Hotel $44; Lavande Hotels·Datong Dongxin Square $26; Holiday Inn Express Datong Pingcheng By IHG $53 |
| Davao, Philippines | Luxury | $80 | 4 | x4.2 | b $19 / m $40 / h $80 | Dusit Thani Residence Davao $123; Discovery Samal $159; Verdon Parc  $44; ZODA PRIME DAVAO $38 |
| Denizli, Türkiye | Luxury | $150 | 3 | x1.1 | b $50 / m $80 / h $150 | Apollon Garden Otel $162; Pamukkale Kaya Termal Otel $145; SPA HOTEL COLOSSAE THERMAL $161 |
| Denver, United States | Luxury | $390 | 3 | x2.1 | b $85 / m $230 / h $390 | Four Seasons Hotel Denver $731; The Crawford Hotel $439; The Ramble Hotel $354 |
| Dili, Timor-Leste | Comfort | $90 | 4 | x2.7 | b – / m $90 / h – | Excelsior Resort $90; Palm Malinamoc Hotel $91; Palm Beach Hotel Dili $148; California hotel  $55 |
| Djibouti City, Djibouti | Comfort | $250 | 3 | x2.4 | b – / m $250 / h – | Atlantic Hotel  $129; Acacias Hotel Djibouti $308; Sheraton Djibouti $248 |
| Doha, Qatar | Budget | $65 | 3 | x1.8 | b $65 / m $90 / h $170 | VIP Hotel $65; Sovereign Hotel - Marriage Certificate Required $39; Best Western Plus Doha $69 |
| Dresden, Germany | Luxury | $145 | 4 | x1.9 | b $80 / m $120 / h $145 | Hotel Taschenbergpalais Kempinski $243; Relais & Chateaux Bulow Palais $138; Hotel Suitess $130; Gewandhaus Dresden, Autograph Collection $152 |
| Durham, United Kingdom | Budget | $95 | 4 | x1.5 | b $95 / m $125 / h – | Super 8 by Wyndham Durham $88; Bannatyne Hotel Durham $86; the seven stars  $91; The Avenue $125 |
| Düsseldorf, Germany | Luxury | $325 | 3 | x2.1 | b $110 / m $175 / h $325 | Hotel Ko59 Dusseldorf - Member of Hommage Luxury Hotels Collection $381; Steigenberger Icon Parkhotel Düsseldorf $253; Capella Breidenbacher Hof Dusseldorf $538 |
| Eilat, Israel | Budget | $50 | 4 | x2.6 | b $50 / m $95 / h $290 | Golden Rose Hotel Aqaba $33; Melio Hotel Eilat $86; Dweik Hotel 2 $71; Ahla Tala Hotel $39 |
| Encarnación, Paraguay | Comfort | $70 | 3 | x1.9 | b – / m $70 / h – | Luxsur $106; Hotel Posadas $69; Hotel Continental $57 |
| Ensenada, Mexico | Budget | $80 | 3 | x2.2 | b $80 / m $100 / h – | Best Western El Cid $89; Hotel del valle $41; Casa Petri Hotel $78 |
| Fenghuang, China | Comfort | $55 | 4 | x2.1 | b – / m $55 / h – | YiQuan RIVERVIEW B&B $60; Wyndham Grand Plaza Royale Hot Springs Fenghuang $95; Atour Hotel Fenghuang Ancient City Hongqiao $50; Vienna Hotel Hunan Jishou Fenghuang Ancient City $45 |
| Fortaleza, Brazil | Luxury | $125 | 3 | x2.0 | b $35 / m $80 / h $125 | Hotel Gran Marquise $220; Hotel Luzeiros Fortaleza $124; Vila Gale Fortaleza $108 |
| Garmisch-Partenkirchen, Germany | Budget | $170 | 3 | x2.0 | b $170 / m $240 / h – | Riessersee Hotel $229; Hotel Quellenhof $114; Hotel Konigshof $168 |
| Gaziantep, Türkiye | Budget | $60 | 4 | x2.1 | b $60 / m $70 / h $125 | Yunus Hotel $34; Zeynep Hanim Mansion $70; Utkubey Hotel $68; ARIFBEY KONAGI otel $60 |
| Gisenyi, Rwanda | Budget | $45 | 4 | x2.5 | b $45 / m – / h – | INZU Lodge $55; Paradise Malahide $72; Beach Garden BnB $29; Rusal Haven $36 |
| Glasgow, United Kingdom | Luxury | $270 | 3 | x2.0 | b $105 / m $165 / h $270 | Hotel du Vin Glasgow $266; Kimpton Blythswood Square Hotel $390; House of Gods Glasgow $194 |
| Goma, DR Congo | Budget | $45 | 4 | x2.5 | b $45 / m – / h – | INZU Lodge $55; Paradise Malahide $72; Beach Garden BnB $29; Rusal Haven $36 |
| Gondar, Ethiopia | Comfort | $45 | 3 | x2.7 | b – / m $45 / h – | Haile Resort Gondar $46; Gondar Hills Resort $70; Nile View Hotels - Quara $26 |
| Gothenburg, Sweden | Budget | $100 | 4 | x1.3 | b $100 / m $135 / h – | Best Western Tidbloms Hotel $95; Hotel Lemonade $89; 5:ans Bed & Breakfast $102; Aston Villa Hotell $118 |
| Helsinki, Finland | Budget | $105 | 4 | x1.2 | b $105 / m $130 / h $200 | VALO Hotel & Work Helsinki $101; Senate Hotel $100; Hotel Finn $108; Noli Sornainen $117 |
| Heraklion, Greece | Budget | $65 | 3 | x1.7 | b $65 / m $95 / h $165 | Athinaikon Hotel $63; Planis Str Urban Suites by Semavι $55; The Pal Living in a Concept $91 |
| Hobart, Australia | Budget | $90 | 3 | x1.4 | b $90 / m $130 / h $215 | Argyle Accommodation $97; Shipwrights Arms Hotel $70; Central Hotel  Hobart $94 |
| Honiara, Solomon Islands | Comfort | $140 | 3 | x1.2 | b – / m $140 / h – | Pacific Casino Hotel $160; Honiara Hotel $136; King Solomon Hotel $145 |
| Jaffna, Sri Lanka | Budget | $30 | 4 | x2.1 | b $30 / m $125 / h – | Hotel Green Grass $22; Valampuri Hotel $44; Subhas Tourist Hotel $46; Senthil Complex $27 |
| Jerez de la Frontera, Spain | Budget | $50 | 4 | x1.8 | b $50 / m $80 / h – | Hotel San Andres $49; Hotel Medina Centro $41; ibis Jerez de La Frontera $59; Vivian's Guest House $72 |
| João Pessoa, Brazil | Luxury | $195 | 4 | x1.6 | b $65 / m $95 / h $195 | Oceana Atlantico Hotel & SPA $262; LS Hotel $168; BA'RA Hotel $193; HCM - Hotel Corais de Manaira $196 |
| Juba, South Sudan | Comfort | $110 | 3 | x1.3 | b – / m $110 / h – | GRAND HOTEL JUBA $140; Palm Africa Hotel Juba $107; Glory Regency Hotel $108 |
| Kalamata, Greece | Budget | $60 | 3 | x1.6 | b $60 / m $110 / h $155 | Hotel Alexandrion $56; Hotel Flisvos $88; Hotel Plaza $62 |
| Kalamata, Greece | Luxury | $155 | 3 | x1.7 | b $60 / m $110 / h $155 | Garden City Resort $123; Grand Hotel Kalamata $204; VASILIKON Hotel 1888 the past is present HISTORICAL PRESERVATION MONUMENT $155 |
| Kanchanaburi, Thailand | Luxury | $95 | 3 | x3.3 | b $18 / m $40 / h $95 | Dheva Mantra Resort $97; The Modeva Hotel $38; Posh Villa Kanchanaburi $127 |
| Karlovy Vary, Czechia | Budget | $85 | 3 | x2.7 | b $85 / m $110 / h $185 | Sport Hotel Gejzírpark $34; EA Hotel Elefant $91; Castle Hill Residence $87 |
| Kashgar, China | Comfort | $35 | 3 | x2.3 | b – / m $35 / h – | Atour Hotel Kashgar Ancient City Pedestrian Street $53; Lavande Hotel Kashgar Ancient City Wanda Plaza $34; Fuji Elegant Hotel Kashgar Tang City International Pantuo Town $23 |
| Kayseri, Türkiye | Luxury | $120 | 3 | x1.7 | b $80 / m $85 / h $120 | Radisson Blu Hotel Kayseri $153; Wyndham Grand Kayseri $91; Four Mansions Hotel $154 |
| Kaş, Türkiye | Budget | $95 | 4 | x3.0 | b $95 / m $200 / h – | Payam Hotel Adults & Children 7+ $82; Luff Boutique Hotel $183; Saylam Suites $96; Corte Hotel Kas $60 |
| Kingston, Jamaica | Budget | $85 | 4 | x2.0 | b $85 / m $225 / h – | Shirley Retreat $102; Jasmine Inn $67; Kingsworth Bed and Breakfast $62; Royale Jazz Hotel $126 |
| Kumasi, Ghana | Budget | $110 | 4 | x6.7 | b $110 / m – / h – | Frederick's Lodge $124; Oak Plaza Suites $253; Momo's Hotel $92; To Be Hotel $38 |
| Kunming, China | Budget | $50 | 3 | x2.7 | b $50 / m $70 / h $90 | 7 Days Premium Kunming Guandu Dongjiao Road Metro Station $22; Holiday Inn Express Kunming Railway Station By IHG $52; Fairyland Hotel Kunming Chuan Jin Branch $59 |
| Kunming, China | Luxury | $90 | 4 | x2.4 | b $50 / m $70 / h $90 | Sofitel Kunming $86; Grand Hyatt Kunming $178; JEN Kunming by Shangri-La $73; Wanda Vista Kunming $118 |
| Kurashiki, Japan | Budget | $55 | 4 | x1.4 | b $55 / m $70 / h – | The OneFive Garden Kurashiki $69; Hotel 1-2-3 Kurashiki $58; Guest House Life Field $49; Okayama Guesthouse Igusa $67 |
| La Paz, Bolivia | Budget | $30 | 3 | x1.4 | b $30 / m $50 / h $160 | Skyline $26; York House $36; Casa Bolivia Mundo B&B $32 |
| Laayoune, Western Sahara | Comfort | $55 | 3 | x2.2 | b – / m $55 / h – | Sahariano hotel City Center $60; Hotel Al Massira $122; Sahara Line Hotel $56 |
| Lausanne, Switzerland | Luxury | $405 | 3 | x1.8 | b $155 / m $225 / h $405 | Royal Savoy Hotel and Spa $411; Lausanne Palace $372; Beau-Rivage Palace $661 |
| Leshan, China | Comfort | $50 | 4 | x1.3 | b – / m $50 / h – | Holiday Inn Express Leshan City Square By IHG $46; Ramada by Wyndham Leshan $54; Hilton Garden Inn Leshan Shizhong $41; Lavande Hotel Leshan Giant Buddha $49 |
| León, Nicaragua | Budget | $60 | 3 | x1.6 | b $60 / m $65 / h – | Hostal Clary $62; Hotel Vizcaino Leon $58; Hostal Casa San Mateo $40 |
| Liberia, Costa Rica | Budget | $65 | 3 | x1.7 | b $65 / m $105 / h – | Hotel Santa Ana Liberia Airport $66; Hotel Del Aserradero $72; Casa Todah B&B $42 |
| Lijiang, China | Budget | $17 | 3 | x1.2 | b $17 / m $35 / h $165 | Qinminshe Inn $18; 7 Days Inn Lijiang Ancient Town The Grand Water Wheel $17; 不务斋客栈 $15 |
| Livingstone, Zambia | Luxury | $640 | 4 | x2.2 | b $105 / m $205 / h $640 | Nkosi Guest Lodge $317; The Victoria Falls Hotel $604; The Royal Livingstone Victoria Falls Zambia Hotel by Anantara $690; Victoria Falls Safari Club $658 |
| Luxembourg, Luxembourg | Budget | $125 | 3 | x1.7 | b $125 / m $205 / h $390 | Ibis Budget Luxembourg Aeroport $103; Il Piccolo Mondo $125; Hotel The Rose by Goeres $180 |
| Lübeck, Germany | Budget | $85 | 4 | x1.2 | b $85 / m $100 / h $180 | Ibis Luebeck City $74; Hotel Hanseatic Lubeck $86; Luebeck City Sued $86; Pension Stadtrandzimmer $92 |
| Lübeck, Germany | Luxury | $180 | 3 | x2.5 | b $85 / m $100 / h $180 | Radisson Blu Senator Hotel, Lubeck $182; Hotel Gran BelVeder $401; ATLANTIC Grand Hotel Travemunde $163 |
| Maastricht, Netherlands | Budget | $95 | 4 | x1.5 | b $95 / m $120 / h – | easyHotel Maastricht City Centre $75; Hotel de la Bourse $91; Hotel Matuchi $87; Galerie Hotel Dis $114 |
| Madurai, India | Luxury | $125 | 3 | x1.3 | b $24 / m $28 / h $125 | Courtyard by Marriott Madurai $158; Gateway Madurai (A Taj InnerCircle Hotel) $125; Gateway Madurai $124 |
| Magelang, Indonesia | Luxury | $110 | 4 | x2.9 | b $14 / m $40 / h $110 | Puri Asri Hotel & Resort Magelang $82; Villa Borobudur Resort $122; Moritz Hill Borobudur Resorts & Spa $104; Plataran Heritage Borobudur Hotel $236 |
| Mamoudzou, Mayotte | Comfort | $195 | 3 | x1.1 | b – / m $195 / h – | Ibis Styles Mayotte Aeroport $208; Hotel Maharajah $202; Meluna $188 |
| Managua, Nicaragua | Budget | $50 | 3 | x2.1 | b $50 / m $70 / h – | Hostal Nicaragua Guest House $27; Hotel Fontana $57; Villa Fontana Nesthost Stays $55 |
| Manaus, Brazil | Luxury | $330 | 3 | x8.0 | b $30 / m $50 / h $330 | Juma Opera Boutique Hotel & Spa $331; Hotel Villa Amazonia $400; Pousada Ponta Negra $50 |
| Maputo, Mozambique | Luxury | $185 | 3 | x1.5 | b $65 / m $120 / h $185 | Polana Serena Hotel $212; Radisson Blu Hotel & Residence, Maputo $185; Hotel Avenida $142 |
| Marigot, Saint-Martin | Luxury | $830 | 3 | x2.8 | b $130 / m $310 / h $830 | Sonesta Ocean Point Resort All Inclusive Adult Only $643; JW Marriott St. Maarten Beach Resort & Spa $774; La Samanna, A Belmond Hotel, St Martin $1820 |
| Marseille, France | Luxury | $290 | 3 | x1.0 | b $90 / m $130 / h $290 | InterContinental Marseille - Hotel Dieu By IHG $314; C2 Hotel $310; Sofitel Marseille Vieux Port Hotel $313 |
| Matera, Italy | Budget | $160 | 3 | x1.4 | b $160 / m $210 / h – | Il Casale di Maria $194; Il Carrubo residenza Walk&Stay $140; Dimora del Campo $136 |
| Matsumoto, Japan | Budget | $55 | 3 | x1.4 | b $55 / m $85 / h – | Ryokan Matsukaze $58; Hotel Trend Matsumoto $49; Guest House Matsumoto Hanare $69 |
| Matsuyama, Japan | Budget | $60 | 3 | x1.9 | b $60 / m $65 / h – | Comfort Hotel Matsuyama $59; Fujiya $32; Tabist Business Hotel Suehiro Matsuyama $60 |
| Maun, Botswana | Budget | $45 | 3 | x3.6 | b $45 / m – / h – | Cresta Riley's Hotel $148; Maun Executive Inn $41; Lilly Petals Guest House $44 |
| Mazatlán, Mexico | Budget | $50 | 3 | x2.1 | b $50 / m $80 / h $135 | Hotel Margaritas $48; Best Western Hotel Posada Freeman Zona Dorada $75; Blue Pacific Suites $36 |
| Medan, Indonesia | Luxury | $55 | 3 | x2.3 | b $8 / m $20 / h $55 | JW Marriott Hotel Medan $103; Grand Mercure Medan Angkasa $44; Cambridge Hotel Medan $56 |
| Mek'ele, Ethiopia | Comfort | $29 | 4 | x3.2 | b – / m $29 / h – | Mekelle Hotel $12; Libanos Hotel $39; Planet Hotel $36; Amdina Hotel $22 |
| Mont-Saint-Michel, France | Budget | $105 | 3 | x1.8 | b $105 / m $165 / h – | Hotel Vert $129; Hotel Auberge De La Baie $103; ibis budget Pontorson Baie du Mont-Saint-Michel $70 |
| Monterrey, Mexico | Luxury | $260 | 3 | x2.7 | b $65 / m $100 / h $260 | Grand Fiesta Americana Monterrey Valle $250; Live Aqua Urban Resort Monterrey $273; VN Hotel $100 |
| Morondava, Madagascar | Comfort | $100 | 3 | x1.3 | b – / m $100 / h – | LAGUNA BEACH $100; CAP KIMONY $76; KIMONY RESORT $100 |
| Nagano, Japan | Budget | $55 | 4 | x2.1 | b $55 / m $90 / h – | Hotel Livemax Premium Nagano Ekimae $32; Nagano Plaza Hotel $60; STAY INN 2410 Nagano-Gondo $49; YADOYA GONDO aioi $67 |
| Nagasaki, Japan | Budget | $60 | 4 | x1.4 | b $60 / m $75 / h – | Nagasaki House Burabura $61; ホテルアークインてんねん $65; GRAND BASE MIRAI $66; Restay Nagasaki Club (Adult Only) $47 |
| Nicosia, Cyprus | Luxury | $225 | 3 | x1.2 | b $105 / m $140 / h $225 | Concorde Tower Hotel  $238; Merit Lefkosa Hotel & Casino $239; Madama Residence $207 |
| Nouakchott, Mauritania | Comfort | $90 | 4 | x2.1 | b – / m $90 / h – | Grand Plaza Nouakchott $47; The Best Semiramis Hotel $89; hotel alkhaima citycenter $91; Hotel Aloe Emira NKC $100 |
| Novi Sad, Serbia | Budget | $55 | 3 | x2.6 | b $55 / m $100 / h – | Gorski vrt $25; Kron $64; Garni Hotel Vigor - EV station $56 |
| Nîmes, France | Luxury | $235 | 3 | x2.2 | b $65 / m $100 / h $235 | Jardins Secrets $376; Le Grand Hotel Dieu by SOWELL COLLECTION $168; Margaret Hôtel Chouleur $233 |
| Oslo, Norway | Budget | $135 | 4 | x1.7 | b $135 / m $195 / h $435 | Cochs Pensjonat $134; Hobo Oslo $168; Olympiatoppen Sportshotel - Scandic Partner $146; Kollen Slottet $97 |
| Perth, Australia | Budget | $100 | 4 | x1.2 | b $100 / m $170 / h $255 | Ocean Beach Hotel $105; Australia Hotel Fremantle $101; The Local Hotel $95; Civic Hotel $115 |
| Philadelphia, United States | Luxury | $555 | 3 | x1.8 | b $125 / m $180 / h $555 | The Rittenhouse $869; The Ritz-Carlton, Philadelphia $485; Fitler Club $489 |
| Philipsburg, Sint Maarten | Luxury | $830 | 3 | x2.8 | b $130 / m $370 / h $830 | Sonesta Ocean Point Resort All Inclusive Adult Only $643; JW Marriott St. Maarten Beach Resort & Spa $774; La Samanna, A Belmond Hotel, St Martin $1820 |
| Poprad, Slovakia | Budget | $95 | 3 | x1.2 | b $95 / m $105 / h – | Vila Martina $82; Welkam $99; Aqualand Penzion $90 |
| Port-au-Prince, Haiti | Comfort | $145 | 3 | x1.6 | b – / m $145 / h – | El Rancho Haiti $143; Hotel Villa Therese $159; La Pepiniere Hotel $100 |
| Portland, United States | Luxury | $240 | 3 | x2.3 | b $85 / m $125 / h $240 | The Nines, a Luxury Collection Hotel, Portland $233; Sentinel $238; The Ritz-Carlton, Portland $525 |
| Puerto Princesa, Philippines | Luxury | $65 | 4 | x3.4 | b $19 / m $35 / h $65 | Carpe Diem Villas & Resort $54; ALVEA HOTEL $73; Amorita Resort Palawan $172; Sirem Beach Resort $51 |
| Qingdao, China | Budget | $40 | 3 | x2.9 | b $40 / m $70 / h $230 | 青岛五四广场万象城店 $50; Shiershan · Yuntang Hotel $50; 7 Days Inn Qingdao International Exhibition Center Zhuzhou Road $17 |
| Quanzhou, China | Luxury | $100 | 4 | x1.4 | b – / m $50 / h $100 | Yuehua Hotel Quanzhou $85; InterContinental Quanzhou By IHG $113; Hilton Quanzhou Riverside $88; Wanda Vista Quanzhou $115 |
| Quetzaltenango, Guatemala | Budget | $55 | 4 | x3.6 | b $55 / m – / h – | Casa Elizabeth $28; Lar Antiqua Hotel $72; Hostal Choja $36; Casa Morasan Hotel-Boutique $100 |
| Rabat, Morocco | Budget | $45 | 4 | x2.4 | b $45 / m $100 / h $255 | Riad Meftaha $51; Darna Boutique Hotel- Newly Renovated $78; Dar el karam $32; Dar SAAD $32 |
| Salalah, Oman | Budget | $26 | 4 | x1.8 | b $26 / m $55 / h – | Darbat Hotel $36; Grand flora hotel $20; Al Nile Hotel $21; Al Jabal Hotel $32 |
| San Pedro Sula, Honduras | Budget | $40 | 3 | x2.1 | b $40 / m $110 / h – | Guesthouse Dos Molinos B&B $30; The Avocado Inn $39; Hotel Merendon Express $62 |
| Santiago de Compostela, Spain | Luxury | $185 | 4 | x1.6 | b – / m $120 / h $185 | Parador de Santiago de Compostela $158; NH Collection Santiago de Compostela $152; Eurostars Araguaney $149; Hotel Palacio del Carmen, Autograph Collection $242 |
| Santiago de Querétaro, Mexico | Budget | $21 | 4 | x2.6 | b $21 / m $65 / h $120 | Hotel RJ Queretaro $20; Hotel Cuauhtemoc $19; Hotel Colibri Queretaro $21; Casa Marina $50 |
| Sarajevo, Bosnia and Herzegovina | Luxury | $235 | 3 | x1.1 | b $70 / m $120 / h $235 | Swissotel Sarajevo $235; Apeiro City Avant-garde Hotel $216; Swissôtel Sarajevo $223 |
| Savonlinna, Finland | Comfort | $110 | 3 | x1.5 | b – / m $110 / h – | Hotel Hospitz $108; Original Sokos Hotel Seurahuone Savonlinna $164; Hotelli Savonlinna $109 |
| Seattle, United States | Luxury | $395 | 3 | x1.7 | b $160 / m $250 / h $395 | Lotte Hotel Seattle $397; Fairmont Olympic Hotel - Seattle $346; Four Seasons Hotel Seattle $578 |
| Serekunda, The Gambia | Budget | $45 | 3 | x1.9 | b $45 / m $120 / h – | Kololi Beach Resort $69; Leybato Beach Hotel $37; Roc Heights $47 |
| Sokcho, South Korea | Luxury | $95 | 3 | x2.0 | b $40 / m $50 / h $95 | Delpino $95; Cassia Sokcho $178; St. THE SUITE YANG YANG $88 |
| Sousse, Tunisia | Luxury | $150 | 3 | x1.5 | b $40 / m $80 / h $150 | Iberostar Selection Diar El Andalus $151; Sentido Bellevue Park $103; Steigenberger Kantaoui Bay $159 |
| Srimangal, Bangladesh | Comfort | $16 | 3 | x10.0 | b – / m $16 / h – | Paragon Hotel & Resort $90; HOTEL MOHSIN PLAZA $9; Tea Heaven Resort $16 |
| Strasbourg, France | Luxury | $245 | 4 | x1.3 | b $80 / m $145 / h $245 | Maison Rouge Strasbourg Hotel & Spa, Autograph Collection $215; Sofitel Strasbourg Grande Ile $197; Pavillon REGENT PETITE FRANCE By Stay Collection $263; Regent Petite France Hotel & Spa $263 |
| Tai'an, China | Comfort | $50 | 3 | x2.6 | b – / m $50 / h – | Atour Hotel Taian Taishan Scenic Area Pangu Tiandi $55; Atour Hotel Tai'an Taishan International Convention and Exhibition Center $50; Magnotel Tai'an Luohe Park Luohe Street $21 |
| Tampere, Finland | Budget | $90 | 4 | x2.0 | b $90 / m $165 / h – | Omena Hotel Tampere $94; Scandic Tampere Koskipuisto $135; Uumen Hotels - Tampere, Finlayson $66; UNITY Tampere - A Studio Hotel $99 |
| Tangier, Morocco | Budget | $55 | 3 | x2.0 | b $55 / m $65 / h $195 | Hôtel Mauritania Center Tangier $31; Dar Omar Khayam $53; Hotel Atlas $63 |
| Taormina, Italy | Budget | $135 | 3 | x1.3 | b $135 / m $335 / h – | B&B Joan's Heritage $154; Innpiero $118; Casa Pertosa $151 |
| Tarragona, Spain | Budget | $65 | 4 | x1.4 | b $65 / m $110 / h – | Hotel Pigal $88; Hotel Catalunya Express $73; Hotel Cosmos Tarragona $63; Hostal 977 $75 |
| Trabzon, Turkey | Budget | $60 | 3 | x1.5 | b $60 / m $80 / h – | Feza Hotel $47; TS Park Hotel $62; Celik Crown Hotel $69 |
| Trier, Germany | Budget | $85 | 4 | x1.2 | b $85 / m $105 / h – | B&B Hotel Trier $86; Z&B Hotel $103; MEA HOTEL TRIER $87; Ricks City Hotel $84 |
| Turku, Finland | Budget | $75 | 3 | x1.5 | b $75 / m $145 / h – | Omena Hotel Turku Kauppiaskatu $86; Scandic Turku $76; Hotel Harriet $58 |
| Turpan, China | Comfort | $35 | 4 | x2.9 | b – / m $35 / h – | Jinjiang Metropolo Hotel - Turpan Administration Center $32; Holiday Inn Express Turpan By IHG $60; Atour Hotel Turpan Wenhua West Road $43; Country Inn & Suites by Radisson Turpan Putaogou Scenic Spot $21 |
| Ulaanbaatar, Mongolia | Budget | $65 | 3 | x2.4 | b $65 / m $135 / h $195 | Ayanchin Hotel $37; City Tower Hotel $88; Khiimori Hotel $67 |
| Ushuaia, Argentina | Luxury | $355 | 3 | x2.2 | b $85 / m $185 / h $355 | Arakur Ushuaia Resort & Spa $370; Los Cauquenes Resort $549; Las Hayas Ushuaia Resort $245 |
| Victoria Falls, Zimbabwe | Luxury | $640 | 4 | x2.2 | b $110 / m $165 / h $640 | Nkosi Guest Lodge $317; The Victoria Falls Hotel $604; The Royal Livingstone Victoria Falls Zambia Hotel by Anantara $690; Victoria Falls Safari Club $658 |
| Weimar, Germany | Budget | $70 | 4 | x1.4 | b $70 / m $100 / h – | a&o Weimar $61; B&B Hotel Weimar $68; Landhotel Possendorf $73; Watzdorfer Geleitschenke und Herberge $88 |
| Willemstad, Curaçao | Budget | $140 | 4 | x1.2 | b $140 / m $195 / h $400 | Wynwood Boutique Hotel Curacao $138; Brion City Hotel, BW Signature Collection $126; BOHO Bohemian Boutique Hotel $146; Curacao Suites Hotel $124 |
| Zacatecas, Mexico | Luxury | $115 | 3 | x1.8 | b – / m $60 / h $115 | Hotel & Spa Hacienda Baruk $63; Santa Rita Hotel del Arte $114; Hotel Casa Faroles Centro Historico $116 |
| Zagreb, Croatia | Budget | $85 | 4 | x1.6 | b $85 / m $140 / h $160 | Rooms at Zajceva 34 $90; MANDA Heritage Hotel $119; KAPTOL Rooms $78; Hotel Fala Zagreb $75 |
| Zhaoqing, China | Comfort | $28 | 4 | x2.2 | b – / m $28 / h – | Atour Hotel Zhaoqing Qixingyan $57; Lavande Hotels Qixingyan Scenic Spot Yihua International Plaza $28; Lavande Hotel Zhaoqing Duanzhou Xinghu Avenue $28; Vienna Hotel Guangdong Zhaoqing Qixingyan East Gate $26 |
| Zhoushan, China | Comfort | $55 | 3 | x3.4 | b – / m $55 / h $120 | Grand Madison Hotel Zhoushan Dinghai $57; Lavande Hotels· Zhoushan Putuo $30; Crowne Plaza Zhoushan Seaview By IHG $101 |
| Århus, Denmark | Budget | $90 | 3 | x1.3 | b $90 / m $150 / h – | Cabinn Aarhus $88; Wakeup - Aarhus $79; BB-Hotel Aarhus Havnehotellet $99 |
| Şanlıurfa, Türkiye | Luxury | $140 | 3 | x1.5 | b $85 / m $125 / h $140 | Nevali Hotel & Conference Center $213; TESSERA HOTEL $139; Zerzembe Boutique Hotel $150 |