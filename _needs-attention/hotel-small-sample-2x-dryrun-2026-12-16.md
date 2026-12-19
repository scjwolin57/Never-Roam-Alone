# Hotel price figures: small-sample rule dry run, with the 2x check (2026-12-16)

Dry run only. Nothing on the site, in citydata or in the sheet changed.

**Rule tested:** a tier with fewer than 5 priced hotels may still get a figure from 3 or 4 hotels, but only when the
dearest of them costs no more than 2 times the cheapest. Everything else as today (Agoda only, star screening, tier
bounds, 2+ nights with 3+ hotels on sale). Same hotel listed twice on Agoda counts once.

**Question for Jeff:** adopt this rule? If yes, the hotel card's info bubble says "based on 3 to 4 hotels" for these tiers.

## Result

| | Count |
|---|---|
| Tiers from the 3-hotel dry run | 165 |
| Dropped by the 2x check | 75 |
| Dropped because one hotel was listed twice (2 real hotels left) | 4 (Sarajevo, Madurai, Morondava, Bergen) |
| **Tiers that get a figure** | **86** (Budget 53, Comfort 10, Luxury 23) |
| Guides | 85 |
| Order breaks (a tier at or under the one below) | 0 |
| Close tiers (within 10%) | 3: Kayseri (Budget $80, Comfort $85, already close today), León (Nicaragua) and Matsuyama (new Budget $60 under Comfort $65) |

Coimbra Budget and Strasbourg Luxury each had one hotel listed twice; with it counted once they still have 3 hotels.
Their figures will be re-worked on the real run and may move a few dollars.

## Figures it would add

| Guide | Tier | Figure | Hotels | Spread | Card after | The hotels (Agoda, typical price) | Note |
|---|---|---|---|---|---|---|---|
| Abu Dhabi, UAE | Budget | $60 | 3 | 1.1x | Budget $60 / Comfort $115 / Luxury $305 | Amazing Grace Homes $59; Emirates Plaza Hotel $60; Al Diar Dana Hotel $67 | |
| Acapulco de Juarez, Mexico | Budget | $28 | 4 | 1.5x | Budget $28 / Comfort $80 / Luxury $115 | Hotel San Carlos $28; Capital O Hotel El Mejicano, Acapulco $31; Ashly Boulevard $35; Capital O Hotel Los Caracoles, Acapulco $42 | |
| Alanya, Türkiye | Luxury | $165 | 3 | 1.3x | Budget $60 / Comfort $70 / Luxury $165 | COOK 'S CLUB ALANYA $126; Sunprime C-Lounge - Adult Only $169; Day One Beach Resort & SPA - Adult Only $170 | |
| Andorra la Vella, Andorra | Budget | $60 | 3 | 2.0x | Budget $60 / Comfort $105 / Luxury $275 | Hotel Sant Eloi $47; Hotel Sant Jordi $67; Glaner Hotel Cafe $94 | |
| Angra dos Reis, Brazil | Budget | $50 | 3 | 1.6x | Budget $50 / Comfort $85 / Luxury – | Sea Blue Suites $43; VELINN Pousada Angra Sunset $50; Pousada do Cardoso $67 | |
| Annecy, France | Luxury | $275 | 3 | 1.8x | Budget $65 / Comfort $130 / Luxury $275 | Black Bass Hotel $212; Le Palace de Menthon $323; Hotel La Maison Bleue par Yoann CONTE $381 | |
| Banda Aceh, Indonesia | Luxury | $65 | 3 | 1.4x | Budget $7 / Comfort $13 / Luxury $65 | The Pade Hotel $52; Sribudaya Resort Aceh $70; Hermes Palace Hotel Banda Aceh  $71 | |
| Bandar Seri Begawan, Brunei | Budget | $45 | 3 | 1.4x | Budget $45 / Comfort $60 / Luxury – | Jubilee Hotel $35; Hotel Gina Suite $45; Times Hotel $49 | |
| Banjul, Gambia | Budget | $45 | 3 | 1.9x | Budget $45 / Comfort $120 / Luxury – | Leybato Beach Hotel $37; Roc Heights $47; Kololi Beach Resort $69 | |
| Beirut, Lebanon | Budget | $65 | 3 | 1.3x | Budget $65 / Comfort $80 / Luxury $265 | The Grand Meshmosh Hotel $56; Duroy Hotel $69; Elite Hotel By Beverly $75 | |
| Belfast, United Kingdom | Budget | $85 | 3 | 1.5x | Budget $85 / Comfort $120 / Luxury – | OYO Queens Quarter $70; easyHotel Belfast $85; House Belfast Hotel $107 | |
| Belize City, Belize | Budget | $100 | 3 | 1.7x | Budget $100 / Comfort $150 / Luxury – | The Red Hut Inn $80; Easy Inn Hotel $99; Seaside Chateau Resort $139 | |
| Bern, Switzerland | Budget | $155 | 4 | 1.4x | Budget $155 / Comfort $225 / Luxury – | ibis budget Bern Expo $135; Hotel Marthahaus $153; Ibis Bern Expo Hotel $172; Akomo Bern $190 | |
| Bilbao, Spain | Luxury | $185 | 4 | 1.6x | Budget $100 / Comfort $130 / Luxury $185 | Radisson Collection Bilbao $172; Gran Hotel Domine Bilbao $193; Hotel Carlton $208; Meliá Bilbao $268 | |
| Bishkek, Kyrgyzstan | Budget | $50 | 4 | 1.6x | Budget $50 / Comfort $85 / Luxury $145 | Hotel Flagman $42; Sky Hotel $46; Cozy Hotel 华谊酒店 $58; Salut Hotel $68 | |
| Brasília, Brazil | Budget | $90 | 3 | 1.4x | Budget $90 / Comfort $125 / Luxury $165 | Riviera Hotel by Bsb Inn $71; Multiparque Hplus $95; Lets Idea Hotel Flat Particular $101 | |
| Bratislava, Slovakia | Budget | $110 | 3 | 1.1x | Budget $110 / Comfort $140 / Luxury – | Pension Petit $99; Hotel Taxis Bratislava $109; Centrum Salvator $112 | |
| Brazzaville, Republic of the Congo | Budget | $135 | 4 | 1.4x | Budget $135 / Comfort $170 / Luxury $225 | Hotel EDEN $115; Hotel Golf Coast $130; Four Points by Sheraton Kinshasa $140; Protea Hotel by Marriott Kinshasa $162 | |
| Catania, Italy | Budget | $65 | 3 | 1.9x | Budget $65 / Comfort $115 / Luxury – | Casa Verdi - House of Travelers $56; Corte dei medici - Palace $63; Plebis - Camere & Suites in Sicilia nel centro storico di Catania $105 | |
| Chengde, China | Comfort | $40 | 3 | 1.7x | Budget – / Comfort $40 / Luxury – | Hilton Garden Inn Chengde Mountain Resort $34; Atour Hotel Chengde Summer Resort $45; Holiday Inn Express Chengde Downtown By IHG $59 | |
| Chios, Greece | Comfort | $120 | 3 | 1.2x | Budget – / Comfort $120 / Luxury – | Promenade Chios Port Residences $114; Chios Chandris $128; Grecian Castle Chios $134 | |
| Chișinău, Moldova | Budget | $50 | 3 | 1.6x | Budget $50 / Comfort $120 / Luxury $185 | Hotel Tulip Residence  Spa $49; TipTop Hotel CITY CENTER $51; Wine Hotel Chisinau $79 | |
| Cluj-Napoca, Romania | Luxury | $135 | 3 | 1.2x | Budget – / Comfort $80 / Luxury $135 | Elania Resort & Spa $131; Grand Hotel Italia $134; Hotel Vibre $154 | |
| Coimbra, Portugal | Budget | $75 | 4 | 1.6x | Budget $75 / Comfort $125 / Luxury – | ibis Coimbra Centro Hotel $70; ibis Coimbra Centro $73; Hotel Botanico de Coimbra $76; Hotel Vitoria $109 | ibis Coimbra Centro listed twice; 3 hotels left, still passes |
| Constantine, Algeria | Comfort | $85 | 3 | 1.2x | Budget – / Comfort $85 / Luxury – | Hotel El Bey Constantine $76; ibis Constantine $83; Novotel Constantine $94 | |
| Cotonou, Benin | Budget | $40 | 3 | 1.5x | Budget $40 / Comfort $95 / Luxury – | Hotels Residences Easy $31; Nora Hotel $37; Le Hublot $48 | |
| Dar es Salaam, Tanzania | Luxury | $190 | 3 | 1.1x | Budget $50 / Comfort $75 / Luxury $190 | Johari Rotana $178; Hyatt Regency Dar es Salaam, The Kilimanjaro $192; dar es salaam serena hotel $199 | |
| Denizli, Türkiye | Luxury | $150 | 3 | 1.1x | Budget $50 / Comfort $80 / Luxury $150 | Pamukkale Kaya Termal Otel $145; SPA HOTEL COLOSSAE THERMAL $161; Apollon Garden Otel $162 | |
| Doha, Qatar | Budget | $65 | 3 | 1.8x | Budget $65 / Comfort $90 / Luxury $170 | Sovereign Hotel - Marriage Certificate Required $39; VIP Hotel $65; Best Western Plus Doha $69 | |
| Dresden, Germany | Luxury | $145 | 4 | 1.9x | Budget $80 / Comfort $120 / Luxury $145 | Hotel Suitess $130; Relais & Chateaux Bulow Palais $138; Gewandhaus Dresden, Autograph Collection $152; Hotel Taschenbergpalais Kempinski $243 | |
| Durham, United Kingdom | Budget | $95 | 4 | 1.5x | Budget $95 / Comfort $125 / Luxury – | Bannatyne Hotel Durham $86; Super 8 by Wyndham Durham $88; the seven stars  $91; The Avenue $125 | |
| Encarnación, Paraguay | Comfort | $70 | 3 | 1.9x | Budget – / Comfort $70 / Luxury – | Hotel Continental $57; Hotel Posadas $69; Luxsur $106 | |
| Gothenburg, Sweden | Budget | $100 | 4 | 1.3x | Budget $100 / Comfort $135 / Luxury – | Hotel Lemonade $89; Best Western Tidbloms Hotel $95; 5:ans Bed & Breakfast $102; Aston Villa Hotell $118 | |
| Helsinki, Finland | Budget | $105 | 4 | 1.2x | Budget $105 / Comfort $130 / Luxury $200 | Senate Hotel $100; VALO Hotel & Work Helsinki $101; Hotel Finn $108; Noli Sornainen $117 | |
| Heraklion, Greece | Budget | $65 | 3 | 1.7x | Budget $65 / Comfort $95 / Luxury $165 | Planis Str Urban Suites by Semavι $55; Athinaikon Hotel $63; The Pal Living in a Concept $91 | |
| Hobart, Australia | Budget | $90 | 3 | 1.4x | Budget $90 / Comfort $130 / Luxury $215 | Shipwrights Arms Hotel $70; Central Hotel  Hobart $94; Argyle Accommodation $97 | |
| Honiara, Solomon Islands | Comfort | $140 | 3 | 1.2x | Budget – / Comfort $140 / Luxury – | Honiara Hotel $136; King Solomon Hotel $145; Pacific Casino Hotel $160 | |
| Jerez de la Frontera, Spain | Budget | $50 | 4 | 1.8x | Budget $50 / Comfort $80 / Luxury – | Hotel Medina Centro $41; Hotel San Andres $49; ibis Jerez de La Frontera $59; Vivian's Guest House $72 | |
| João Pessoa, Brazil | Luxury | $195 | 4 | 1.6x | Budget $65 / Comfort $95 / Luxury $195 | LS Hotel $168; BA'RA Hotel $193; HCM - Hotel Corais de Manaira $196; Oceana Atlantico Hotel & SPA $262 | |
| Juba, South Sudan | Comfort | $110 | 3 | 1.3x | Budget – / Comfort $110 / Luxury – | Palm Africa Hotel Juba $107; Glory Regency Hotel $108; GRAND HOTEL JUBA $140 | |
| Kalamata, Greece | Budget | $60 | 3 | 1.6x | Budget $60 / Comfort $110 / Luxury $155 | Hotel Alexandrion $56; Hotel Plaza $62; Hotel Flisvos $88 | |
| Kalamata, Greece | Luxury | $155 | 3 | 1.7x | Budget $60 / Comfort $110 / Luxury $155 | Garden City Resort $123; VASILIKON Hotel 1888 the past is present HISTORICAL PRESERVATION MONUMENT $155; Grand Hotel Kalamata $204 | |
| Kayseri, Türkiye | Luxury | $120 | 3 | 1.7x | Budget $80 / Comfort $85 / Luxury $120 (close) | Wyndham Grand Kayseri $91; Radisson Blu Hotel Kayseri $153; Four Mansions Hotel $154 | |
| Kurashiki, Japan | Budget | $55 | 4 | 1.4x | Budget $55 / Comfort $70 / Luxury – | Guest House Life Field $49; Hotel 1-2-3 Kurashiki $58; Okayama Guesthouse Igusa $67; The OneFive Garden Kurashiki $69 | |
| La Paz, Bolivia | Budget | $30 | 3 | 1.4x | Budget $30 / Comfort $50 / Luxury $160 | Skyline $26; Casa Bolivia Mundo B&B $32; York House $36 | |
| Lausanne, Switzerland | Luxury | $405 | 3 | 1.8x | Budget $155 / Comfort $225 / Luxury $405 | Lausanne Palace $372; Royal Savoy Hotel and Spa $411; Beau-Rivage Palace $661 | |
| Leshan, China | Comfort | $50 | 4 | 1.3x | Budget – / Comfort $50 / Luxury – | Hilton Garden Inn Leshan Shizhong $41; Holiday Inn Express Leshan City Square By IHG $46; Lavande Hotel Leshan Giant Buddha $49; Ramada by Wyndham Leshan $54 | |
| León, Nicaragua | Budget | $60 | 3 | 1.6x | Budget $60 / Comfort $65 / Luxury – (close) | Hostal Casa San Mateo $40; Hotel Vizcaino Leon $58; Hostal Clary $62 | |
| Liberia, Costa Rica | Budget | $65 | 3 | 1.7x | Budget $65 / Comfort $105 / Luxury – | Casa Todah B&B $42; Hotel Santa Ana Liberia Airport $66; Hotel Del Aserradero $72 | |
| Lijiang, China | Budget | $17 | 3 | 1.2x | Budget $17 / Comfort $35 / Luxury $165 | 不务斋客栈 $15; 7 Days Inn Lijiang Ancient Town The Grand Water Wheel $17; Qinminshe Inn $18 | |
| Luxembourg, Luxembourg | Budget | $125 | 3 | 1.7x | Budget $125 / Comfort $205 / Luxury $390 | Ibis Budget Luxembourg Aeroport $103; Il Piccolo Mondo $125; Hotel The Rose by Goeres $180 | |
| Lübeck, Germany | Budget | $85 | 4 | 1.2x | Budget $85 / Comfort $100 / Luxury – | Ibis Luebeck City $74; Hotel Hanseatic Lubeck $86; Luebeck City Sued $86; Pension Stadtrandzimmer $92 | |
| Maastricht, Netherlands | Budget | $95 | 4 | 1.5x | Budget $95 / Comfort $120 / Luxury – | easyHotel Maastricht City Centre $75; Hotel Matuchi $87; Hotel de la Bourse $91; Galerie Hotel Dis $114 | |
| Mamoudzou, Mayotte | Comfort | $195 | 3 | 1.1x | Budget – / Comfort $195 / Luxury – | Meluna $188; Hotel Maharajah $202; Ibis Styles Mayotte Aeroport $208 | |
| Maputo, Mozambique | Luxury | $185 | 3 | 1.5x | Budget $65 / Comfort $120 / Luxury $185 | Hotel Avenida $142; Radisson Blu Hotel & Residence, Maputo $185; Polana Serena Hotel $212 | |
| Marseille, France | Luxury | $290 | 3 | 1.0x | Budget $90 / Comfort $130 / Luxury $290 | C2 Hotel $310; Sofitel Marseille Vieux Port Hotel $313; InterContinental Marseille - Hotel Dieu By IHG $314 | |
| Matera, Italy | Budget | $160 | 3 | 1.4x | Budget $160 / Comfort $210 / Luxury – | Dimora del Campo $136; Il Carrubo residenza Walk&Stay $140; Il Casale di Maria $194 | |
| Matsumoto, Japan | Budget | $55 | 3 | 1.4x | Budget $55 / Comfort $85 / Luxury – | Hotel Trend Matsumoto $49; Ryokan Matsukaze $58; Guest House Matsumoto Hanare $69 | |
| Matsuyama, Japan | Budget | $60 | 3 | 1.9x | Budget $60 / Comfort $65 / Luxury – (close) | Fujiya $32; Comfort Hotel Matsuyama $59; Tabist Business Hotel Suehiro Matsuyama $60 | |
| Mont-Saint-Michel, France | Budget | $105 | 3 | 1.8x | Budget $105 / Comfort $165 / Luxury – | ibis budget Pontorson Baie du Mont-Saint-Michel $70; Hotel Auberge De La Baie $103; Hotel Vert $129 | |
| Nagasaki, Japan | Budget | $60 | 4 | 1.4x | Budget $60 / Comfort $75 / Luxury – | Restay Nagasaki Club (Adult Only) $47; Nagasaki House Burabura $61; ホテルアークインてんねん $65; GRAND BASE MIRAI $66 | |
| Nicosia, Cyprus | Luxury | $225 | 3 | 1.2x | Budget $105 / Comfort $140 / Luxury $225 | Madama Residence $207; Concorde Tower Hotel  $238; Merit Lefkosa Hotel & Casino $239 | |
| Oslo, Norway | Budget | $135 | 4 | 1.7x | Budget $135 / Comfort $195 / Luxury $435 | Kollen Slottet $97; Cochs Pensjonat $134; Olympiatoppen Sportshotel - Scandic Partner $146; Hobo Oslo $168 | |
| Perth, Australia | Budget | $100 | 4 | 1.2x | Budget $100 / Comfort $170 / Luxury $255 | The Local Hotel $95; Australia Hotel Fremantle $101; Ocean Beach Hotel $105; Civic Hotel $115 | |
| Philadelphia, United States | Luxury | $555 | 3 | 1.8x | Budget $125 / Comfort $180 / Luxury $555 | The Ritz-Carlton, Philadelphia $485; Fitler Club $489; The Rittenhouse $869 | |
| Poprad, Slovakia | Budget | $95 | 3 | 1.2x | Budget $95 / Comfort $105 / Luxury – | Vila Martina $82; Aqualand Penzion $90; Welkam $99 | |
| Port-au-Prince, Haiti | Comfort | $145 | 3 | 1.6x | Budget – / Comfort $145 / Luxury – | La Pepiniere Hotel $100; El Rancho Haiti $143; Hotel Villa Therese $159 | |
| Quanzhou, China | Luxury | $100 | 4 | 1.4x | Budget – / Comfort $50 / Luxury $100 | Yuehua Hotel Quanzhou $85; Hilton Quanzhou Riverside $88; InterContinental Quanzhou By IHG $113; Wanda Vista Quanzhou $115 | |
| Salalah, Oman | Budget | $26 | 4 | 1.8x | Budget $26 / Comfort $55 / Luxury – | Grand flora hotel $20; Al Nile Hotel $21; Al Jabal Hotel $32; Darbat Hotel $36 | |
| Santiago de Compostela, Spain | Luxury | $185 | 4 | 1.6x | Budget – / Comfort $120 / Luxury $185 | Eurostars Araguaney $149; NH Collection Santiago de Compostela $152; Parador de Santiago de Compostela $158; Hotel Palacio del Carmen, Autograph Collection $242 | |
| Savonlinna, Finland | Comfort | $110 | 3 | 1.5x | Budget – / Comfort $110 / Luxury – | Hotel Hospitz $108; Hotelli Savonlinna $109; Original Sokos Hotel Seurahuone Savonlinna $164 | |
| Seattle, United States | Luxury | $395 | 3 | 1.7x | Budget $160 / Comfort $250 / Luxury $395 | Fairmont Olympic Hotel - Seattle $346; Lotte Hotel Seattle $397; Four Seasons Hotel Seattle $578 | |
| Serekunda, The Gambia | Budget | $45 | 3 | 1.9x | Budget $45 / Comfort $120 / Luxury – | Leybato Beach Hotel $37; Roc Heights $47; Kololi Beach Resort $69 | |
| Sousse, Tunisia | Luxury | $150 | 3 | 1.5x | Budget $40 / Comfort $80 / Luxury $150 | Sentido Bellevue Park $103; Iberostar Selection Diar El Andalus $151; Steigenberger Kantaoui Bay $159 | |
| Strasbourg, France | Luxury | $245 | 4 | 1.3x | Budget $80 / Comfort $145 / Luxury $245 | Sofitel Strasbourg Grande Ile $197; Maison Rouge Strasbourg Hotel & Spa, Autograph Collection $215; Pavillon REGENT PETITE FRANCE By Stay Collection $263; Regent Petite France Hotel & Spa $263 | Regent Petite France and its Pavillon annex counted as one; 3 hotels left, still passes |
| Taormina, Italy | Budget | $135 | 3 | 1.3x | Budget $135 / Comfort $335 / Luxury – | Innpiero $118; Casa Pertosa $151; B&B Joan's Heritage $154 | |
| Tarragona, Spain | Budget | $65 | 4 | 1.4x | Budget $65 / Comfort $110 / Luxury – | Hotel Cosmos Tarragona $63; Hotel Catalunya Express $73; Hostal 977 $75; Hotel Pigal $88 | |
| Trabzon, Turkey | Budget | $60 | 3 | 1.5x | Budget $60 / Comfort $80 / Luxury – | Feza Hotel $47; TS Park Hotel $62; Celik Crown Hotel $69 | |
| Trier, Germany | Budget | $85 | 4 | 1.2x | Budget $85 / Comfort $105 / Luxury – | Ricks City Hotel $84; B&B Hotel Trier $86; MEA HOTEL TRIER $87; Z&B Hotel $103 | |
| Turku, Finland | Budget | $75 | 3 | 1.5x | Budget $75 / Comfort $145 / Luxury – | Hotel Harriet $58; Scandic Turku $76; Omena Hotel Turku Kauppiaskatu $86 | |
| Weimar, Germany | Budget | $70 | 4 | 1.4x | Budget $70 / Comfort $100 / Luxury – | a&o Weimar $61; B&B Hotel Weimar $68; Landhotel Possendorf $73; Watzdorfer Geleitschenke und Herberge $88 | |
| Willemstad, Curaçao | Budget | $140 | 4 | 1.2x | Budget $140 / Comfort $195 / Luxury $400 | Curacao Suites Hotel $124; Brion City Hotel, BW Signature Collection $126; Wynwood Boutique Hotel Curacao $138; BOHO Bohemian Boutique Hotel $146 | |
| Zacatecas, Mexico | Luxury | $115 | 3 | 1.8x | Budget – / Comfort $60 / Luxury $115 | Hotel & Spa Hacienda Baruk $63; Santa Rita Hotel del Arte $114; Hotel Casa Faroles Centro Historico $116 | |
| Zagreb, Croatia | Budget | $85 | 4 | 1.6x | Budget $85 / Comfort $140 / Luxury $160 | Hotel Fala Zagreb $75; KAPTOL Rooms $78; Rooms at Zajceva 34 $90; MANDA Heritage Hotel $119 | |
| Århus, Denmark | Budget | $90 | 3 | 1.3x | Budget $90 / Comfort $150 / Luxury – | Wakeup - Aarhus $79; Cabinn Aarhus $88; BB-Hotel Aarhus Havnehotellet $99 | |
| Şanlıurfa, Türkiye | Luxury | $140 | 3 | 1.5x | Budget $85 / Comfort $125 / Luxury $140 | TESSERA HOTEL $139; Zerzembe Boutique Hotel $150; Nevali Hotel & Conference Center $213 | |

## Dropped: one hotel listed twice

| Guide | Tier | Figure | Hotels | Spread | Card after | The hotels (Agoda, typical price) | Note |
|---|---|---|---|---|---|---|---|
| Bergen, Norway | Luxury | $335 | 3 | 1.9x | Budget – / Comfort $170 / Luxury $335 | Charmante Skostredet Hotel $280; Skostredet Hotel & Spa $439; Opus XVI $535 | Skostredet Hotel listed twice; 2 hotels left |
| Madurai, India | Luxury | $125 | 3 | 1.3x | Budget $24 / Comfort $28 / Luxury $125 | Gateway Madurai $124; Gateway Madurai (A Taj InnerCircle Hotel) $125; Courtyard by Marriott Madurai $158 | Gateway Madurai listed twice; 2 hotels left |
| Morondava, Madagascar | Comfort | $100 | 3 | 1.3x | Budget – / Comfort $100 / Luxury – | CAP KIMONY $76; LAGUNA BEACH $100; KIMONY RESORT $100 | Kimony listed twice (same point); 2 hotels left |
| Sarajevo, Bosnia and Herzegovina | Luxury | $235 | 3 | 1.1x | Budget $70 / Comfort $120 / Luxury $235 | Apeiro City Avant-garde Hotel $216; Swissôtel Sarajevo $223; Swissotel Sarajevo $235 | Swissôtel listed twice on Agoda; 2 hotels left |
