# H8 hotel price figures: results after tax, eight nights, Google Saturdays, review list decided (2026-12-18, seventh version)

All 893 guides. Nothing is written to the site yet. This version used 784 new Google searches (704 for tiers, 80 for typical prices); about 11,000 left.

Rules applied (decisions.md 2026-12-15 to 2026-12-17): Budget counts unrated hotels; Comfort and Luxury count only places Agoda types as Hotel or Resort; a 5 star needs an Agoda guest score of 8.5+; hotels with 2+ warning signs are out; the 41-hotel review list is decided (14 kept, 27 dropped, 2026-12-17); Comfort is worked out from every 3 to 4 star hotel that passes (option B); Luxury counts only hotels priced at or above the Comfort figure; small places get a pooled "typical price". A tier short on Agoda falls back to Google Hotels (Google's own star class). A tier with only 3 or 4 hotels is shown when the dearest is no more than twice the cheapest ("[3 hotels]" or "[4 hotels]" below). The same hotel listed twice on Agoda counts once.

**New in the seventh version (2026-12-18):**
- **Review list decided:** the 14 B&B HOTELS and Motel One hotels are counted; the 27 others are out. 11 tiers moved: Alicante, Bremen, Ljubljana, Lübeck, Marne-la-Vallée, Rostock (Budget and Comfort), Saint-Denis, Tarragona (Budget and Comfort), Toulon.
- **59 Google searches redone** for 16 guides from Vilnius to Zhoushan, because the sixth run did not save their results. 5 tiers moved: Vilnius Luxury $205 → $240, Willemstad Luxury $405 → $435, Yaroslavl Comfort $60 → $65, Vladimir and Vladivostok Comfort ranges only. 18 more Google searches finished the typical prices after a network timeout.
- **The table below is now rebuilt from the write set.** In the sixth version 164 of its rows still showed earlier figures (mostly Google tiers before the Saturdays and the 4.3 bar); the summary numbers above them were already current.

**New in the sixth version (Jeff, 2026-12-17):**
- **Google Saturdays:** Google tiers and Google typical prices now use the same eight nights as Agoda (704 + 80 searches).
- **Google Luxury needs a Google guest score of 4.3 of 5 or higher** (the bar asked about earlier; Agoda Luxury already needs 8.5 of 10).
- **Orlando retried** with the wording "hotels in Orlando, Florida". Google still lists only 2 five-star hotels there (Ritz-Carlton and JW Marriott Grande Lakes), so Orlando Luxury stays empty.
- **The 396 unrated chain hotels stay out** (`hotel-unrated-dropped-2026-12-16.csv`).
- **Vatican City uses Rome's tax factor** (x1.146).

**New in the fifth version:**
- **After tax** (2026-12-16): every price is what a traveler pays per night, taxes and fees included. Agoda prices are multiplied by the guide's tax factor (typically +11%); Google prices were already after tax.
- **Eight nights** (2026-12-17): a Wednesday and a Saturday in each season (17/20 Feb, 19/22 May, 18/21 Aug, 17/20 Nov 2027). A hotel and a tier need prices in 2+ different months. Low and high season are months, each the average of its Wednesday and Saturday. Google tiers now also use the Saturdays (sixth version).

## What changed from the fourth version (before tax, Wednesdays only)

| | Fourth version | Fifth version | Sixth version |
|---|---|---|---|
| Empty tiers | 970 | 963 | 962 |
| Typical change, Agoda tiers (tax) | – | Budget +12%, Comfort +12%, Luxury +10% | same |
| Tiers moved by half or more (Saturdays) | – | 25 (Las Vegas, Liverpool, Whistler, Kyoto, Miami, Split up; Brasília, Palma Luxury, Hyderabad down) | 26 |
| Tiers gained / lost against the after-tax Wednesday set | – | 23 / 10 | 31 / 17 (list below) |
| Tiers out of order | 0 | 0 | 0 |

Details of both checks: `hotel-expedia-saturday-check-2026-12-16.md`.

## What each hotel card would show

| Card shows | Guides |
|---|---|
| All three tiers | 324 |
| Two tiers | 280 |
| One tier | 185 |
| One "Typical price" line (pooled) | 30 |
| No hotel price ("too few hotels listed online") | 74 |

| Tier | Measured on Agoda | Measured on Google | Total | Of which 3 or 4 hotels |
|---|---|---|---|---|
| Budget | 545 | 23 | 568 | 48 |
| Comfort | 726 | 61 | 787 | 9 |
| Luxury | 305 | 57 | 362 | 30 |

Typical change against today's live figures (median, measured tiers): Budget +80%, Comfort +33%, Luxury +5%.

Gained and lost against the after-tax Wednesday set (all_v5):
- Budget gained 23: Andorra la Vella, Banff, Belém, Bologna, Cádiz, Charlotte Amalie, Cuenca, Eilat, Garmisch-Partenkirchen, Gaziantep, Hurghada, Kusatsu, León, Nagano, Plovdiv, Saint Petersburg, Santiago de Compostela, Santiago de Querétaro, Sibiu, Sopot, Ta'if, Tampere, Visby. Lost 4: Bulawayo, Kurashiki, Matsuyama, Salalah (fewer than 2 months priced).
- Comfort gained 3: Dili, Djibouti City, Quetzaltenango. Lost 0.
- Luxury gained 5: Belfast, Glasgow, Inverness, Medan, Ushuaia. Lost 13: Brasília, Harbin, Kanazawa, Lviv, Naples, Nelson, Oran, Oxford, San Salvador, Tirupati, Zhoushan (Google, mostly the 4.3 score bar), Philadelphia and Santiago de Compostela (Agoda, fewer than 2 months).
- Close tiers (Budget and Comfort within $15): León (Nicaragua) $65 / $70, Selçuk $65 / $70, The Hague $180 / $195.

Order check: no tier is priced at or under the tier below it. Two tiers within 10%: Bulawayo, Zimbabwe (B $90, M $95), The Hague, Netherlands (B $180, M $195).

Screened out (all listings in guide areas, 3 to 5 star): not a hotel or resort 17,427 (in the backup list); 5 star with a guest score under 8.5 or none 6,098; two or more warning signs 2,326; your review list 41. Bunk or dorm rooms dropped from Budget: 2.

## Every guide

Each cell: year-round figure, then low season month and figure to high season month and figure. "not shown" = too few hotels of that level to measure; the card leaves that tier out. "[3 hotels]" or "[4 hotels]" = measured from that many hotels under the 2x rule. A typical price marked "Wednesdays" comes from Google's saved Wednesday prices. Old = the figure live on the site today.

| Guide | Budget old → new | Comfort old → new | Luxury old → new |
|---|---|---|---|
| Aachen, Germany | $45 → $75 (Feb $72 to May $86) | $100 → $120 (Feb $105 to May $148) | $190 → not shown |
| Abha, Saudi Arabia | $35 → not shown | $75 → $140 (Feb $125 to May $151) | $200 → not shown |
| Abidjan, Côte d'Ivoire | $35 → $90 (May $87 to Feb $90) | $75 → $165 (Aug $147 to May $173) | $220 → $230 (Feb $210 to Aug $244) |
| Abu Dhabi, UAE | $75 → $75 (Feb $66 to May $86) [3 hotels] | $140 → $135 (Feb $106 to Nov $383) | $400 → $370 (May $308 to Nov $865) |
| Abuja, Nigeria | $35 → $65 (Feb $56 to Aug $64) | $100 → $150 (Feb $148 to Aug $171) | $350 → not shown |
| Acapulco de Juarez, Mexico | $40 → $35 (Feb $34 to May $35) [4 hotels] | $90 → $100 (Feb $96 to May $104) | $300 → $135 (Feb $116 to Aug $200) |
| Accra, Ghana | $30 → $75 (Feb $70 to May $79) | $90 → $180 (Feb $177 to May $181) | $280 → $345 (Feb $320 to Aug $382) |
| Addis Ababa, Ethiopia | $15 → $35 (May $31 to Feb $41) | $70 → $60 (Feb $59 to May $61) | $280 → $175 (Feb $166 to Aug $180) |
| Adelaide, Australia | $70 → $110 (Feb $106 to May $109) | $130 → $145 (May $122 to Nov $194) | $220 → $210 (Aug $198 to Nov $241) |
| Agadez, Niger | $10 → – | $15 → no hotel price (too few listed online) | $60 → – |
| Agadir, Morocco | $30 → $50 (May $46 to Feb $50) | $70 → $100 (Feb $93 to May $110) | $220 → $250 (Feb $226 to Aug $304) |
| Agra, India | $12 → $19 (Feb $18 to May $19) | $45 → $26 (May $20 to Feb $33) | $200 → $135 (May $123 to Feb $221) |
| Ahmedabad, India | $15 → $21 (May $21 to Feb $22) | $40 → $40 (Feb $34 to May $40) | $110 → $120 (Aug $104 to Feb $226) |
| Aix-en-Provence, France | $85 → $95 (Feb $82 to May $111) | $160 → $165 (Feb $136 to May $189) | $400 → $460 (Feb $318 to May $630) |
| Al Ahmadi, Kuwait | $45 → not shown | $120 → $120 (Aug $113 to May $138) | $250 → not shown |
| Alanya, Türkiye | $20 → $65 (Feb $47 to May $80) | $50 → $80 (Feb $56 to May $100) | $130 → $185 (Feb $142 to May $229) [3 hotels] |
| Aleppo, Syria | $25 → – | $60 → no hotel price (too few listed online) | $150 → – |
| Alexandria, Egypt | $20 → not shown | $70 → $95 (Feb $81 to Nov $114) | $180 → $160 (Feb $112 to May $168) |
| Algiers, Algeria | $35 → not shown | $65 → $135 (Feb $129 to May $139) | $180 → not shown |
| Alicante, Spain | $50 → $95 (Feb $89 to May $106) | $100 → $185 (Feb $150 to May $196) | $230 → not shown |
| Alice Springs, Australia | $60 → not shown | $150 → $150 (Feb $99 to Aug $183) | $300 → not shown |
| Almaty, Kazakhstan | $25 → $65 (Feb $62 to May $65) | $72 → $100 (Feb $99 to May $103) | $220 → $245 (Feb $240 to May $252) |
| Amman, Jordan | $40 → $35 (Aug $33 to May $37) | $90 → $85 (Feb $84 to May $85) | $220 → $165 (Feb $159 to May $171) |
| Amritsar, India | $12 → $18 (Feb $16 to May $18) | $50 → $30 (Feb $30 to May $35) | $150 → $85 (Aug $72 to Feb $96) |
| Amsterdam, Netherlands | $80 → $190 (Feb $147 to May $250) | $160 → $280 (Feb $195 to May $391) | $380 → $560 (Feb $417 to May $636) |
| Anaheim, United States | $110 → $175 (May $173 to Feb $180) | $200 → $305 (May $281 to Aug $339) | $500 → not shown |
| Anchorage, United States | $110 → $200 (Nov $117 to Aug $362) | $180 → $405 (Feb $207 to Aug $594) | $320 → not shown |
| Andorra la Vella, Andorra | $55 → $65 (May $59 to Feb $71) [3 hotels] | $115 → $125 (May $100 to Feb $181) | $240 → $315 (May $250 to Feb $386) [3 hotels] |
| Angra dos Reis, Brazil | $35 → $60 (May $58 to Feb $62) [3 hotels] | $130 → $95 (Feb $96 to May $98) | $400 → not shown |
| Ankara, Türkiye | $20 → $65 (Feb $64 to Feb $64) | $55 → $100 (Feb $98 to Feb $98) | $130 → $155 (Feb $148 to Nov $157) |
| Annecy, France | $45 → $80 (Feb $75 to May $90) | $110 → $180 (Feb $156 to May $206) | $250 → $305 (Feb $222 to May $387) [3 hotels] |
| Anshun, China | $16 → – | $45 → no hotel price (too few listed online) | $130 → – |
| Antalya, Türkiye | $25 → $70 (Feb $57 to May $88) | $55 → $120 (Feb $67 to Aug $174) | $160 → $315 (Feb $163 to Aug $383) |
| Antananarivo, Madagascar | $20 → $35 (Feb $34 to Feb $34) | $55 → $85 (Feb $87 to Feb $87) | $150 → not shown |
| Antsiranana, Madagascar | $12 → – | $40 → Typical price $45 (Feb $46 to Feb $46) (Agoda) | $80 → – |
| Antwerp, Belgium | $70 → $125 (Feb $111 to May $135) | $140 → $155 (Aug $145 to Feb $232) | $300 → not shown |
| Aomori, Japan | $40 → not shown | $75 → $80 (Feb $68 to Aug $102) | $200 → not shown |
| Apia, Samoa | $40 → not shown | $45 → $135 (Feb $128 to May $137) | $320 → not shown |
| Aqaba, Jordan | $35 → $50 (Feb $48 to May $50) | $90 → $75 (Feb $74 to May $94) | $180 → $275 (Feb $170 to May $321) |
| Arequipa, Peru | $18 → $45 (Feb $45 to Feb $45) | $60 → $70 (May $71 to Feb $73) | $180 → not shown |
| Arusha, Tanzania | $30 → $75 (Feb $62 to May $78) | $80 → $105 (May $80 to Aug $115) | $200 → not shown |
| Ashgabat, Turkmenistan | $15 → – | $70 → no hotel price (too few listed online) | $250 → – |
| Asmara, Eritrea | $30 → – | $70 → no hotel price (too few listed online) | $130 → – |
| Astana, Kazakhstan | $30 → $40 (Feb $39 to May $41) [4 hotels] | $85 → $60 (Feb $54 to May $63) | $250 → $265 (Feb $211 to May $382) |
| Asunción, Paraguay | $25 → not shown | $60 → $105 (Feb $101 to May $105) | $180 → not shown |
| Aswan, Egypt | $15 → $40 (Feb $38 to May $39) | $55 → $105 (May $89 to Feb $118) | $220 → not shown |
| Athens, Greece | $60 → $85 (Feb $65 to May $101) | $110 → $150 (Feb $114 to May $218) | $280 → $420 (Feb $300 to May $542) |
| Atlanta, United States | $70 → $150 (Feb $129 to Aug $166) | $160 → $240 (Feb $212 to May $280) | $300 → $410 (Aug $344 to Feb $468) |
| Auckland, New Zealand | $45 → $105 (May $100 to Feb $116) | $175 → $130 (Aug $102 to Feb $184) | $320 → $210 (May $165 to Feb $296) |
| Aurangabad, India | $15 → $25 (Feb $24 to Aug $25) | $45 → $35 (May $34 to Aug $41) | $120 → not shown |
| Austin, United States | $90 → $110 (Aug $97 to May $129) | $180 → $320 (May $317 to Feb $319) | $350 → $490 (Aug $486 to Feb $491) |
| Avignon, France | $40 → $65 (Feb $61 to May $71) | $100 → $125 (Feb $86 to May $132) | $230 → not shown |
| Axum, Ethiopia | $15 → – | $35 → no hotel price (too few listed online) | $98 → – |
| Baden-Baden, Germany | $70 → $115 (Feb $114 to May $119) | $140 → $175 (Feb $157 to May $191) | $360 → not shown |
| Baghdad, Iraq | $35 → not shown | $90 → $120 (Aug $99 to May $124) | $260 → $200 (Feb $190 to Aug $263) |
| Baguio, Philippines | $15 → $45 (Aug $41 to Feb $44) | $40 → $60 (May $59 to Aug $63) | $120 → not shown |
| Bahir Dar, Ethiopia | $12 → – | $40 → no hotel price (too few listed online) | $120 → – |
| Baku, Azerbaijan | $25 → $45 (Feb $40 to May $52) | $75 → $90 (Feb $73 to May $94) | $220 → $215 (Feb $185 to May $249) |
| Bamako, Mali | $28 → – | $90 → Typical price $115 (Feb $113 to Feb $113) (Agoda) | $180 → – |
| Bamberg, Germany | $60 → $80 (Feb $79 to May $100) | $110 → $120 (Feb $110 to May $149) | $265 → not shown |
| Bamyan, Afghanistan | $10 → – | $25 → no hotel price (too few listed online) | $65 → – |
| Banda Aceh, Indonesia | $12 → $8 (Feb $8 to May $9) | $35 → $14 (Aug $14 to May $15) | $90 → $70 (Feb $59 to Aug $77) [3 hotels] |
| Bandar Seri Begawan, Brunei | $25 → $45 (Feb $44 to May $45) [3 hotels] | $75 → $60 (Feb $58 to Aug $62) | $150 → not shown |
| Bandung, Indonesia | $15 → $18 (Feb $17 to May $18) | $35 → $30 (Feb $29 to Aug $33) | $120 → $85 (Feb $81 to Nov $89) |
| Banff, Canada | $110 → $255 (Feb $205 to May $257) [4 hotels] | $220 → $305 (Nov $219 to Aug $726) | $575 → not shown |
| Bangkok, Thailand | $18 → $27 (May $27 to Aug $35) | $45 → $70 (May $66 to Nov $94) | $150 → $180 (May $166 to Nov $200) |
| Bangui, Central African Republic | $30 → – | $70 → no hotel price (too few listed online) | $200 → – |
| Banjul, Gambia | $25 → $55 (May $49 to Feb $58) [3 hotels] | $55 → $115 (May $104 to Aug $141) | $150 → not shown |
| Banyuwangi, Indonesia | $12 → $8 (Nov $7 to May $10) | $30 → $40 (Feb $33 to Nov $47) | $70 → not shown |
| Baracoa, Cuba | $15 → – | $30 → no hotel price (too few listed online) | $78 → – |
| Barcelona, Spain | $55 → $205 (Feb $146 to May $234) | $120 → $240 (Feb $180 to May $348) | $300 → $520 (Feb $427 to May $631) |
| Bari, Italy | $45 → $145 (Feb $102 to May $189) | $100 → $190 (Feb $145 to May $234) | $250 → not shown |
| Bariloche, Argentina | $30 → $110 (May $97 to Feb $122) | $85 → $125 (May $107 to Feb $142) | $225 → not shown |
| Barranquilla, Colombia | $20 → $45 (Feb $46 to Feb $46) | $65 → $85 (Feb $84 to Feb $84) | $150 → $110 (May $111 to Feb $116) |
| Basel, Switzerland | $110 → $160 (Feb $147 to Aug $238) | $230 → $245 (Feb $226 to May $244) | $500 → not shown |
| Basseterre, St. Kitts and Nevis | $80 → not shown | $150 → $160 (Feb $153 to May $163) | $550 → not shown |
| Battambang, Cambodia | $8 → not shown | $20 → $40 (May $36 to Aug $48) | $80 → not shown |
| Batumi, Georgia | $25 → $45 (Feb $39 to May $55) | $60 → $80 (Feb $72 to May $85) | $150 → $155 (Feb $136 to May $182) |
| Beihai, China | $20 → not shown | $55 → $65 (Feb $49 to Nov $86) | $130 → not shown |
| Beijing, China | $35 → $65 (Feb $61 to May $68) | $80 → $85 (Feb $79 to May $91) | $250 → $195 (Feb $184 to May $212) |
| Beirut, Lebanon | $40 → $75 (Feb $60 to May $83) [3 hotels] | $90 → $90 (Feb $82 to May $99) | $260 → $280 (May $274 to Feb $280) |
| Belfast, United Kingdom | $55 → $140 (Feb $112 to May $325) | $120 → $180 (Feb $142 to Aug $216) | $220 → $300 (Feb $266 to May $461) [4 hotels] |
| Belgrade, Serbia | $25 → $110 (Feb $77 to May $137) | $75 → $200 (Feb $119 to May $292) | $220 → $385 (Feb $295 to May $471) |
| Belize City, Belize | $35 → $110 (Feb $108 to Feb $108) [3 hotels] | $90 → $165 (Feb $150 to May $182) | $220 → not shown |
| Belo Horizonte, Brazil | $22 → $50 (Feb $49 to May $50) | $55 → $75 (May $72 to Feb $73) | $180 → $125 (Feb $126 to Aug $137) |
| Belém, Brazil | $25 → $26 (Feb $25 to Aug $36) | $60 → $70 (Feb $68 to Nov $79) | $200 → not shown |
| Bengaluru, India | $20 → $22 (Feb $22 to May $23) | $55 → $45 (Aug $42 to May $49) | $130 → $280 (Aug $226 to Feb $329) |
| Bentota, Sri Lanka | $15 → $40 (May $40 to Feb $56) | $60 → $155 (May $128 to Feb $176) | $300 → $370 (May $222 to Nov $543) |
| Beppu, Japan | $40 → $60 (Feb $56 to May $63) | $100 → $125 (May $125 to Feb $125) | $250 → $205 (Feb $204 to May $204) |
| Bergen, Norway | $90 → not shown | $180 → $190 (Feb $141 to May $244) | $350 → not shown |
| Berlin, Germany | $60 → $100 (Feb $90 to May $112) | $110 → $140 (Feb $122 to May $150) | $260 → $230 (Feb $224 to May $248) |
| Bern, Switzerland | $110 → $170 (Feb $149 to May $190) [4 hotels] | $220 → $245 (Feb $195 to May $294) | $420 → not shown |
| Biarritz, France | $50 → $85 (Feb $64 to Aug $168) | $130 → $165 (Feb $137 to May $201) | $300 → not shown |
| Bilbao, Spain | $60 → $130 (Feb $93 to May $163) | $130 → $160 (Feb $108 to May $236) | $350 → $210 (Feb $148 to May $302) [4 hotels] |
| Bishkek, Kyrgyzstan | $15 → $60 (Feb $60 to May $65) | $45 → $95 (Feb $87 to May $104) | $180 → $155 (Feb $135 to May $181) |
| Bissau, Guinea-Bissau | $30 → – | $75 → Typical price $75 (Aug $70 to May $93) (Google) | $200 → – |
| Blantyre, Malawi | $20 → $140 (Feb $136 to May $141) | $90 → not shown | $160 → not shown |
| Bodrum, Turkey | $35 → $75 (Feb $50 to May $99) | $100 → $105 (Feb $67 to May $142) | $340 → $740 (May $532 to Aug $946) |
| Bogotá, Colombia | $20 → $50 (May $47 to Feb $49) | $90 → $85 (Feb $82 to May $86) | $220 → $175 (Feb $173 to May $176) |
| Bologna, Italy | $70 → $140 (Feb $135 to May $144) | $130 → $215 (Feb $182 to May $286) | $300 → not shown |
| Bonn, Germany | $65 → $110 (Feb $104 to May $110) | $110 → $135 (Feb $120 to May $137) | $250 → not shown |
| Boracay, Philippines | $15 → $35 (Feb $34 to May $37) | $90 → $80 (Feb $66 to Nov $88) | $315 → $120 (Aug $106 to Feb $145) |
| Bordeaux, France | $75 → $95 (Feb $75 to May $117) | $140 → $150 (Feb $126 to May $183) | $350 → $335 (Feb $285 to May $459) |
| Boston, United States | $120 → $275 (Feb $162 to May $337) | $260 → $470 (Feb $251 to May $602) | $550 → $990 (Feb $576 to May $1474) |
| Brades, Montserrat | $80 → – | $130 → no hotel price (too few listed online) | $180 → – |
| Brasília, Brazil | $30 → $45 (May $43 to Feb $53) [3 hotels] | $70 → $90 (Feb $84 to May $123) | $180 → not shown |
| Bratislava, Slovakia | $45 → $125 (Feb $118 to May $136) [3 hotels] | $95 → $155 (Feb $133 to May $180) | $220 → not shown |
| Brazzaville, Republic of the Congo | $40 → $165 (May $157 to Feb $169) [4 hotels] | $85 → $200 (Aug $177 to May $215) | $300 → not shown |
| Brașov, Romania | $20 → not shown | $65 → $105 (Feb $105 to May $106) | $150 → not shown |
| Bremen, Germany | $60 → $90 (May $88 to Feb $131) | $110 → $130 (May $130 to Feb $166) | $240 → not shown |
| Bridgetown, Barbados | $90 → not shown | $200 → $310 (Aug $283 to Feb $398) | $650 → not shown |
| Brighton, United Kingdom | $60 → $115 (Feb $89 to May $148) | $120 → $195 (Feb $174 to May $247) | $280 → not shown |
| Brisbane, Australia | $35 → $80 (Aug $78 to May $83) | $140 → $190 (Feb $166 to May $252) | $250 → $270 (Aug $266 to May $379) |
| Bristol, United Kingdom | $70 → $145 (Feb $134 to May $147) | $130 → $180 (Feb $142 to May $199) | $300 → not shown |
| Brno, Czechia | $35 → not shown | $80 → $140 (Feb $121 to May $160) | $180 → not shown |
| Brugge, Belgium | $60 → $135 (Feb $95 to May $177) | $140 → $220 (Feb $199 to May $220) | $280 → not shown |
| Brussels, Belgium | $80 → $125 (Feb $123 to Aug $133) | $130 → $160 (Feb $140 to May $189) | $320 → $245 (Feb $231 to May $281) |
| Bucharest, Romania | $30 → $55 (Feb $56 to May $58) | $70 → $115 (Feb $107 to May $128) | $180 → $200 (Feb $171 to May $223) |
| Budapest, Hungary | $45 → $115 (Feb $76 to May $154) | $90 → $150 (Feb $105 to May $169) | $280 → $345 (Feb $267 to May $417) |
| Buenos Aires, Argentina | $40 → $65 (Feb $53 to May $78) | $90 → $155 (Feb $143 to May $159) | $250 → $325 (Feb $324 to May $337) |
| Bujumbura, Burundi | $20 → – | $70 → Typical price $95 (Feb $95 to Feb $95) (Agoda) | $180 → – |
| Bukhara, Uzbekistan | $18 → $40 (May $40 to Feb $43) | $42 → $60 (Feb $54 to May $73) | $95 → not shown |
| Bulawayo, Zimbabwe | $25 → not shown | $60 → $85 (Aug $83 to May $96) | $130 → not shown |
| Bursa, Türkiye | $22 → $60 (Aug $36 to May $64) | $55 → $80 (Feb $75 to May $81) | $120 → $125 (Nov $106 to Feb $127) |
| Busan, South Korea | $40 → $65 (Feb $56 to Aug $71) | $80 → $110 (Feb $86 to Aug $129) | $220 → $250 (Feb $229 to May $267) |
| Cabo Frio, Brazil | $30 → $65 (May $52 to Feb $80) | $70 → $100 (May $78 to Feb $146) | $160 → not shown |
| Cadiz, Spain | $35 → $75 (Feb $73 to May $91) | $90 → $170 (Feb $143 to May $173) | $220 → not shown |
| Cagliari, Italy | $45 → not shown | $120 → $125 (Feb $108 to May $143) | $240 → not shown |
| Cairns, Australia | $40 → not shown | $130 → $140 (Feb $127 to Aug $181) | $280 → $230 (Feb $164 to Aug $286) |
| Cairo, Egypt | $30 → $50 (May $51 to Feb $52) | $70 → $85 (Feb $76 to Aug $90) | $180 → $180 (Nov $175 to May $259) |
| Calabar, Nigeria | $25 → not shown | $70 → $125 (Feb $125 to Nov $136) | $150 → not shown |
| Calgary, Canada | $75 → $95 (Feb $71 to Aug $147) | $140 → $185 (Feb $174 to May $238) | $320 → not shown |
| Cali, Colombia | $18 → $55 (May $54 to Feb $55) | $55 → $80 (May $82 to Feb $82) | $130 → $110 (May $105 to Feb $110) |
| Cambridge, United Kingdom | $55 → $120 (Feb $122 to May $122) | $140 → $265 (Feb $230 to Aug $313) | $320 → not shown |
| Campeche, Mexico | $25 → not shown | $60 → $80 (Feb $82 to Feb $82) | $150 → not shown |
| Cancún, Mexico | $55 → $45 (Feb $45 to Feb $45) | $120 → $75 (Feb $71 to May $77) | $350 → $585 (May $575 to Feb $714) |
| Cap-Haïtien, Haiti | $30 → – | $70 → Typical price $130 (May $120 to Feb $134) (Google) | $150 → – |
| Cape Coast, Ghana | $20 → – | $45 → Typical price $70 (Feb $69 to Feb $69) (Agoda) | $100 → – |
| Cape Town, South Africa | $40 → $90 (May $75 to Aug $90) | $90 → $185 (Feb $183 to May $192) | $250 → $620 (Feb $604 to May $619) |
| Capri, Italy | $90 → not shown | $220 → $390 (May $272 to Aug $462) | $625 → not shown |
| Caracas, Venezuela | $20 → not shown | $75 → $60 (May $59 to Feb $74) | $200 → $295 (May $279 to Feb $306) |
| Carcassonne, France | $35 → $70 (Feb $63 to May $76) | $85 → $100 (Feb $87 to May $120) | $190 → not shown |
| Cardiff, United Kingdom | $55 → $115 (Feb $117 to May $202) | $120 → $325 (Nov $264 to Aug $383) | $220 → not shown |
| Cartagena, Colombia | $25 → $85 (May $82 to Feb $87) | $110 → $130 (May $129 to Feb $135) | $350 → $325 (May $312 to Feb $342) |
| Casablanca, Morocco | $25 → $50 (May $50 to Feb $51) | $75 → $75 (Feb $72 to May $77) | $200 → $210 (Feb $195 to May $229) |
| Castries, Saint Lucia | $60 → not shown | $180 → $390 (May $303 to Aug $404) | $500 → not shown |
| Catania, Italy | $35 → $75 (Feb $73 to May $82) | $80 → $135 (Feb $124 to May $141) | $150 → not shown |
| Cayenne, French Guiana | $60 → not shown | $110 → $135 (Feb $136 to May $137) | $180 → not shown |
| Cebu City, Philippines | $25 → $25 (Feb $23 to May $26) | $70 → $35 (Feb $32 to Nov $38) | $200 → $140 (Feb $124 to Nov $163) |
| Chamonix-Mont-Blanc, France | $50 → $155 (May $100 to Feb $189) | $130 → $230 (May $161 to Feb $332) | $315 → not shown |
| Chaozhou, China | $20 → not shown | $40 → $70 (May $65 to Feb $82) | $130 → not shown |
| Charleston, United States | $110 → $155 (Feb $138 to May $206) | $220 → $530 (Feb $479 to May $587) | $450 → $890 (Feb $755 to May $1017) [3 hotels] |
| Charlotte Amalie, U.S. Virgin Islands | $110 → $235 (May $234 to Feb $238) | $220 → $405 (May $372 to Feb $468) | $500 → not shown |
| Charlottetown, Canada | $80 → not shown | $130 → $160 (Feb $159 to May $175) | $265 → not shown |
| Chefchaouen, Morocco | $18 → $40 (May $39 to Feb $40) | $45 → $95 (Feb $96 to May $97) | $110 → not shown |
| Chengde, China | $22 → not shown | $70 → $55 (Feb $40 to Aug $91) | $110 → not shown |
| Chengdu, China | $20 → $30 (Feb $31 to Feb $31) | $60 → $55 (Feb $56 to May $58) | $180 → $105 (May $105 to Feb $106) |
| Chennai, India | $15 → $25 (Feb $24 to May $25) | $45 → $50 (Feb $42 to Nov $53) | $120 → $150 (Aug $138 to Feb $186) |
| Chetumal, Mexico | $25 → not shown | $55 → $75 (Feb $73 to Feb $73) | $120 → not shown |
| Chiang Mai, Thailand | $15 → $26 (May $24 to Nov $30) | $35 → $55 (May $43 to Nov $65) | $140 → $185 (May $144 to Nov $277) |
| Chiang Rai, Thailand | $15 → $23 (May $23 to Feb $24) | $40 → $40 (May $34 to Nov $46) | $110 → $95 (May $70 to Feb $114) |
| Chicago, United States | $90 → $290 (Feb $143 to May $410) | $200 → $370 (Feb $164 to May $490) | $400 → $915 (Feb $566 to May $1021) |
| Chios, Greece | $40 → not shown | $80 → $110 (Feb $110 to May $154) [3 hotels] | $160 → not shown |
| Chittagong, Bangladesh | $15 → not shown | $55 → $60 (Feb $60 to May $62) | $120 → not shown |
| Chișinău, Moldova | $20 → $60 (May $58 to Feb $60) [3 hotels] | $60 → $135 (Feb $130 to May $139) | $150 → $185 (Aug $182 to May $188) |
| Chongqing, China | $20 → $30 (Feb $32 to Feb $32) | $55 → $50 (May $48 to Feb $49) | $180 → $105 (Feb $98 to May $110) |
| Christchurch, New Zealand | $60 → $105 (May $82 to Feb $130) | $130 → $135 (Aug $106 to Feb $207) | $300 → $205 (May $159 to Feb $300) |
| Cienfuegos, Cuba | $20 → – | $45 → no hotel price (too few listed online) | $120 → – |
| Cinque Terre, Italy | $55 → not shown | $130 → $180 (Feb $126 to Aug $212) | $290 → not shown |
| Cluj-Napoca, Romania | $35 → not shown | $75 → $90 (May $90 to Feb $91) | $180 → $145 (Feb $137 to May $156) [3 hotels] |
| Cochin, India | $20 → $22 (May $21 to Feb $23) | $55 → $50 (Feb $41 to Nov $54) | $150 → $115 (Aug $101 to Nov $140) |
| Cockburn Town, Turks and Caicos Islands | $110 → – | $180 → no hotel price (too few listed online) | $350 → – |
| Coimbra, Portugal | $30 → $90 (Feb $72 to May $102) | $70 → $140 (Feb $101 to May $146) | $180 → not shown |
| Colmar, France | $40 → $70 (Feb $67 to May $92) | $95 → $135 (Feb $115 to May $170) | $210 → not shown |
| Cologne, Germany | $65 → $130 (Feb $126 to May $129) | $115 → $160 (Feb $154 to May $174) | $270 → not shown |
| Colombo, Sri Lanka | $15 → $40 (Feb $39 to May $42) | $70 → $75 (Feb $62 to Nov $92) | $300 → $170 (Nov $143 to Feb $175) |
| Conakry, Guinea | $25 → not shown | $70 → $140 (Feb $126 to Aug $147) | $150 → not shown |
| Constantine, Algeria | $25 → not shown | $60 → $95 (Feb $90 to May $94) [3 hotels] | $120 → not shown |
| Constanța, Romania | $30 → not shown | $55 → $90 (Feb $75 to May $104) | $130 → not shown |
| Copenhagen, Denmark | $100 → $115 (Feb $85 to May $152) | $180 → $270 (Feb $166 to May $372) | $400 → $395 (Feb $270 to May $574) |
| Corfu, Greece | $40 → $110 (Feb $95 to May $122) | $110 → $210 (Feb $145 to May $269) | $220 → not shown |
| Cork, Ireland | $70 → not shown | $150 → $215 (Feb $178 to May $244) | $300 → not shown |
| Coron, Philippines | $15 → $24 (Feb $21 to Nov $25) | $45 → $40 (Aug $35 to Nov $48) | $250 → not shown |
| Cortina d'Ampezzo, Italy | $70 → not shown | $180 → $310 (Nov $140 to Feb $507) | $455 → not shown |
| Cotonou, Benin | $25 → $45 (Feb $45 to May $47) [3 hotels] | $75 → $115 (May $104 to Aug $124) | $300 → not shown |
| Cox's Bazar, Bangladesh | $12 → $30 (Feb $31 to Feb $31) | $40 → $35 (May $36 to Feb $38) | $110 → not shown |
| Cuenca, Ecuador | $25 → $65 (Feb $63 to Feb $63) [3 hotels] | $65 → $75 (Feb $72 to May $81) | $130 → $145 (Feb $140 to Aug $169) |
| Cuiabá, Brazil | $25 → $45 (Feb $44 to May $48) | $45 → $75 (Feb $72 to May $73) | $128 → not shown |
| Cusco, Peru | $20 → $50 (Feb $47 to May $57) | $70 → $95 (Feb $85 to May $109) | $200 → $305 (Feb $258 to May $354) |
| Cyangugu, Rwanda | $20 → – | $55 → no hotel price (too few listed online) | $120 → – |
| Córdoba, Spain | $40 → $100 (Feb $80 to May $124) | $95 → $145 (Feb $106 to May $245) | $160 → not shown |
| Da Lat, Vietnam | $12 → $22 (Feb $22 to Aug $25) | $35 → $50 (Feb $42 to Aug $62) | $120 → $100 (Feb $76 to Nov $114) |
| Da Nang, Vietnam | $15 → $26 (Feb $22 to Aug $35) | $40 → $65 (Feb $54 to Aug $82) | $120 → $95 (Feb $84 to Aug $123) |
| Dahab, Egypt | $12 → $45 (Feb $47 to May $48) | $40 → $85 (Feb $85 to May $92) | $110 → not shown |
| Dakar, Senegal | $30 → $80 (Feb $76 to May $88) | $90 → $165 (Feb $167 to Feb $167) | $220 → not shown |
| Dali, China | $15 → not shown | $45 → $65 (Feb $62 to May $64) | $130 → not shown |
| Dallas, United States | $80 → $155 (Feb $144 to May $172) | $180 → $290 (Feb $257 to May $318) | $400 → $525 (Feb $421 to May $590) |
| Damascus, Syria | $25 → – | $75 → no hotel price (too few listed online) | $220 → – |
| Dar es Salaam, Tanzania | $15 → $55 (Feb $57 to Feb $57) | $80 → $85 (Feb $86 to May $92) | $280 → $225 (May $223 to Feb $226) [3 hotels] |
| Darwin, Australia | $40 → not shown | $150 → $145 (Feb $102 to May $193) | $280 → not shown |
| Datong, China | $20 → – | $45 → Typical price $65 (Feb $42 to Aug $103) (Agoda) | $90 → – |
| Davao, Philippines | $20 → $22 (Feb $21 to Nov $22) | $55 → $40 (Nov $36 to Feb $45) | $130 → not shown |
| Delhi, India | $25 → $21 (Feb $20 to May $22) | $70 → $45 (Feb $44 to Aug $48) | $250 → $325 (May $213 to Feb $501) |
| Denizli, Türkiye | $25 → $55 (Nov $50 to Aug $59) | $45 → $90 (Nov $81 to Aug $107) | $120 → $165 (Feb $147 to May $181) [3 hotels] |
| Denpasar, Indonesia | $25 → $25 (Feb $22 to Aug $32) | $60 → $65 (Feb $57 to Aug $75) | $180 → $225 (Nov $178 to Aug $313) |
| Denver, United States | $90 → $105 (Nov $84 to May $139) | $185 → $255 (Feb $228 to May $284) | $350 → not shown |
| Detroit, United States | $80 → $110 (Feb $100 to May $108) | $140 → $345 (May $345 to Feb $358) | $280 → not shown |
| Dhaka, Bangladesh | $20 → $19 (Feb $19 to May $20) | $70 → $60 (Feb $55 to May $65) | $180 → $125 (Feb $112 to Aug $140) |
| Dijon, France | $50 → $85 (Feb $78 to May $86) | $110 → $130 (Feb $124 to May $137) | $300 → not shown |
| Dili, Timor-Leste | $20 → not shown | $70 → $100 (Feb $100 to May $107) | $150 → not shown |
| Djanet, Algeria | $12 → – | $30 → no hotel price (too few listed online) | $80 → – |
| Djibouti City, Djibouti | $30 → not shown | $90 → $155 (Aug $150 to May $162) | $260 → not shown |
| Doha, Qatar | $80 → $65 (Feb $67 to Feb $67) [4 hotels] | $150 → $85 (Feb $74 to May $120) | $400 → $175 (Feb $150 to Nov $226) |
| Douala, Cameroon | $30 → $45 (Feb $44 to May $44) | $75 → $135 (Feb $132 to May $134) | $250 → not shown |
| Dresden, Germany | $45 → $90 (Feb $85 to May $127) | $100 → $135 (Feb $102 to May $178) | $250 → $175 (Feb $143 to May $230) [4 hotels] |
| Dubai, UAE | $50 → $45 (Aug $41 to Feb $53) | $120 → $70 (Aug $66 to Nov $153) | $350 → $375 (Aug $330 to Nov $617) |
| Dublin, Ireland | $90 → $190 (Feb $148 to May $246) | $160 → $235 (Feb $160 to May $311) | $350 → $720 (Feb $396 to Aug $808) |
| Dubrovnik, Croatia | $50 → not shown | $160 → $220 (Feb $81 to Aug $272) | $420 → $510 (Nov $152 to Aug $600) |
| Dunedin, New Zealand | $70 → $95 (May $92 to Feb $94) | $120 → $120 (Aug $102 to Feb $184) | $280 → not shown |
| Durban, South Africa | $30 → $50 (Feb $48 to May $56) | $80 → $110 (Feb $94 to Aug $132) | $180 → not shown |
| Durham, United Kingdom | $70 → $110 (Feb $100 to May $132) [4 hotels] | $135 → $165 (Feb $158 to May $206) | $348 → not shown |
| Durrës, Albania | $25 → $65 (Feb $47 to May $84) | $70 → $95 (Feb $86 to May $100) | $160 → $135 (Feb $112 to May $159) |
| Dushanbe, Tajikistan | $15 → not shown | $55 → $85 (Feb $83 to May $87) | $180 → $155 (Feb $136 to May $162) |
| Düsseldorf, Germany | $65 → $125 (Aug $102 to Nov $261) | $130 → $185 (Feb $153 to May $209) | $380 → not shown |
| Edinburgh, United Kingdom | $80 → $190 (Feb $117 to May $263) | $160 → $305 (Feb $175 to May $445) | $400 → $465 (Feb $263 to May $668) |
| Edirne, Türkiye | $20 → $65 (Feb $53 to May $80) | $40 → $90 (Feb $79 to May $103) | $130 → not shown |
| Edmonton, Canada | $70 → $90 (Nov $85 to Aug $106) | $130 → $200 (Aug $165 to May $252) | $300 → not shown |
| Eilat, Israel | $60 → $60 (Feb $52 to May $76) | $160 → $85 (Feb $79 to May $102) | $300 → $235 (Feb $212 to May $315) |
| El Calafate, Argentina | $35 → $70 (May $57 to Feb $91) | $90 → $215 (May $141 to Feb $283) | $240 → not shown |
| El Chaltén, Argentina | $25 → – | $75 → Typical price $140 (May $121 to Feb $160) (Google) | $200 → – |
| El Nido, Philippines | $15 → $45 (May $40 to Feb $45) | $65 → $105 (May $105 to Nov $109) | $315 → $240 (Nov $226 to Feb $392) |
| Encarnación, Paraguay | $22 → not shown | $55 → $85 (May $83 to Feb $97) [3 hotels] | $120 → not shown |
| Ensenada, Mexico | $35 → not shown | $85 → $130 (Feb $126 to May $133) | $220 → not shown |
| Enshi, China | $15 → – | $35 → no hotel price (too few listed online) | $102 → – |
| Erbil, Iraq | $25 → not shown | $70 → $105 (Feb $104 to Feb $104) | $160 → $145 (Feb $144 to Feb $144) |
| Erfurt, Germany | $55 → $105 (Feb $94 to May $118) | $95 → $145 (Feb $120 to May $185) | $210 → not shown |
| Essaouira, Morocco | $25 → $60 (May $59 to Feb $64) | $60 → $80 (May $77 to Aug $84) | $180 → not shown |
| Faro, Portugal | $45 → $80 (Feb $66 to May $98) | $95 → $115 (Feb $100 to May $139) | $220 → $295 (Feb $242 to May $364) |
| Fenghuang, China | $15 → – | $45 → Typical price $60 (Feb $57 to May $60) (Agoda) | $120 → – |
| Fethiye, Türkiye | $25 → $85 (Feb $84 to May $91) | $65 → $130 (Feb $114 to Aug $259) | $245 → not shown |
| Florence, Italy | $70 → $140 (Feb $111 to May $228) | $130 → $185 (Feb $159 to May $357) | $320 → $640 (Feb $402 to May $954) |
| Flores, Guatemala | $12 → $70 (May $63 to Feb $78) | $45 → $120 (May $117 to Feb $130) | $120 → not shown |
| Florianópolis, Brazil | $30 → $60 (May $52 to Feb $76) | $70 → $95 (May $75 to Feb $124) | $200 → not shown |
| Fort-de-France, Martinique | $70 → not shown | $120 → $225 (May $191 to Feb $256) | $260 → not shown |
| Fortaleza, Brazil | $22 → $40 (Feb $40 to May $40) | $55 → $85 (May $83 to Feb $84) | $180 → not shown |
| Foz do Iguaçu, Brazil | $22 → $65 (May $60 to Feb $67) | $60 → $75 (May $74 to Feb $77) | $220 → $260 (Feb $218 to May $289) |
| Frankfurt am Main, Germany | $80 → $75 (Feb $69 to May $78) | $140 → $95 (Aug $92 to May $124) | $350 → $265 (Feb $252 to May $263) |
| Freetown, Sierra Leone | $25 → not shown | $90 → $185 (Feb $184 to Feb $184) | $180 → not shown |
| Freiburg, Germany | $60 → $135 (Feb $125 to May $142) | $120 → $180 (Feb $153 to May $234) | $210 → not shown |
| Fukuoka, Japan | $45 → $75 (Feb $73 to May $111) | $90 → $135 (Feb $112 to Nov $183) | $250 → $325 (May $294 to Feb $457) |
| Funafuti, Tuvalu | $45 → – | $80 → no hotel price (too few listed online) | $180 → – |
| Funchal, Portugal | $60 → $105 (Feb $104 to May $109) | $120 → $180 (Feb $154 to May $212) | $300 → $310 (Feb $274 to May $343) |
| Fès, Morocco | $20 → $40 (Feb $38 to May $39) | $70 → $95 (Feb $90 to May $101) | $180 → $250 (Feb $218 to May $272) |
| Gaborone, Botswana | $25 → $65 (Feb $64 to May $68) | $95 → $125 (Feb $122 to Aug $147) | $180 → not shown |
| Galle, Sri Lanka | $20 → $50 (May $52 to Feb $55) | $70 → $90 (May $74 to Feb $115) | $200 → $335 (May $230 to Feb $353) |
| Garmisch-Partenkirchen, Germany | $60 → $190 (Feb $170 to May $191) [3 hotels] | $120 → $270 (May $269 to Feb $269) | $325 → not shown |
| Gaziantep, Türkiye | $20 → $70 (Feb $64 to May $74) | $45 → $80 (Feb $72 to Nov $87) | $120 → $135 (Feb $111 to Nov $144) |
| Gdańsk, Poland | $35 → $80 (Feb $72 to May $91) | $90 → $115 (Feb $87 to May $151) | $200 → $200 (Feb $135 to May $238) |
| Geneva, Switzerland | $120 → $115 (Aug $115 to May $123) | $260 → $220 (Feb $199 to May $256) | $550 → $850 (Feb $713 to May $1025) |
| Genoa, Italy | $55 → $80 (Feb $67 to May $102) | $110 → $135 (Feb $115 to May $167) | $300 → $300 (Feb $186 to May $330) |
| Gent, Belgium | $70 → $195 (Feb $171 to May $218) | $130 → $245 (Feb $220 to May $273) | $220 → not shown |
| George Town, Malaysia | $18 → $35 (Feb $32 to Aug $39) | $45 → $70 (Feb $54 to Aug $77) | $220 → $140 (Feb $137 to Aug $143) |
| Georgetown, Guyana | $45 → not shown | $90 → $270 (May $258 to Feb $276) | $220 → not shown |
| Ghardaïa, Algeria | $15 → – | $35 → no hotel price (too few listed online) | $100 → – |
| Gibraltar, Gibraltar | $95 → not shown | $150 → $185 (Feb $180 to May $184) | $260 → not shown |
| Gilgit, Pakistan | $12 → $22 (Feb $22 to May $22) | $30 → $60 (Feb $54 to May $59) | $85 → not shown |
| Girona, Spain | $35 → $120 (Feb $88 to May $137) | $95 → $160 (Feb $138 to May $208) | $205 → not shown |
| Gisenyi, Rwanda | $20 → – | $55 → Typical price $85 (Feb $84 to Feb $84) (Agoda) | $150 → – |
| Glasgow, United Kingdom | $55 → $155 (Feb $120 to May $248) | $140 → $200 (Feb $121 to May $289) | $280 → $255 (Feb $215 to May $470) [3 hotels] |
| Gold Coast, Australia | $60 → not shown | $150 → $175 (Feb $153 to Nov $182) | $400 → $280 (May $269 to Aug $412) |
| Goma, DR Congo | $15 → – | $70 → Typical price $70 (Feb $72 to Feb $72) (Agoda) | $180 → – |
| Gondar, Ethiopia | $18 → – | $45 → no hotel price (too few listed online) | $80 → – |
| Gothenburg, Sweden | $80 → $115 (Feb $110 to May $201) [4 hotels] | $140 → $160 (Feb $122 to May $294) | $300 → not shown |
| Granada, Spain | $45 → $65 (Feb $51 to May $81) | $110 → $150 (Feb $120 to May $162) | $280 → $410 (Feb $294 to May $519) |
| Grenoble, France | $60 → $70 (Aug $68 to Nov $73) | $110 → $110 (Aug $109 to Nov $136) | $200 → not shown |
| Guadalajara, Mexico | $25 → $75 (Feb $66 to May $76) | $70 → $110 (Feb $103 to May $117) | $150 → $160 (Aug $158 to May $166) |
| Guangzhou, China | $30 → $30 (Feb $30 to May $33) | $70 → $70 (Aug $62 to May $71) | $200 → $120 (Feb $118 to May $143) |
| Guarujá, Brazil | $35 → $70 (May $60 to Feb $72) | $90 → $105 (May $95 to Feb $111) | $300 → not shown |
| Guatemala City, Guatemala | $20 → $115 (Feb $109 to May $113) | $70 → $135 (May $133 to Feb $134) | $200 → $200 (May $199 to Feb $214) [4 hotels] |
| Guayaquil, Ecuador | $25 → $40 (Feb $38 to May $43) | $70 → $85 (Feb $83 to Feb $83) | $150 → $120 (May $120 to Feb $126) |
| Guilin, China | $20 → not shown | $55 → $45 (Feb $46 to May $48) | $150 → not shown |
| Gustavia, Saint-Barthélemy | $250 → not shown | $600 → not shown | $1500 → $1065 (May $1064 to Feb $2111) |
| Gyeongju, South Korea | $30 → $100 (Feb $81 to May $100) | $90 → $120 (Feb $94 to Aug $150) | $200 → not shown |
| Göreme, Turkey | $25 → $95 (Feb $71 to May $130) | $90 → $135 (Feb $75 to May $159) | $275 → $185 (Feb $169 to May $206) |
| Haifa, Israel | $35 → $160 (Feb $155 to May $164) | $110 → $190 (May $176 to Nov $194) | $220 → not shown |
| Hakodate, Japan | $45 → $75 (Feb $72 to May $73) | $110 → $110 (Feb $93 to Aug $133) | $260 → not shown |
| Halifax, Canada | $90 → $155 (Feb $129 to May $177) | $150 → $245 (Feb $149 to May $363) | $280 → not shown |
| Hamadan, Iran | $15 → – | $35 → no hotel price (too few listed online) | $85 → – |
| Hamburg, Germany | $70 → $115 (Feb $98 to May $153) | $130 → $155 (Feb $137 to May $199) | $220 → $280 (Feb $267 to May $315) |
| Hamilton, Bermuda | $200 → not shown | $400 → $690 (Feb $569 to May $916) | $700 → not shown |
| Hangzhou, China | $30 → $30 (Feb $27 to May $36) | $90 → $60 (Feb $53 to May $68) | $220 → $150 (Feb $130 to May $173) |
| Hanoi, Vietnam | $18 → $35 (May $36 to Feb $36) | $55 → $90 (May $72 to Nov $125) | $200 → $155 (May $118 to Nov $216) |
| Harar, Ethiopia | $14 → – | $30 → no hotel price (too few listed online) | $90 → – |
| Harare, Zimbabwe | $35 → not shown | $90 → $165 (Aug $113 to Nov $211) | $220 → not shown |
| Harbin, China | $20 → $45 (May $34 to Feb $55) | $55 → $80 (May $58 to Feb $103) | $140 → not shown |
| Havana, Cuba | $25 → – | $90 → no hotel price (too few listed online) | $200 → – |
| Hebron, Palestine | $18 → – | $40 → no hotel price (too few listed online) | $90 → – |
| Heidelberg, Germany | $75 → $130 (Feb $114 to May $147) | $140 → $145 (Feb $119 to May $207) | $300 → not shown |
| Helsinki, Finland | $90 → $120 (Feb $99 to May $138) [4 hotels] | $150 → $140 (Feb $122 to May $165) | $350 → $255 (Feb $217 to Aug $293) |
| Heraklion, Greece | $50 → $70 (Feb $59 to May $84) [3 hotels] | $100 → $110 (Feb $81 to May $136) | $250 → $185 (Feb $145 to May $226) |
| Himeji, Japan | $40 → not shown | $90 → $85 (Feb $70 to Aug $102) | $180 → not shown |
| Hirosaki, Japan | $30 → not shown | $70 → $65 (Feb $57 to May $72) | $150 → not shown |
| Hiroshima, Japan | $45 → $65 (Feb $58 to Aug $64) | $110 → $100 (Feb $87 to May $109) | $250 → not shown |
| Ho Chi Minh City, Vietnam | $20 → $35 (Feb $29 to Nov $40) | $55 → $80 (May $67 to Nov $104) | $200 → $190 (May $172 to Nov $224) |
| Hobart, Australia | $80 → $110 (May $108 to Feb $124) | $170 → $155 (Aug $129 to Feb $197) | $380 → $265 (Aug $256 to Feb $364) |
| Hoi An, Vietnam | $18 → $30 (May $28 to Aug $31) | $55 → $60 (May $50 to Aug $68) | $155 → $115 (Feb $101 to Nov $149) |
| Hong Kong, China (SAR) | $60 → $55 (Nov $56 to Feb $56) | $150 → $140 (Feb $121 to Nov $201) | $350 → $270 (Aug $259 to Nov $396) |
| Honiara, Solomon Islands | $70 → not shown | $130 → $155 (Feb $152 to May $161) [3 hotels] | $250 → not shown |
| Honolulu, United States | $150 → $185 (Feb $147 to Aug $212) | $250 → $245 (Feb $233 to Aug $285) | $550 → $715 (May $640 to Aug $772) |
| Houmt El Souk, Tunisia | $25 → not shown | $60 → $90 (Feb $73 to May $107) | $150 → not shown |
| Houston, United States | $70 → $100 (Feb $98 to May $100) | $155 → $205 (Aug $186 to Feb $228) | $320 → $650 (Feb $538 to Aug $670) |
| Hua Hin, Thailand | $20 → $24 (May $22 to Aug $25) | $55 → $40 (May $36 to Nov $53) | $195 → $200 (May $164 to Feb $214) |
| Hualien City, Taiwan | $25 → $35 (Feb $35 to Feb $35) | $90 → $60 (Feb $58 to May $59) | $240 → not shown |
| Huangshan, China | $18 → – | $50 → Typical price $65 (Nov $59 to May $76) (Agoda) | $135 → – |
| Hurghada, Egypt | $25 → $75 (Feb $62 to May $104) [3 hotels] | $75 → $90 (Feb $81 to May $98) | $195 → $225 (Feb $191 to May $265) |
| Huế, Vietnam | $12 → $22 (Feb $20 to Aug $26) | $35 → $40 (Feb $37 to Nov $60) | $100 → $95 (May $86 to Aug $100) |
| Hyderabad, India | $15 → $12 (Feb $10 to May $15) | $45 → $27 (Feb $24 to Aug $29) | $120 → $290 (Aug $283 to Feb $342) |
| Hạ Long, Vietnam | $15 → $24 (Feb $20 to May $27) | $45 → $35 (Feb $28 to Aug $44) | $130 → $380 (Feb $289 to Aug $420) |
| Ibadan, Nigeria | $18 → $40 (Feb $38 to Aug $40) | $55 → $100 (Nov $95 to Feb $112) | $130 → not shown |
| Ibiza, Spain | $45 → $85 (Feb $75 to May $106) | $140 → $185 (Feb $141 to May $322) | $400 → $610 (May $470 to Aug $796) |
| Ica, Peru | $15 → not shown | $45 → $85 (May $84 to Feb $85) | $130 → not shown |
| Inhambane, Mozambique | $25 → not shown | $60 → $150 (Aug $127 to Feb $156) | $150 → not shown |
| Innsbruck, Austria | $60 → $160 (Aug $138 to May $162) | $140 → $215 (Feb $208 to May $217) | $260 → not shown |
| Inverness, United Kingdom | $55 → $180 (Feb $129 to May $232) | $110 → $285 (Feb $107 to May $482) | $215 → $385 (Feb $261 to May $511) [3 hotels] |
| Iquitos, Peru | $18 → not shown | $55 → $65 (Feb $66 to May $68) | $110 → not shown |
| Irkutsk, Russia | $25 → $35 (May $32 to Feb $35) | $55 → $65 (Feb $60 to Aug $66) | $130 → not shown |
| Isfahan, Iran | $20 → – | $50 → no hotel price (too few listed online) | $170 → – |
| Islamabad, Pakistan | $20 → $35 (Feb $37 to May $37) | $70 → $75 (Feb $74 to May $78) | $160 → $150 (Aug $127 to May $172) |
| Istanbul, Türkiye | $25 → $90 (Feb $64 to Aug $103) | $60 → $145 (Feb $90 to Aug $162) | $180 → $235 (Feb $176 to Aug $256) |
| İzmir, Türkiye | $20 → $70 (Feb $67 to May $71) | $55 → $135 (Feb $118 to Nov $162) | $150 → $155 (Feb $154 to May $164) |
| Jaffna, Sri Lanka | $15 → not shown | $45 → $135 (Feb $102 to Aug $163) | $120 → not shown |
| Jaipur, India | $15 → $26 (May $22 to Aug $28) | $55 → $50 (Aug $37 to Nov $56) | $140 → $180 (May $141 to Feb $274) |
| Jakarta, Indonesia | $20 → $14 (Feb $14 to May $15) | $50 → $40 (Feb $36 to Nov $42) | $150 → $170 (Feb $161 to Aug $186) |
| Jamestown, Saint Helena | $60 → – | $130 → no hotel price (too few listed online) | $200 → – |
| Jasper, Canada | $95 → not shown | $180 → $235 (Feb $186 to May $262) | $440 → not shown |
| Jeddah, Saudi Arabia | $45 → $85 (Feb $80 to May $85) | $100 → $110 (Feb $111 to May $116) | $230 → $225 (Aug $182 to May $271) |
| Jeju City, South Korea | $35 → $40 (Feb $38 to May $39) | $90 → $80 (Feb $64 to May $92) | $180 → not shown |
| Jeonju, South Korea | $30 → $55 (Nov $50 to May $67) | $70 → $90 (Feb $74 to Aug $132) | $200 → not shown |
| Jerez de la Frontera, Spain | $40 → $55 (May $54 to Feb $55) [4 hotels] | $90 → $125 (May $123 to Feb $153) | $180 → not shown |
| Jerusalem, Israel | $60 → $160 (Feb $150 to May $162) | $130 → $200 (May $193 to Feb $208) | $280 → $470 (Feb $394 to Aug $569) |
| Jianshui, China | $16 → – | $45 → no hotel price (too few listed online) | $120 → – |
| Jingdezhen, China | $18 → not shown | $45 → $60 (Feb $59 to Feb $59) | $90 → not shown |
| Jinghong, China | $15 → not shown | $40 → $80 (Feb $64 to Aug $124) | $108 → not shown |
| Jodhpur, India | $12 → $27 (May $26 to Feb $33) | $45 → $45 (May $42 to Feb $44) | $120 → not shown |
| Johannesburg, South Africa | $30 → $40 (May $38 to Feb $39) | $75 → $95 (Feb $91 to Aug $102) | $250 → $265 (Aug $262 to Feb $268) |
| Johor Bahru, Malaysia | $25 → $25 (Nov $24 to May $27) | $55 → $60 (May $53 to Nov $69) | $180 → $220 (Aug $219 to Feb $236) |
| João Pessoa, Brazil | $25 → $65 (Feb $64 to May $67) | $55 → $105 (May $98 to Feb $110) | $140 → $205 (May $196 to Feb $215) [4 hotels] |
| Juba, South Sudan | $30 → not shown | $130 → $130 (Feb $128 to Feb $128) [3 hotels] | $220 → not shown |
| Kabul, Afghanistan | $15 → – | $70 → no hotel price (too few listed online) | $180 → – |
| Kagoshima, Japan | $35 → $50 (May $43 to Nov $77) | $75 → $80 (May $68 to Aug $108) | $200 → not shown |
| Kaifeng, China | $15 → – | $45 → no hotel price (too few listed online) | $120 → – |
| Kairouan, Tunisia | $15 → – | $25 → Typical price $95 (Feb $94 to May $104) (Google) | $100 → – |
| Kalamata, Greece | $45 → $65 (Feb $62 to May $82) [3 hotels] | $85 → $125 (Feb $109 to May $142) | $170 → $150 (Feb $148 to May $206) [3 hotels] |
| Kaliningrad, Russia | $30 → not shown | $70 → $75 (Feb $68 to May $90) | $170 → not shown |
| Kamakura, Japan | $50 → $70 (Feb $71 to May $75) | $110 → $210 (May $212 to Feb $220) | $300 → not shown |
| Kampala, Uganda | $15 → $75 (Feb $76 to May $78) | $70 → $125 (Feb $125 to May $129) | $250 → not shown |
| Kanazawa, Japan | $45 → $65 (Feb $62 to May $68) | $110 → $80 (Feb $70 to May $95) | $220 → not shown |
| Kanchanaburi, Thailand | $14 → $18 (Nov $16 to May $22) | $32 → $40 (Feb $38 to Nov $54) | $95 → not shown |
| Kandy, Sri Lanka | $15 → $30 (Feb $30 to Nov $32) | $45 → $80 (May $80 to Feb $85) | $120 → $185 (Aug $179 to Nov $260) |
| Kangding, China | $20 → – | $40 → no hotel price (too few listed online) | $110 → – |
| Kano, Nigeria | $25 → not shown | $70 → $135 (Feb $134 to Aug $141) | $130 → not shown |
| Kaohsiung, Taiwan | $25 → $40 (May $42 to Feb $57) | $70 → $55 (Feb $54 to May $84) | $160 → $180 (May $172 to Feb $251) |
| Karachi, Pakistan | $20 → $28 (Feb $28 to Feb $28) | $70 → $60 (Feb $49 to May $64) | $150 → $170 (Feb $142 to Aug $195) |
| Karakol, Kyrgyzstan | $12 → not shown | $30 → $65 (May $64 to Aug $64) | $80 → not shown |
| Karbala, Iraq | $20 → – | $45 → Typical price $85 (Feb $82 to May $89) (Google) | $130 → – |
| Karimabad, Pakistan | $12 → not shown | $28 → $50 (May $48 to Feb $52) | $78 → not shown |
| Karlovy Vary, Czechia | $35 → not shown | $75 → $130 (Feb $116 to May $153) | $250 → $260 (Feb $256 to May $297) |
| Kashan, Iran | $20 → – | $45 → no hotel price (too few listed online) | $125 → – |
| Kashgar, China | $15 → – | $40 → no hotel price (too few listed online) | $90 → – |
| Kathmandu, Nepal | $12 → $21 (Feb $20 to May $21) | $45 → $60 (Feb $46 to Nov $66) | $220 → $120 (Feb $121 to May $122) |
| Kayseri, Türkiye | $20 → $80 (Feb $78 to Feb $78) | $50 → $90 (Feb $84 to Nov $102) | $110 → $160 (May $137 to Feb $162) [3 hotels] |
| Kazan, Russia | $25 → not shown | $60 → $90 (Feb $80 to May $107) | $160 → not shown |
| Kaş, Türkiye | $22 → not shown | $55 → $215 (Feb $111 to Aug $369) | $225 → not shown |
| Kelowna, Canada | $90 → not shown | $190 → $140 (Feb $109 to Aug $224) | $350 → not shown |
| Kerman, Iran | $15 → – | $40 → no hotel price (too few listed online) | $90 → – |
| Kermanshah, Iran | $12 → – | $40 → no hotel price (too few listed online) | $80 → – |
| Khartoum, Sudan | $35 → – | $90 → no hotel price (too few listed online) | $220 → – |
| Kigali, Rwanda | $25 → $55 (Feb $53 to May $54) | $75 → $95 (Feb $92 to May $93) | $250 → $235 (Feb $236 to May $238) |
| Kingston, Jamaica | $50 → not shown | $130 → $230 (Feb $229 to May $232) | $250 → not shown |
| Kingstown, Saint Vincent and the Grenadines | $65 → not shown | $120 → $150 (May $146 to Aug $157) | $280 → not shown |
| Kinshasa, Democratic Republic of the Congo | $45 → $145 (May $141 to Feb $153) | $150 → $215 (Feb $210 to May $215) | $300 → not shown |
| Klaipėda, Lithuania | $35 → not shown | $75 → $115 (Feb $94 to May $129) | $160 → not shown |
| Knysna, South Africa | $25 → not shown | $70 → $135 (Feb $132 to May $134) | $185 → $290 (May $288 to Aug $298) |
| Ko Samui, Thailand | $25 → $45 (May $35 to Feb $48) | $65 → $105 (May $77 to Aug $131) | $240 → $355 (May $233 to Aug $501) |
| Kobe, Japan | $45 → not shown | $110 → $110 (Feb $97 to May $121) | $280 → $235 (Aug $181 to May $285) |
| Koblenz, Germany | $55 → not shown | $95 → $125 (Feb $105 to May $161) | $250 → not shown |
| Kolkata, India | $18 → $16 (May $16 to Feb $17) | $45 → $29 (Feb $27 to Nov $38) | $130 → $160 (Aug $129 to Feb $180) |
| Konstanz, Germany | $60 → not shown | $115 → $110 (Feb $109 to May $172) | $265 → not shown |
| Konya, Türkiye | $20 → not shown | $55 → $100 (Feb $78 to Aug $104) | $130 → $225 (Feb $137 to Aug $238) [3 hotels] |
| Koror, Palau | $60 → $105 (Feb $99 to Aug $108) | $140 → $220 (Feb $212 to May $238) | $300 → not shown |
| Kota Kinabalu, Malaysia | $15 → $28 (Nov $27 to May $33) | $55 → $50 (Feb $44 to May $51) | $180 → $120 (Feb $116 to Aug $207) |
| Kotor, Montenegro | $40 → not shown | $90 → $130 (Feb $117 to May $170) | $300 → $320 (Feb $220 to May $414) |
| Krabi, Thailand | $18 → $50 (May $34 to Feb $63) | $45 → $115 (May $57 to Nov $170) | $135 → $180 (May $153 to Feb $449) |
| Kraków, Poland | $40 → $85 (Feb $72 to May $94) | $80 → $135 (Feb $100 to May $176) | $220 → $225 (Feb $190 to May $266) |
| Kralendijk, Bonaire | $80 → not shown | $170 → $195 (Aug $185 to Feb $329) | $400 → not shown |
| Kuala Lumpur, Malaysia | $20 → $30 (Feb $26 to Aug $32) | $50 → $55 (Feb $49 to Aug $64) | $150 → $140 (Feb $136 to Aug $153) |
| Kuching, Malaysia | $18 → $29 (Feb $24 to Nov $31) | $45 → $45 (Feb $37 to Nov $46) | $120 → $105 (Feb $75 to Nov $110) |
| Kumamoto, Japan | $40 → $50 (Feb $49 to May $56) | $75 → $75 (Feb $70 to Aug $93) | $180 → not shown |
| Kumasi, Ghana | $20 → – | $55 → Typical price $90 (Feb $92 to Feb $92) (Agoda) | $130 → – |
| Kunming, China | $18 → not shown | $50 → $70 (Feb $69 to May $71) | $120 → not shown |
| Kurashiki, Japan | $40 → not shown | $95 → $95 (Feb $86 to Aug $104) | $220 → not shown |
| Kusatsu, Japan | $40 → $140 (May $126 to Feb $154) | $130 → $330 (May $284 to Feb $396) | $450 → not shown |
| Kuwait City, Kuwait | $80 → not shown | $150 → $110 (Nov $106 to May $132) | $350 → $385 (Feb $384 to May $395) |
| Kuşadası, Türkiye | $22 → not shown | $60 → $95 (Feb $78 to May $116) | $225 → $160 (Feb $96 to Aug $194) |
| Kyiv, Ukraine | $28 → $50 (Feb $50 to Feb $50) | $70 → $75 (Feb $71 to May $76) | $190 → $290 (May $288 to Feb $290) |
| Kyoto, Japan | $60 → $75 (Feb $57 to May $104) | $120 → $125 (Aug $99 to May $180) | $300 → $405 (Aug $273 to Nov $475) |
| La Ceiba, Honduras | $22 → not shown | $60 → $100 (Aug $95 to Feb $101) | $140 → not shown |
| La Paz, Bolivia | $20 → $24 (Feb $20 to Aug $29) | $55 → $50 (Feb $46 to May $55) | $150 → $155 (May $153 to Nov $158) |
| La Romana, Dominican Republic | $45 → not shown | $120 → $135 (May $128 to Feb $148) | $300 → not shown |
| La Serena, Chile | $30 → not shown | $65 → $90 (Feb $86 to May $90) | $150 → not shown |
| Laayoune, Western Sahara | $25 → – | $55 → no hotel price (too few listed online) | $120 → – |
| Labuan Bajo, Indonesia | $15 → $35 (Feb $33 to May $34) | $55 → $65 (Feb $52 to Nov $66) | $280 → $170 (Feb $133 to Aug $216) |
| Lagos, Nigeria | $30 → $40 (Feb $42 to May $42) | $90 → $80 (Feb $73 to May $85) | $350 → $210 (Feb $209 to May $215) |
| Lahore, Pakistan | $18 → $23 (Feb $23 to May $24) | $55 → $50 (Feb $49 to May $51) | $120 → $110 (Feb $96 to May $111) |
| Lalibela, Ethiopia | $20 → not shown | $45 → $55 (Feb $50 to May $56) | $125 → not shown |
| Lamu, Kenya | $20 → – | $55 → Typical price $60 (Feb $62 to Aug $132) (Google) | $190 → – |
| Las Palmas de Gran Canaria, Spain | $45 → $85 (May $87 to Feb $96) | $95 → $135 (May $115 to Feb $167) | $200 → not shown |
| Las Vegas, United States | $45 → $115 (Feb $99 to May $150) | $120 → $155 (Aug $133 to May $238) | $300 → $390 (Feb $337 to Nov $736) |
| Lausanne, Switzerland | $90 → $155 (Feb $154 to May $161) | $200 → $205 (Feb $193 to May $242) | $650 → $430 (Feb $426 to May $438) [3 hotels] |
| Le Gosier, Guadeloupe | $70 → not shown | $140 → $210 (May $201 to Feb $214) | $300 → not shown |
| Legaspi, Philippines | $10 → $23 (Feb $18 to May $24) | $25 → $45 (Feb $43 to Aug $48) | $70 → not shown |
| Leipzig, Germany | $50 → $85 (Feb $76 to May $104) | $110 → $125 (Feb $101 to May $152) | $250 → not shown |
| Leshan, China | $18 → not shown | $45 → $55 (Feb $49 to May $55) [4 hotels] | $140 → not shown |
| Leticia, Colombia | $20 → $55 (Feb $54 to Feb $54) | $55 → $75 (Feb $74 to Feb $74) | $155 → not shown |
| León, Nicaragua | $12 → $65 (Feb $66 to Feb $66) [3 hotels] | $35 → $70 (Aug $54 to Feb $74) | $100 → not shown |
| Lhasa, China | $20 → not shown | $50 → $55 (Feb $45 to May $62) | $400 → not shown |
| Liberia, Costa Rica | $30 → $75 (Feb $72 to May $75) [3 hotels] | $85 → $105 (Feb $100 to May $108) | $200 → not shown |
| Libreville, Gabon | $45 → – | $90 → Typical price $110 (May $75 to Aug $117) (Google) | $220 → – |
| Lijiang, China | $18 → $18 (May $18 to Feb $18) [4 hotels] | $45 → $35 (Aug $35 to May $40) | $130 → $140 (May $121 to Feb $156) |
| Lilongwe, Malawi | $18 → not shown | $70 → $165 (Feb $162 to Aug $168) | $180 → not shown |
| Lima, Peru | $35 → $60 (Feb $58 to May $58) | $80 → $80 (Feb $75 to May $83) | $160 → $195 (Feb $150 to May $201) |
| Lisbon, Portugal | $65 → $140 (Feb $92 to May $186) | $120 → $215 (Feb $145 to May $286) | $280 → $390 (Feb $295 to May $500) |
| Liverpool, United Kingdom | $55 → $130 (May $120 to Feb $140) | $120 → $185 (Aug $182 to Feb $198) | $260 → not shown |
| Livingstone, Zambia | $30 → $135 (Feb $135 to May $140) | $90 → $270 (Aug $264 to May $293) | $300 → not shown |
| Ljubljana, Slovenia | $55 → not shown | $120 → $220 (Feb $136 to May $301) | $280 → not shown |
| Lomé, Togo | $20 → $70 (Feb $60 to May $77) | $70 → $90 (Feb $92 to Feb $92) | $200 → not shown |
| London, United Kingdom | $80 → $175 (Feb $141 to May $233) | $165 → $300 (Feb $212 to May $352) | $400 → $625 (Feb $548 to May $730) |
| Longyearbyen, Norway (Svalbard) | $120 → not shown | $220 → $390 (Feb $358 to Aug $460) | $350 → not shown |
| Los Angeles, United States | $100 → $240 (Feb $194 to May $299) | $200 → $375 (Feb $320 to Nov $395) | $450 → $1010 (May $905 to Aug $1040) |
| Luanda, Angola | $70 → not shown | $180 → $250 (Feb $250 to May $251) | $350 → not shown |
| Luang Prabang, Laos | $15 → $21 (Aug $19 to Feb $29) | $50 → $55 (May $47 to Nov $70) | $180 → $160 (May $143 to Aug $184) |
| Lugano, Switzerland | $110 → $155 (Nov $124 to May $189) | $220 → $270 (Feb $222 to May $298) | $400 → $525 (Feb $405 to May $624) |
| Luoyang, China | $20 → not shown | $50 → $45 (Nov $38 to Aug $49) | $110 → not shown |
| Lusaka, Zambia | $30 → $100 (Feb $101 to May $105) | $90 → $190 (May $192 to Feb $200) | $220 → not shown |
| Luxembourg, Luxembourg | $90 → $130 (Feb $129 to Feb $129) [3 hotels] | $190 → $205 (Feb $186 to May $212) | $400 → $335 (Feb $336 to Feb $336) |
| Luxor, Egypt | $18 → $35 (Feb $34 to Feb $34) | $60 → $60 (May $57 to Feb $60) | $230 → $165 (May $124 to Feb $204) |
| Lviv, Ukraine | $20 → $50 (May $48 to Feb $53) | $55 → $85 (May $84 to Feb $87) | $120 → not shown |
| Lyon, France | $75 → $110 (Feb $101 to May $203) | $140 → $125 (Aug $115 to May $181) | $350 → $285 (Aug $231 to May $536) |
| Lübeck, Germany | $65 → $90 (Feb $85 to May $103) [4 hotels] | $120 → $110 (Feb $95 to May $132) | $200 → not shown |
| Maastricht, Netherlands | $80 → $140 (Feb $119 to May $157) | $140 → $200 (Feb $174 to May $248) | $350 → not shown |
| Macau, China (SAR) | $55 → $80 (Feb $69 to Aug $82) | $130 → $95 (Feb $92 to May $94) | $320 → $345 (Feb $293 to May $381) |
| Maceió, Brazil | $25 → $40 (May $38 to Feb $45) | $60 → $100 (May $85 to Feb $124) | $180 → $150 (May $134 to Feb $156) |
| Madrid, Spain | $70 → $130 (Feb $106 to May $154) | $130 → $240 (Aug $177 to May $317) | $300 → $535 (Feb $422 to May $659) |
| Madurai, India | $12 → $25 (Feb $24 to Aug $26) | $40 → $30 (May $30 to Feb $30) | $110 → not shown |
| Magelang, Indonesia | $10 → $16 (Feb $15 to Nov $16) | $25 → $40 (Feb $34 to May $47) | $200 → not shown |
| Majuro, Marshall Islands | $45 → – | $90 → no hotel price (too few listed online) | $150 → – |
| Makassar, Indonesia | $18 → $13 (Nov $13 to Aug $14) | $35 → $19 (Feb $17 to Aug $20) | $110 → not shown |
| Malabo, Equatorial Guinea | $60 → – | $160 → Typical price $215 (Feb $178 to May $250) (Google) | $300 → – |
| Malacca, Malaysia | $12 → $24 (Feb $21 to Aug $27) | $35 → $50 (Feb $48 to Aug $54) | $100 → $150 (Feb $129 to Aug $155) |
| Malang, Indonesia | $15 → $10 (Aug $9 to May $10) | $35 → $19 (Aug $16 to Feb $22) | $80 → $65 (Feb $61 to May $75) |
| Malindi, Kenya | $25 → not shown | $70 → $80 (Feb $64 to May $83) | $180 → not shown |
| Malmö, Sweden | $80 → not shown | $135 → $145 (Feb $130 to May $172) | $360 → not shown |
| Malé, Maldives | $25 → $80 (May $77 to Feb $86) | $90 → $145 (Aug $141 to May $152) | $280 → $700 (Feb $660 to Nov $838) |
| Mamoudzou, Mayotte | $45 → not shown | $110 → $195 (Feb $188 to May $201) [3 hotels] | $220 → not shown |
| Manado, Indonesia | $15 → $11 (Nov $10 to May $12) | $35 → $29 (Nov $26 to Feb $30) | $90 → not shown |
| Managua, Nicaragua | $15 → not shown | $70 → $80 (Feb $73 to May $79) | $130 → not shown |
| Manama, Bahrain | $35 → not shown | $90 → $95 (Feb $89 to May $101) | $280 → $265 (Aug $190 to May $300) |
| Manaus, Brazil | $20 → $35 (May $36 to Feb $36) | $55 → $50 (Feb $48 to May $51) | $130 → not shown |
| Manchester, United Kingdom | $70 → $95 (Aug $73 to May $141) | $150 → $180 (Aug $172 to May $218) | $300 → $320 (Aug $242 to Nov $395) |
| Mandalay, Myanmar | $15 → not shown | $45 → $45 (Aug $42 to Feb $53) | $120 → not shown |
| Manila, Philippines | $20 → $26 (Aug $26 to May $27) | $70 → $50 (Feb $42 to Nov $56) | $200 → $205 (Nov $195 to Feb $228) |
| Manzanillo, Mexico | $28 → not shown | $75 → $85 (May $85 to Feb $86) | $200 → not shown |
| Manzhouli, China | $18 → – | $40 → no hotel price (too few listed online) | $110 → – |
| Maputo, Mozambique | $25 → $80 (Feb $68 to May $86) | $90 → $140 (Feb $139 to Feb $139) | $180 → $200 (Feb $182 to May $222) [3 hotels] |
| Mar del Plata, Argentina | $25 → not shown | $65 → $130 (Feb $130 to May $133) | $180 → not shown |
| Marbella, Spain | $60 → $130 (Feb $92 to May $165) | $140 → $165 (Feb $157 to May $299) | $400 → $510 (Feb $359 to Aug $758) |
| Mardin, Türkiye | $20 → $105 (Feb $83 to May $124) | $45 → $155 (Feb $125 to May $187) | $155 → not shown |
| Mariehamn, Finland (Åland) | $75 → not shown | $130 → $150 (Feb $130 to May $179) | $200 → not shown |
| Marigot, Saint-Martin | $90 → $135 (Feb $134 to May $136) | $180 → $325 (May $298 to Feb $394) | $400 → not shown |
| Marmaris, Türkiye | $22 → not shown | $60 → $80 (Feb $63 to May $102) | $225 → not shown |
| Marne-la-Vallée, France | $110 → $110 (Feb $108 to May $123) | $200 → $210 (Feb $191 to May $218) | $500 → not shown |
| Marrakech, Morocco | $30 → $65 (Feb $62 to May $68) | $70 → $100 (Feb $93 to May $115) | $250 → $320 (Aug $302 to May $363) |
| Marsa Alam, Egypt | $30 → not shown | $85 → $155 (Feb $122 to Aug $185) | $225 → $385 (Feb $285 to May $413) |
| Marseille, France | $60 → $95 (Nov $80 to Aug $115) | $120 → $125 (Feb $115 to Aug $175) | $300 → $320 (Feb $257 to May $391) [3 hotels] |
| Maseru, Lesotho | $40 → not shown | $75 → $95 (May $86 to Aug $123) | $210 → not shown |
| Mashhad, Iran | $18 → – | $40 → no hotel price (too few listed online) | $150 → – |
| Mataram, Indonesia | $12 → $12 (Feb $12 to May $12) | $30 → $40 (Feb $36 to Aug $45) | $80 → $100 (Feb $85 to Aug $145) |
| Matera, Italy | $40 → $175 (Feb $152 to May $198) [3 hotels] | $95 → $225 (Feb $177 to May $330) | $230 → not shown |
| Matsumoto, Japan | $45 → $70 (Feb $52 to May $106) | $90 → $105 (Feb $80 to May $145) | $200 → not shown |
| Matsuyama, Japan | $45 → not shown | $80 → $85 (Aug $72 to May $114) | $250 → not shown |
| Maun, Botswana | $30 → – | $90 → Typical price $50 (May $50 to Feb $53) (Agoda) | $250 → – |
| Mazatlán, Mexico | $35 → not shown | $90 → $95 (Feb $82 to May $116) | $200 → $175 (May $165 to Aug $256) |
| Mbabane, Eswatini | $25 → not shown | $90 → $95 (Aug $94 to Feb $95) | $220 → not shown |
| Mecca, Saudi Arabia | $45 → $45 (Aug $38 to Feb $83) | $120 → $180 (Aug $149 to Feb $409) | $300 → $295 (Aug $288 to Feb $650) |
| Medan, Indonesia | $18 → $9 (Aug $9 to May $9) | $45 → $22 (Aug $14 to May $23) | $100 → $60 (Feb $59 to May $64) [3 hotels] |
| Medellín, Colombia | $20 → $45 (Feb $45 to May $46) | $70 → $80 (Feb $72 to May $88) | $200 → $170 (Feb $166 to May $181) |
| Medina, Saudi Arabia | $40 → $160 (Aug $109 to Feb $202) | $90 → $255 (Aug $231 to Nov $264) | $200 → not shown |
| Mek'ele, Ethiopia | $10 → – | $40 → no hotel price (too few listed online) | $80 → – |
| Melbourne, Australia | $75 → $55 (Aug $55 to Feb $60) | $130 → $150 (Aug $139 to Feb $193) | $300 → $250 (Aug $211 to Feb $300) |
| Memphis, United States | $80 → $130 (Feb $126 to May $135) | $160 → $215 (Aug $204 to Nov $253) | $350 → not shown |
| Mendoza, Argentina | $30 → $70 (Feb $70 to May $73) | $75 → $130 (Feb $118 to May $140) | $190 → not shown |
| Mexico City, Mexico | $40 → $70 (May $65 to Feb $77) | $90 → $120 (May $121 to Feb $140) | $300 → $575 (May $497 to Feb $629) |
| Miami, United States | $90 → $215 (May $176 to Feb $263) | $180 → $260 (Aug $214 to Feb $366) | $400 → $785 (May $619 to Feb $978) |
| Milan, Italy | $65 → $275 (Feb $272 to May $274) | $130 → $345 (Feb $311 to May $372) | $330 → $1100 (May $1096 to Aug $1205) |
| Mingora, Pakistan | $8 → not shown | $20 → $45 (Feb $43 to Aug $46) | $120 → not shown |
| Minneapolis, United States | $90 → $155 (Feb $119 to May $190) | $150 → $185 (Feb $179 to May $240) | $300 → not shown |
| Minsk, Belarus | $35 → not shown | $75 → $90 (Feb $87 to May $102) | $150 → not shown |
| Mogadishu, Somalia | $35 → – | $90 → no hotel price (too few listed online) | $180 → – |
| Mombasa, Kenya | $25 → not shown | $70 → $80 (May $80 to Aug $91) | $180 → not shown |
| Monaco, Monaco | $180 → $145 (May $138 to Feb $215) | $380 → $425 (Feb $240 to May $623) | $1200 → not shown |
| Monastir, Tunisia | $22 → not shown | $55 → $70 (Feb $50 to Aug $148) | $120 → not shown |
| Monrovia, Liberia | $35 → – | $150 → no hotel price (too few listed online) | $325 → – |
| Mont-Saint-Michel, France | $55 → not shown | $140 → $215 (Feb $188 to May $213) | $280 → not shown |
| Montego Bay, Jamaica | $55 → not shown | $140 → $280 (Feb $174 to Aug $342) | $500 → not shown |
| Monterrey, Mexico | $35 → $70 (Feb $72 to May $72) | $95 → $115 (Feb $115 to May $122) | $250 → not shown |
| Montevideo, Uruguay | $35 → $45 (Aug $40 to Feb $48) | $100 → $90 (May $87 to Feb $94) | $300 → not shown |
| Montpellier, France | $60 → $100 (Feb $95 to May $107) | $110 → $130 (Feb $120 to May $142) | $250 → not shown |
| Montreal, Canada | $90 → $145 (Feb $119 to May $168) | $180 → $225 (Feb $218 to May $356) | $400 → $395 (Feb $352 to May $746) |
| Morelia, Mexico | $25 → not shown | $60 → $80 (Feb $74 to May $87) | $140 → $305 (May $305 to Feb $307) |
| Morondava, Madagascar | $15 → – | $45 → Typical price $75 (Feb $77 to Feb $77) (Agoda) | $100 → – |
| Moroni, Comoros | $25 → – | $60 → Typical price $80 (Feb $80 to Feb $80) (Google) | $180 → – |
| Moscow, Russia | $40 → $35 (Feb $35 to May $38) | $90 → $85 (Feb $83 to May $84) | $250 → not shown |
| Moshi, Tanzania | $15 → $70 (Feb $64 to May $71) | $50 → $130 (Feb $128 to May $132) | $200 → not shown |
| Mostar, Bosnia and Herzegovina | $30 → not shown | $70 → $115 (Feb $101 to May $136) | $150 → not shown |
| Mumbai, India | $20 → $50 (May $48 to Feb $49) | $75 → $70 (May $66 to Aug $82) | $260 → $270 (Aug $227 to Feb $387) |
| Munich, Germany | $75 → $115 (Feb $102 to May $134) | $140 → $165 (Feb $148 to May $183) | $320 → $570 (Feb $542 to May $624) |
| Murree, Pakistan | $20 → $27 (May $27 to Aug $34) | $40 → $55 (Feb $49 to Aug $66) | $125 → not shown |
| Muscat, Oman | $35 → $40 (Feb $41 to Feb $41) | $90 → $75 (Feb $71 to Nov $105) | $350 → $380 (Aug $349 to Nov $536) |
| Mykonos, Greece | $90 → $280 (May $156 to Feb $401) | $220 → $355 (May $216 to Aug $478) | $675 → $665 (May $454 to Aug $862) |
| Mysore, India | $20 → $23 (Feb $21 to Aug $24) | $45 → $35 (Feb $32 to May $35) | $150 → not shown |
| Mytilene, Greece | $45 → not shown | $75 → $100 (Feb $91 to Aug $139) | $160 → not shown |
| Málaga, Spain | $55 → $130 (Feb $116 to May $144) | $120 → $225 (Feb $221 to May $258) | $260 → $340 (Feb $276 to Aug $401) |
| Mérida, Mexico | $25 → $55 (May $44 to Nov $78) | $65 → $80 (May $76 to Feb $82) | $150 → $140 (May $139 to Feb $175) |
| N'Djamena, Chad | $30 → – | $90 → no hotel price (too few listed online) | $250 → – |
| Nablus, Palestine | $20 → – | $45 → no hotel price (too few listed online) | $120 → – |
| Nadi, Fiji | $30 → $75 (Feb $73 to Feb $73) | $90 → $105 (Feb $86 to May $106) | $450 → $385 (Feb $192 to Aug $468) |
| Nagano, Japan | $35 → $75 (Feb $59 to May $84) | $85 → $125 (Feb $120 to May $126) | $220 → not shown |
| Nagasaki, Japan | $38 → $90 (May $79 to Feb $99) | $95 → $125 (Aug $95 to Feb $179) | $180 → not shown |
| Nagoya, Japan | $40 → $40 (Feb $42 to May $70) | $100 → $105 (Aug $97 to Feb $136) | $200 → $275 (May $265 to Feb $328) |
| Naha, Japan | $40 → $50 (May $42 to Feb $67) | $110 → $85 (May $72 to Feb $126) | $250 → $170 (May $143 to Feb $207) |
| Nairobi, Kenya | $20 → $35 (Feb $34 to Aug $47) | $90 → $95 (Aug $83 to May $110) | $350 → $205 (Aug $200 to Feb $211) |
| Najaf, Iraq | $20 → – | $50 → no hotel price (too few listed online) | $120 → – |
| Nakhon Ratchasima, Thailand | $8 → $17 (May $17 to Feb $18) | $30 → $25 (Feb $24 to Nov $26) | $70 → not shown |
| Nakuru, Kenya | $15 → not shown | $40 → $100 (Feb $94 to Aug $137) | $90 → not shown |
| Nanjing, China | $20 → $26 (Feb $26 to May $27) | $55 → $70 (Feb $70 to Feb $70) | $130 → $140 (Feb $137 to May $152) |
| Nantes, France | $70 → $80 (Feb $74 to May $90) | $130 → $105 (Aug $97 to May $124) | $300 → not shown |
| Naples, Italy | $70 → $120 (Feb $92 to May $142) | $140 → $165 (Feb $130 to May $202) | $300 → not shown |
| Nara-shi, Japan | $35 → $60 (Feb $41 to May $92) | $90 → $100 (Feb $84 to May $109) | $450 → $335 (Aug $271 to Nov $382) |
| Nashville, United States | $100 → $285 (Feb $265 to May $352) | $200 → $375 (Aug $335 to May $449) | $400 → $660 (Feb $498 to May $808) |
| Nassau, Bahamas | $90 → not shown | $220 → $305 (Aug $269 to Feb $375) | $450 → not shown |
| Natal, Brazil | $22 → $35 (May $35 to Feb $40) | $55 → $60 (May $55 to Feb $63) | $170 → $120 (Aug $105 to Feb $146) |
| Negombo, Sri Lanka | $15 → $28 (Feb $28 to Feb $28) | $55 → $55 (May $53 to Aug $81) | $200 → $185 (May $148 to Nov $232) |
| Nelson, New Zealand | $75 → not shown | $130 → $120 (May $101 to Feb $139) | $290 → not shown |
| Nelspruit, South Africa | $35 → $45 (Feb $38 to Nov $54) | $70 → $90 (May $78 to Feb $94) | $180 → $135 (May $135 to Aug $141) |
| New Orleans, United States | $85 → $105 (Aug $91 to Feb $130) | $170 → $195 (Aug $155 to Feb $265) | $340 → $555 (Aug $454 to Feb $668) |
| New York, United States | $120 → $290 (Feb $188 to May $454) | $250 → $380 (Feb $222 to May $530) | $550 → $825 (Feb $658 to May $1063) |
| Nha Trang, Vietnam | $12 → $19 (Feb $18 to May $22) | $35 → $40 (Feb $35 to Aug $56) | $180 → $80 (Feb $68 to Aug $93) |
| Niagara Falls, Canada | $90 → $90 (Feb $77 to May $147) | $150 → $175 (Feb $125 to Aug $269) | $360 → not shown |
| Niamey, Niger | $30 → – | $90 → no hotel price (too few listed online) | $250 → – |
| Nice, France | $80 → $120 (Feb $94 to May $146) | $150 → $205 (Feb $152 to May $246) | $400 → $685 (Feb $304 to Aug $1164) |
| Nicosia, Cyprus | $45 → $115 (Feb $113 to Feb $113) | $110 → $155 (Feb $142 to May $162) | $220 → $215 (Aug $202 to May $230) |
| Nouakchott, Mauritania | $20 → – | $70 → Typical price $105 (Feb $100 to May $107) (Agoda) | $150 → – |
| Nouméa, New Caledonia | $90 → not shown | $180 → $185 (Feb $158 to May $189) | $380 → not shown |
| Novi Sad, Serbia | $15 → not shown | $55 → $105 (Feb $97 to May $120) | $120 → not shown |
| Nuku'alofa, Tonga | $35 → not shown | $90 → $145 (Feb $131 to Aug $152) | $180 → not shown |
| Nuremberg, Germany | $60 → $75 (Feb $74 to May $86) | $120 → $110 (Feb $109 to May $109) | $280 → not shown |
| Nuuk, Greenland | $120 → not shown | $200 → $215 (Feb $196 to Aug $328) | $350 → not shown |
| Nîmes, France | $65 → $70 (Nov $65 to May $82) | $110 → $115 (Feb $111 to May $125) | $190 → not shown |
| Oaxaca, Mexico | $25 → $70 (Feb $63 to May $71) | $75 → $130 (May $129 to Feb $133) | $180 → $360 (May $330 to Feb $373) |
| Odense, Denmark | $70 → not shown | $135 → $150 (Feb $143 to May $163) | $250 → not shown |
| Odessa, Ukraine | $20 → not shown | $45 → $55 (Feb $48 to May $64) | $110 → $140 (Feb $112 to May $170) |
| Ohrid, North Macedonia | $28 → not shown | $55 → $65 (Feb $52 to Aug $78) | $130 → not shown |
| Olomouc, Czechia | $25 → not shown | $55 → $125 (Feb $121 to May $137) | $150 → not shown |
| Oran, Algeria | $25 → not shown | $55 → $80 (Feb $78 to May $83) | $130 → not shown |
| Oranjestad, Aruba | $90 → not shown | $250 → $360 (Feb $300 to Aug $397) | $500 → not shown |
| Orlando, United States | $60 → $95 (May $94 to Feb $110) | $120 → $185 (Aug $161 to Feb $236) | $280 → not shown |
| Osaka, Japan | $40 → $70 (Feb $65 to May $73) | $90 → $120 (Feb $108 to May $128) | $240 → $235 (Aug $223 to Nov $288) |
| Oslo, Norway | $110 → $150 (Feb $143 to May $156) [4 hotels] | $190 → $215 (Feb $186 to May $243) | $420 → $440 (Feb $319 to Aug $458) |
| Osogbo, Nigeria | $15 → – | $35 → Typical price $23 (May $18 to Feb $44) (Google) | $90 → – |
| Ostrava, Czechia | $35 → not shown | $75 → $125 (Feb $125 to May $129) | $160 → not shown |
| Otaru, Japan | $35 → not shown | $95 → $110 (May $102 to Feb $127) | $280 → not shown |
| Ottawa, Canada | $95 → $125 (Feb $113 to May $133) | $165 → $235 (Feb $200 to May $291) | $300 → not shown |
| Ouagadougou, Burkina Faso | $20 → not shown | $60 → $120 (Feb $118 to Aug $125) | $150 → not shown |
| Ouarzazate, Morocco | $20 → $55 (Feb $50 to May $54) | $55 → $75 (Aug $75 to May $80) | $120 → not shown |
| Oxford, United Kingdom | $70 → $140 (Feb $104 to Aug $210) | $150 → $255 (Feb $210 to May $283) | $300 → not shown |
| Padang, Indonesia | $12 → $11 (Feb $11 to May $12) | $30 → $18 (Feb $14 to Aug $28) | $100 → not shown |
| Pai, Thailand | $8 → $21 (Aug $21 to Feb $30) | $25 → $50 (Aug $47 to Feb $61) | $70 → not shown |
| Palermo, Italy | $45 → $115 (Feb $100 to May $129) | $110 → $230 (Feb $157 to May $309) | $280 → not shown |
| Palma de Mallorca, Spain | $70 → $110 (Feb $81 to May $158) | $130 → $180 (Feb $130 to May $257) | $350 → $285 (Feb $277 to May $566) |
| Pamplona, Spain | $50 → $85 (Feb $74 to May $94) | $110 → $130 (Feb $92 to May $166) | $260 → not shown |
| Panama City, Panama | $35 → $30 (Feb $30 to Feb $30) | $95 → $110 (Feb $111 to May $113) | $280 → $200 (May $187 to Feb $216) |
| Panglao, Philippines | $15 → $35 (May $32 to Aug $35) | $55 → $50 (Feb $46 to Nov $50) | $200 → $165 (May $150 to Feb $218) |
| Papeete, French Polynesia | $90 → $210 (Nov $206 to Aug $227) | $200 → $375 (Feb $287 to Aug $475) | $400 → not shown |
| Paphos, Cyprus | $45 → $110 (Feb $92 to Aug $245) | $110 → $185 (Feb $151 to May $216) | $250 → $300 (Feb $243 to May $370) |
| Paramaribo, Suriname | $35 → not shown | $90 → $115 (Feb $107 to May $122) | $180 → not shown |
| Paris, France | $75 → $190 (Feb $154 to May $226) | $150 → $255 (Feb $215 to May $379) | $400 → $805 (Feb $591 to May $972) |
| Parma, Italy | $60 → not shown | $120 → $135 (Feb $109 to May $166) | $220 → not shown |
| Pattaya-Chonburi, Thailand | $20 → $23 (Aug $22 to Nov $26) | $45 → $55 (Feb $48 to Nov $72) | $180 → $130 (May $115 to Feb $140) |
| Pemba, Mozambique | $30 → – | $90 → no hotel price (too few listed online) | $200 → – |
| Perpignan, France | $55 → $60 (Feb $51 to Aug $103) | $100 → $80 (Feb $73 to May $86) | $200 → not shown |
| Perth, Australia | $70 → $115 (May $112 to Feb $125) | $130 → $175 (May $154 to Feb $206) | $350 → $265 (Aug $221 to Feb $309) |
| Perugia, Italy | $30 → not shown | $90 → $120 (Feb $116 to May $129) | $190 → not shown |
| Petrópolis, Brazil | $20 → $55 (Feb $56 to May $58) | $70 → $80 (Feb $80 to May $81) | $180 → not shown |
| Philadelphia, United States | $100 → $180 (Feb $159 to May $196) | $180 → $310 (Aug $206 to May $468) | $340 → not shown |
| Philipsburg, Sint Maarten | $95 → $140 (Feb $138 to May $140) | $190 → $410 (May $357 to Feb $480) | $450 → not shown |
| Phitsanulok, Thailand | $15 → $23 (Feb $21 to Nov $25) | $30 → $40 (Aug $36 to Nov $51) | $130 → not shown |
| Phnom Penh, Cambodia | $15 → $20 (Feb $18 to May $22) | $50 → $30 (Aug $32 to Nov $34) | $150 → $120 (Aug $117 to Feb $150) |
| Phoenix, United States | $80 → $115 (Aug $107 to Feb $167) | $160 → $240 (Aug $195 to Feb $433) | $350 → $495 (May $474 to Feb $889) |
| Phu Quoc, Vietnam | $25 → $35 (May $32 to Feb $39) | $75 → $70 (May $61 to Nov $128) | $225 → $225 (May $124 to Nov $309) |
| Phuket, Thailand | $22 → $30 (May $26 to Feb $53) | $55 → $60 (Aug $60 to Feb $121) | $200 → $155 (May $106 to Feb $240) |
| Pilsen, Czechia | $22 → not shown | $55 → $130 (Feb $120 to May $130) | $160 → not shown |
| Pisa, Italy | $60 → $90 (Feb $76 to May $101) | $140 → $135 (Feb $102 to May $158) | $260 → not shown |
| Pittsburgh, United States | $80 → $130 (Nov $113 to May $210) | $160 → $235 (Feb $172 to May $313) | $300 → not shown |
| Playa del Carmen, Mexico | $35 → $60 (May $60 to Feb $67) | $120 → $105 (May $97 to Feb $113) | $280 → $905 (Aug $773 to Feb $1042) |
| Plettenberg Bay, South Africa | $30 → not shown | $90 → $180 (May $166 to Feb $237) | $225 → not shown |
| Plovdiv, Bulgaria | $20 → $55 (Feb $52 to May $57) [3 hotels] | $55 → $90 (Feb $89 to May $96) | $110 → $145 (Feb $138 to May $179) [3 hotels] |
| Podgorica, Montenegro | $30 → not shown | $75 → $130 (Feb $116 to May $143) | $130 → not shown |
| Pokhara, Nepal | $12 → $22 (Feb $20 to May $24) | $45 → $45 (Feb $44 to May $47) | $180 → $165 (Feb $147 to Nov $242) |
| Ponce, Puerto Rico | $70 → not shown | $130 → $170 (Aug $160 to Feb $205) | $220 → not shown |
| Poprad, Slovakia | $45 → $110 (Feb $98 to May $108) [3 hotels] | $90 → $160 (Feb $137 to May $192) | $180 → not shown |
| Port Elizabeth, South Africa | $30 → $45 (May $44 to Feb $45) | $75 → $95 (May $94 to Feb $94) | $190 → $155 (May $150 to Aug $158) |
| Port Louis, Mauritius | $30 → $90 (May $89 to Feb $89) | $90 → $200 (May $191 to Feb $209) | $320 → $530 (Feb $478 to Aug $579) |
| Port Moresby, Papua New Guinea | $60 → not shown | $160 → $175 (May $162 to Nov $209) | $250 → not shown |
| Port of Spain, Trinidad and Tobago | $45 → not shown | $110 → $235 (May $232 to Feb $233) | $220 → not shown |
| Port Sudan, Sudan | $25 → – | $50 → no hotel price (too few listed online) | $120 → – |
| Port Vila, Vanuatu | $45 → not shown | $120 → $150 (Nov $135 to Feb $160) | $350 → not shown |
| Port-au-Prince, Haiti | $45 → not shown | $110 → $155 (Feb $157 to Feb $157) [3 hotels] | $280 → not shown |
| Portland, United States | $90 → $100 (Feb $96 to May $104) | $160 → $160 (Feb $138 to May $182) | $320 → not shown |
| Porto, Portugal | $60 → $95 (Feb $71 to May $112) | $120 → $155 (Feb $92 to May $214) | $300 → $290 (Feb $193 to May $431) |
| Porto Seguro, Brazil | $25 → $40 (May $40 to Feb $44) | $60 → $60 (May $55 to Feb $65) | $180 → not shown |
| Porto-Novo, Benin | $20 → – | $55 → no hotel price (too few listed online) | $150 → – |
| Positano, Italy | $90 → not shown | $220 → $615 (Aug $530 to May $753) | $625 → not shown |
| Potosí, Bolivia | $12 → not shown | $25 → $60 (Aug $44 to Feb $64) | $70 → not shown |
| Poznań, Poland | $35 → $55 (Feb $51 to May $72) | $70 → $105 (Feb $95 to May $118) | $190 → not shown |
| Prague, Czechia | $40 → $75 (Feb $56 to May $101) | $90 → $145 (Feb $90 to May $195) | $230 → $295 (Feb $204 to May $353) |
| Praia, Cabo Verde | $35 → not shown | $70 → $90 (May $90 to Feb $100) | $180 → not shown |
| Pretoria, South Africa | $30 → $55 (Feb $55 to Feb $55) | $75 → $75 (May $76 to Feb $78) | $190 → $140 (Feb $131 to May $142) |
| Pristina, Kosovo | $20 → not shown | $55 → $80 (Feb $81 to Feb $81) | $130 → not shown |
| Pucón, Chile | $18 → not shown | $70 → $105 (May $100 to Feb $112) | $340 → not shown |
| Puducherry, India | $20 → $28 (Feb $28 to May $28) | $45 → $60 (Feb $58 to May $63) | $160 → $120 (Aug $112 to May $138) |
| Puebla, Mexico | $22 → $40 (May $38 to Feb $42) | $65 → $75 (May $73 to Feb $75) | $170 → $200 (Feb $190 to May $216) |
| Puerto Iguazú, Argentina | $25 → $50 (May $38 to Feb $56) | $70 → $105 (Feb $98 to May $107) | $195 → $290 (Feb $235 to May $330) |
| Puerto Madryn, Argentina | $25 → not shown | $65 → $120 (May $112 to Feb $118) | $180 → not shown |
| Puerto Natales, Chile | $45 → not shown | $95 → $120 (May $97 to Feb $133) | $240 → not shown |
| Puerto Plata, Dominican Republic | $35 → $70 (May $66 to Feb $77) | $90 → $350 (May $285 to Feb $380) | $200 → not shown |
| Puerto Princesa, Philippines | $20 → $20 (Aug $19 to May $23) | $55 → $40 (Aug $38 to May $40) | $150 → not shown |
| Puerto Vallarta, Mexico | $40 → $60 (Aug $51 to Feb $64) | $130 → $175 (May $139 to Aug $214) | $300 → $685 (May $538 to Nov $803) |
| Pula, Croatia | $45 → not shown | $110 → $175 (Feb $132 to Aug $282) | $220 → not shown |
| Puno, Peru | $15 → not shown | $35 → $60 (Feb $59 to May $64) | $180 → not shown |
| Punta Arenas, Chile | $40 → not shown | $90 → $140 (May $131 to Feb $169) | $220 → not shown |
| Punta Cana, Dominican Republic | $60 → $70 (May $65 to Feb $72) | $150 → $460 (May $407 to Feb $516) | $350 → $770 (Aug $524 to Feb $1219) |
| Pyatigorsk, Russia | $20 → not shown | $45 → $70 (Feb $62 to Aug $80) | $100 → not shown |
| Pyongyang, North Korea | $35 → – | $70 → no hotel price (too few listed online) | $150 → – |
| Pécs, Hungary | $25 → not shown | $65 → $120 (Feb $119 to May $133) | $160 → not shown |
| Qingdao, China | $20 → not shown | $55 → $70 (Feb $53 to Aug $104) | $150 → $170 (Feb $95 to May $240) |
| Qinhuangdao, China | $20 → not shown | $55 → $50 (Feb $41 to May $60) | $140 → not shown |
| Qom, Iran | $15 → – | $35 → no hotel price (too few listed online) | $95 → – |
| Quanzhou, China | $22 → not shown | $45 → $55 (May $52 to Feb $56) | $180 → $110 (Feb $104 to May $114) |
| Quetzaltenango, Guatemala | $12 → not shown | $35 → $100 (Aug $74 to May $101) | $90 → not shown |
| Quito, Ecuador | $20 → $35 (Feb $34 to Feb $34) | $75 → $85 (Feb $82 to May $89) | $280 → $190 (May $186 to Feb $204) |
| Québec, Canada | $90 → $125 (Feb $122 to May $129) | $190 → $210 (Feb $204 to May $236) | $400 → not shown |
| Rabat, Morocco | $25 → not shown | $80 → $110 (Feb $103 to May $117) | $250 → $265 (Feb $252 to May $293) |
| Recife, Brazil | $25 → $55 (May $54 to Feb $59) | $55 → $80 (May $80 to Feb $88) | $180 → not shown |
| Regensburg, Germany | $55 → $110 (Feb $94 to May $149) | $110 → $140 (Feb $113 to May $172) | $280 → not shown |
| Reims, France | $60 → $80 (Feb $76 to May $89) | $110 → $140 (Feb $117 to May $161) | $250 → not shown |
| Reno, United States | $60 → $100 (Feb $92 to Aug $123) | $120 → $115 (Feb $115 to May $132) | $250 → not shown |
| Reykjavík, Iceland | $90 → $155 (Feb $141 to Aug $272) | $190 → $270 (May $265 to Aug $479) | $480 → not shown |
| Rhodes, Greece | $55 → $70 (Feb $56 to May $79) | $110 → $175 (May $132 to Aug $222) | $280 → $440 (May $328 to Aug $557) |
| Riga, Latvia | $30 → $70 (Feb $64 to May $79) | $90 → $110 (Feb $82 to May $139) | $220 → $210 (Feb $175 to May $264) |
| Rimini, Italy | $45 → $60 (Feb $46 to Aug $159) | $110 → $115 (Feb $100 to May $115) | $250 → not shown |
| Rio de Janeiro, Brazil | $35 → $50 (Feb $49 to May $56) | $80 → $130 (May $117 to Feb $150) | $220 → $610 (Aug $501 to May $705) |
| Riyadh, Saudi Arabia | $50 → $110 (Feb $105 to Nov $145) | $110 → $255 (Feb $245 to May $282) | $250 → $635 (Feb $250 to Nov $646) |
| Road Town, British Virgin Islands | $90 → not shown | $220 → $305 (Aug $282 to Feb $402) | $400 → not shown |
| Rome, Italy | $60 → $150 (Feb $127 to May $260) | $120 → $215 (Feb $198 to May $370) | $330 → $850 (Feb $583 to May $1110) |
| Roseau, Dominica | $45 → not shown | $110 → $175 (May $171 to Feb $175) | $260 → not shown |
| Rostock, Germany | $60 → $85 (Feb $78 to May $101) | $110 → $100 (Feb $93 to May $123) | $220 → not shown |
| Rotorua, New Zealand | $45 → not shown | $120 → $120 (Aug $101 to Feb $138) | $280 → $185 (May $163 to Nov $238) |
| Rotterdam, Netherlands | $70 → $115 (Feb $104 to May $128) | $130 → $185 (Feb $151 to May $242) | $320 → not shown |
| Rouen, France | $60 → $85 (Feb $78 to May $92) | $110 → $110 (Feb $98 to May $121) | $250 → not shown |
| Rovaniemi, Finland | $70 → not shown | $160 → $130 (May $111 to Feb $418) | $400 → not shown |
| Sa Pa, Vietnam | $15 → $27 (May $25 to Feb $29) | $45 → $50 (Feb $44 to Nov $51) | $125 → $135 (Feb $121 to Nov $160) |
| Saint John's, Antigua and Barbuda | $70 → not shown | $180 → $400 (May $347 to Feb $462) | $400 → not shown |
| Saint Martin's Island, Bangladesh | $12 → – | $35 → no hotel price (too few listed online) | $85 → – |
| Saint Petersburg, Russia | $22 → $50 (Feb $33 to May $55) | $55 → $65 (Feb $43 to May $85) | $130 → $225 (Feb $192 to May $260) |
| Saint-Denis, Réunion | $70 → not shown | $120 → $135 (Feb $136 to May $137) | $250 → not shown |
| Saint-Louis, Senegal | $15 → not shown | $45 → $95 (Feb $93 to May $93) | $120 → not shown |
| Saint-Pierre, Saint Pierre and Miquelon | $70 → – | $110 → no hotel price (too few listed online) | $160 → – |
| Saint-Tropez, France | $90 → not shown | $220 → $260 (Feb $150 to May $336) | $775 → not shown |
| Saipan, Northern Mariana Islands | $60 → not shown | $130 → $115 (Feb $104 to May $114) | $300 → not shown |
| Salalah, Oman | $40 → not shown | $90 → $60 (Feb $61 to Feb $61) | $250 → not shown |
| Salamanca, Spain | $45 → $70 (Feb $64 to May $84) | $90 → $100 (Feb $86 to May $119) | $180 → not shown |
| Salerno, Italy | $50 → $100 (Feb $90 to May $119) | $100 → $165 (Feb $130 to May $200) | $220 → not shown |
| Salt Lake City, United States | $80 → $140 (Feb $114 to May $163) | $140 → $225 (Feb $206 to May $282) | $280 → not shown |
| Salta, Argentina | $20 → $50 (Feb $48 to May $54) | $60 → $85 (Feb $85 to May $93) | $130 → not shown |
| Salvador, Brazil | $20 → $55 (May $50 to Feb $62) | $70 → $75 (May $71 to Feb $80) | $140 → $165 (May $162 to Feb $167) |
| Salzburg, Austria | $70 → $190 (Feb $151 to Aug $208) | $175 → $250 (Feb $186 to May $304) | $380 → $480 (Feb $335 to May $621) |
| Samarkand, Uzbekistan | $18 → $60 (Feb $58 to May $65) | $55 → $95 (Feb $70 to May $118) | $130 → not shown |
| San Andrés, Colombia | $35 → $65 (May $65 to Feb $68) | $90 → $150 (May $143 to Feb $153) | $230 → not shown |
| San Antonio, United States | $70 → $160 (Feb $159 to May $190) | $150 → $260 (May $255 to Feb $261) | $350 → not shown |
| San Cristóbal de las Casas, Mexico | $15 → $35 (Feb $37 to Feb $37) | $45 → $70 (Feb $67 to May $68) | $120 → $145 (Feb $140 to May $147) |
| San Diego, United States | $120 → $255 (Feb $243 to May $256) | $200 → $450 (Feb $346 to Aug $610) | $400 → not shown |
| San Francisco, United States | $130 → $140 (Feb $122 to May $155) | $230 → $275 (Feb $236 to Aug $307) | $500 → $710 (Aug $654 to May $736) |
| San José, Costa Rica | $25 → $40 (Feb $41 to Feb $41) | $75 → $110 (May $112 to Feb $118) | $180 → $150 (Feb $146 to Aug $153) |
| San Juan, Puerto Rico | $90 → $135 (Feb $126 to May $171) | $180 → $320 (May $255 to Feb $434) | $350 → not shown |
| San Marino, San Marino | $70 → not shown | $130 → $120 (Feb $104 to May $136) | $250 → not shown |
| San Pedro de Atacama, Chile | $30 → $175 (Feb $160 to May $193) | $90 → $240 (Feb $240 to May $245) | $275 → not shown |
| San Pedro Sula, Honduras | $30 → not shown | $70 → $115 (Feb $116 to May $120) | $150 → not shown |
| San Salvador, El Salvador | $25 → $65 (May $63 to Feb $65) | $70 → $110 (Feb $108 to Feb $108) | $180 → not shown |
| San Sebastián, Spain | $85 → $115 (Feb $90 to May $155) | $170 → $195 (Feb $115 to May $278) | $380 → not shown |
| Sana'a, Yemen | $15 → – | $45 → no hotel price (too few listed online) | $130 → – |
| Santa Cruz de la Sierra, Bolivia | $20 → not shown | $55 → $70 (Feb $70 to Feb $70) | $150 → $115 (Feb $98 to Aug $121) |
| Santa Cruz de Tenerife, Spain | $50 → $80 (May $77 to Feb $88) | $100 → $125 (May $120 to Feb $136) | $300 → not shown |
| Santa Marta, Colombia | $18 → $45 (Feb $46 to May $47) | $60 → $65 (May $66 to Feb $68) | $160 → $120 (Feb $106 to May $129) |
| Santander, Spain | $55 → $75 (Feb $72 to May $90) | $110 → $125 (Feb $94 to May $160) | $220 → not shown |
| Santiago, Chile | $40 → $75 (Feb $73 to May $76) | $90 → $100 (Feb $92 to May $106) | $190 → $210 (May $196 to Feb $236) |
| Santiago de Compostela, Spain | $25 → $95 (Feb $60 to May $129) | $75 → $140 (Feb $73 to May $232) | $160 → not shown |
| Santiago de Cuba, Cuba | $25 → – | $80 → no hotel price (too few listed online) | $130 → – |
| Santiago de Querétaro, Mexico | $30 → $40 (Feb $38 to May $39) | $75 → $80 (May $75 to Feb $82) | $180 → $145 (Feb $137 to May $179) |
| Santo Domingo, Dominican Republic | $35 → $55 (Feb $50 to May $53) | $90 → $115 (May $114 to Feb $115) | $200 → $185 (May $154 to Aug $226) |
| Santorini, Greece | $70 → $215 (Feb $96 to Aug $350) | $180 → $370 (May $341 to Aug $400) | $540 → $690 (May $659 to Aug $705) |
| Sanya, China | $35 → not shown | $75 → $140 (May $73 to Aug $180) | $320 → $295 (May $276 to Aug $356) |
| Sapporo, Japan | $40 → $70 (May $65 to Feb $84) | $85 → $140 (May $119 to Aug $144) | $240 → $215 (May $172 to Nov $232) |
| Sarajevo, Bosnia and Herzegovina | $25 → $75 (Feb $69 to May $90) | $75 → $135 (Feb $120 to May $159) | $180 → not shown |
| Saskatoon, Canada | $90 → $105 (Feb $104 to May $115) | $130 → $145 (Aug $115 to May $164) | $250 → not shown |
| Savonlinna, Finland | $75 → not shown | $140 → $125 (Feb $122 to May $126) [3 hotels] | $250 → not shown |
| Scottsdale, United States | $90 → $110 (Aug $83 to Feb $235) | $200 → $365 (May $275 to Feb $517) | $400 → $710 (May $476 to Feb $1038) |
| Seattle, United States | $120 → $195 (Feb $142 to May $243) | $220 → $285 (Feb $176 to Aug $326) | $350 → $400 (Feb $354 to May $459) |
| Selçuk, Türkiye | $18 → $65 (Feb $62 to May $66) | $40 → $70 (Feb $62 to Aug $91) | $155 → not shown |
| Seoul, South Korea | $40 → $85 (Aug $79 to May $108) | $90 → $205 (Feb $148 to May $243) | $250 → $425 (Feb $336 to Nov $521) |
| Serekunda, The Gambia | $20 → $55 (May $49 to Feb $58) [3 hotels] | $60 → $115 (May $104 to Aug $141) | $130 → not shown |
| Sergiyev Posad, Russia | $20 → – | $35 → Typical price $50 (Aug $48 to Feb $50) (Google) | $120 → – |
| Seville, Spain | $55 → $130 (Feb $100 to May $163) | $110 → $185 (Feb $132 to May $233) | $280 → $455 (Feb $406 to May $484) |
| Shanghai, China | $40 → $65 (Feb $61 to May $71) | $90 → $115 (Feb $94 to Nov $116) | $300 → $240 (Feb $180 to Nov $272) |
| Shangri-La, China | $18 → not shown | $45 → $45 (Feb $38 to Aug $61) | $150 → not shown |
| Shaoxing, China | $22 → not shown | $60 → $60 (Feb $52 to May $65) | $160 → not shown |
| Sharjah, UAE | $45 → $50 (Aug $45 to May $50) | $90 → $80 (Feb $59 to Nov $100) | $250 → $115 (Aug $102 to Nov $173) |
| Sharm El Sheikh, Egypt | $35 → $80 (Feb $74 to May $90) | $90 → $175 (Feb $134 to Aug $243) | $245 → $385 (Feb $240 to May $437) |
| Shenzhen, China | $30 → $35 (Feb $37 to May $38) | $75 → $70 (Feb $67 to May $70) | $220 → $180 (May $180 to Nov $183) |
| Shiraz, Iran | $20 → – | $45 → no hotel price (too few listed online) | $160 → – |
| Siargao, Philippines | $10 → $50 (Feb $47 to May $53) | $45 → $75 (Feb $68 to Nov $92) | $165 → not shown |
| Sibiu, Romania | $30 → $45 (May $46 to Feb $46) | $70 → $85 (Feb $78 to May $103) | $130 → not shown |
| Siddharthanagar, Nepal | $12 → – | $30 → Typical price $70 (Feb $60 to Aug $83) (Agoda) | $80 → – |
| Siem Reap, Cambodia | $15 → $18 (Feb $18 to Aug $20) | $45 → $35 (May $33 to Nov $54) | $300 → $105 (May $85 to Nov $126) |
| Sigiriya, Sri Lanka | $18 → $30 (Feb $29 to May $30) | $45 → $90 (May $89 to Feb $90) | $135 → $290 (May $213 to Feb $409) |
| Sihanoukville, Cambodia | $12 → not shown | $40 → $50 (Aug $47 to May $55) | $120 → $90 (Aug $76 to May $92) |
| Singapore, Singapore | $65 → $85 (Aug $80 to Nov $94) | $140 → $150 (Feb $131 to Aug $161) | $330 → $350 (Feb $332 to Nov $402) |
| Siwa Oasis, Egypt | $15 → not shown | $40 → $35 (Feb $36 to May $37) | $110 → not shown |
| Skardu, Pakistan | $15 → $40 (May $34 to Aug $46) | $35 → $50 (Feb $50 to Aug $59) | $105 → not shown |
| Skopje, North Macedonia | $25 → $65 (Feb $66 to Feb $66) | $60 → $90 (Feb $84 to May $103) | $150 → $120 (Feb $119 to Aug $125) |
| Sochi, Russia | $30 → not shown | $70 → $65 (Feb $58 to May $69) | $250 → $185 (Feb $165 to May $216) |
| Sofia, Bulgaria | $30 → $60 (Feb $55 to May $61) | $75 → $120 (Feb $99 to May $140) | $150 → $200 (Feb $155 to May $219) |
| Sokcho, South Korea | $30 → $55 (May $55 to Feb $55) | $70 → $75 (Feb $71 to May $83) | $185 → not shown |
| Sopot, Poland | $60 → $110 (Feb $91 to May $122) [3 hotels] | $120 → $125 (Feb $101 to May $187) | $300 → $190 (Feb $147 to May $303) |
| Sousse, Tunisia | $25 → $50 (Feb $45 to May $52) | $60 → $90 (Feb $71 to May $110) | $130 → $175 (Feb $150 to May $210) [3 hotels] |
| Split, Croatia | $45 → not shown | $120 → $175 (Feb $111 to May $274) | $250 → $430 (Feb $148 to Aug $569) |
| Srimangal, Bangladesh | $10 → – | $30 → Typical price $28 (Aug $24 to Feb $54) (Google) | $78 → – |
| Srinagar, India | $15 → $25 (Feb $25 to May $26) | $45 → $50 (Feb $48 to May $54) | $120 → $200 (Feb $179 to May $228) |
| St. George's, Grenada | $90 → not shown | $180 → $250 (Feb $208 to May $353) | $450 → not shown |
| Stanley, Falkland Islands | $120 → – | $200 → no hotel price (too few listed online) | $300 → – |
| Stavanger, Norway | $90 → not shown | $175 → $195 (Feb $147 to May $264) | $340 → not shown |
| Stockholm, Sweden | $90 → $175 (Feb $123 to May $229) | $160 → $220 (Feb $160 to May $286) | $380 → $325 (Feb $245 to May $419) |
| Strasbourg, France | $70 → $100 (Feb $93 to May $105) | $140 → $160 (May $158 to Feb $171) | $350 → $245 (Feb $230 to May $244) [3 hotels] |
| Stuttgart, Germany | $70 → $85 (May $86 to Feb $150) | $120 → $125 (May $127 to Feb $212) | $280 → not shown |
| Sucre, Bolivia | $12 → not shown | $40 → $45 (Aug $45 to Feb $46) | $100 → not shown |
| Sukhothai, Thailand | $12 → $18 (Feb $18 to Aug $19) | $30 → $35 (Feb $35 to May $38) | $82 → not shown |
| Surabaya, Indonesia | $20 → $13 (Nov $12 to May $14) | $45 → $29 (Feb $25 to May $31) | $130 → $90 (Aug $72 to Feb $89) |
| Surakarta, Indonesia | $12 → $11 (Nov $10 to May $12) | $30 → $20 (Aug $19 to May $22) | $100 → $40 (Feb $38 to Aug $43) |
| Surat Thani, Thailand | $14 → $19 (Feb $18 to Aug $22) | $40 → $22 (Feb $21 to May $24) | $110 → not shown |
| Suzhou, China | $22 → $35 (Feb $32 to May $37) | $70 → $70 (Feb $58 to Nov $81) | $150 → $140 (Feb $112 to May $153) |
| Sydney, Australia | $75 → $135 (May $119 to Feb $238) | $150 → $260 (May $199 to Feb $377) | $350 → $390 (May $303 to Feb $513) |
| Sylhet, Bangladesh | $15 → not shown | $50 → $40 (Feb $36 to May $38) | $150 → not shown |
| São Paulo, Brazil | $40 → $55 (Feb $55 to May $55) | $80 → $105 (Feb $102 to May $128) | $280 → $290 (Feb $263 to May $372) |
| São Tomé, São Tomé and Príncipe | $25 → not shown | $90 → $155 (Feb $154 to Feb $154) | $220 → not shown |
| Ta'if, Saudi Arabia | $35 → $65 (Feb $65 to Feb $65) [3 hotels] | $90 → $180 (Aug $156 to Feb $226) | $200 → not shown |
| Tabriz, Iran | $15 → – | $40 → no hotel price (too few listed online) | $90 → – |
| Tai'an, China | $20 → – | $45 → Typical price $35 (Feb $35 to May $38) (Agoda) | $90 → – |
| Taichung, Taiwan | $30 → $50 (Feb $52 to May $55) | $70 → $80 (Feb $72 to Nov $80) | $200 → $145 (Feb $131 to Nov $164) |
| Tainan, Taiwan | $30 → $55 (Feb $56 to May $58) | $75 → $80 (Feb $73 to Nov $84) | $160 → $155 (Aug $133 to Nov $173) |
| Taipei, Taiwan | $45 → $60 (May $59 to Feb $64) | $90 → $90 (May $84 to Feb $96) | $220 → $230 (May $215 to Nov $316) |
| Takamatsu, Japan | $40 → $60 (Feb $49 to May $82) | $90 → $120 (Feb $98 to May $157) | $200 → not shown |
| Tallinn, Estonia | $45 → $65 (Feb $50 to May $88) | $100 → $100 (Feb $81 to May $132) | $190 → $235 (Feb $187 to May $304) |
| Tamanrasset, Algeria | $15 → – | $35 → no hotel price (too few listed online) | $92 → – |
| Tampa, United States | $90 → $165 (May $146 to Feb $242) | $180 → $305 (May $260 to Feb $377) | $350 → not shown |
| Tampere, Finland | $70 → $105 (Feb $84 to May $109) [3 hotels] | $130 → $175 (Feb $134 to May $213) | $220 → not shown |
| Tangier, Morocco | $25 → $55 (Feb $46 to May $67) | $70 → $70 (Feb $61 to May $77) | $200 → $185 (Feb $139 to Aug $244) |
| Taormina, Italy | $55 → $150 (Feb $129 to May $168) [3 hotels] | $130 → $390 (May $373 to Aug $402) | $315 → not shown |
| Tarawa, Kiribati | $45 → – | $90 → no hotel price (too few listed online) | $150 → – |
| Tarragona, Spain | $55 → $85 (Feb $78 to May $91) [3 hotels] | $110 → $115 (Feb $106 to May $120) | $190 → not shown |
| Tashkent, Uzbekistan | $15 → $85 (Feb $78 to May $95) | $70 → $110 (Feb $81 to May $130) | $250 → $210 (Feb $142 to May $240) |
| Taupo, New Zealand | $70 → not shown | $120 → $140 (May $128 to Feb $159) | $260 → not shown |
| Tbilisi, Georgia | $30 → $60 (Feb $58 to May $62) | $70 → $95 (Feb $78 to May $111) | $150 → $190 (Feb $184 to May $209) |
| Tegucigalpa, Honduras | $18 → not shown | $75 → $170 (Feb $168 to May $170) | $150 → not shown |
| Tehran, Iran | $22 → – | $55 → no hotel price (too few listed online) | $180 → – |
| Tel Aviv, Israel | $110 → $150 (Feb $139 to May $162) | $220 → $185 (Feb $162 to May $211) | $500 → $545 (Feb $454 to Aug $625) |
| The Hague, Netherlands | $70 → $180 (Feb $139 to May $213) | $140 → $195 (Feb $124 to May $205) | $340 → not shown |
| The Valley, Anguilla | $150 → – | $400 → no hotel price (too few listed online) | $900 → – |
| Thessaloniki, Greece | $45 → $75 (Feb $74 to May $81) | $90 → $120 (Feb $110 to May $129) | $180 → $235 (Feb $209 to May $267) |
| Thimphu, Bhutan | $25 → not shown | $90 → $70 (May $69 to Feb $69) | $350 → not shown |
| Thiruvananthapuram, India | $15 → $17 (Aug $14 to Feb $20) | $50 → $30 (Aug $29 to Feb $33) | $160 → $100 (Aug $102 to Nov $108) |
| Timbuktu, Mali | $30 → – | $60 → no hotel price (too few listed online) | $160 → – |
| Timimoun, Algeria | $12 → – | $30 → no hotel price (too few listed online) | $80 → – |
| Tirana, Albania | $25 → $55 (Feb $49 to May $58) | $65 → $90 (Feb $83 to May $98) | $150 → $170 (Feb $160 to May $182) |
| Tirupati, India | $12 → $24 (Feb $24 to May $25) | $35 → $30 (Feb $26 to Aug $31) | $110 → not shown |
| Tofino, Canada | $120 → not shown | $220 → $150 (Feb $148 to May $245) | $500 → not shown |
| Tokyo, Japan | $50 → $110 (Aug $90 to May $126) | $110 → $185 (Aug $153 to Nov $233) | $300 → $510 (Feb $387 to Nov $588) |
| Toronto, Canada | $80 → $145 (Feb $143 to May $153) | $150 → $380 (Feb $332 to May $440) | $320 → $650 (Feb $602 to May $792) |
| Toulon, France | $60 → $70 (Nov $58 to Aug $92) | $115 → $110 (Feb $98 to Aug $136) | $210 → not shown |
| Toulouse, France | $60 → $90 (Feb $78 to May $99) | $120 → $130 (Feb $121 to May $144) | $250 → not shown |
| Tours, France | $55 → $95 (Feb $93 to May $99) | $110 → $115 (Feb $98 to May $128) | $220 → not shown |
| Tozeur, Tunisia | $25 → not shown | $55 → $85 (May $82 to Feb $83) | $150 → not shown |
| Trabzon, Turkey | $25 → $70 (Feb $61 to May $77) [3 hotels] | $55 → $90 (Feb $71 to May $108) | $120 → not shown |
| Trier, Germany | $40 → $100 (Feb $78 to May $130) [4 hotels] | $90 → $115 (Feb $104 to May $136) | $200 → not shown |
| Trincomalee, Sri Lanka | $18 → $45 (Feb $36 to May $51) | $60 → $115 (Feb $100 to May $124) | $130 → not shown |
| Trinidad, Cuba | $20 → – | $35 → no hotel price (too few listed online) | $120 → – |
| Tripoli, Libya | $50 → – | $130 → Typical price $135 (Feb $130 to May $152) (Google) | $280 → – |
| Tromso, Norway | $110 → not shown | $180 → $310 (May $163 to Feb $504) | $400 → not shown |
| Trujillo, Peru | $18 → not shown | $45 → $70 (Feb $60 to May $78) | $90 → not shown |
| Tunis, Tunisia | $30 → $60 (Feb $59 to Aug $61) | $75 → $95 (Feb $94 to May $105) | $320 → $280 (Feb $199 to Aug $286) |
| Turin, Italy | $60 → $125 (Feb $112 to May $140) | $130 → $190 (Feb $152 to May $223) | $330 → not shown |
| Turku, Finland | $55 → $90 (May $87 to Feb $88) [3 hotels] | $130 → $170 (Feb $147 to May $185) | $200 → not shown |
| Turpan, China | $15 → – | $40 → Typical price $40 (Feb $34 to May $62) (Google) | $80 → – |
| Tórshavn, Faroe Islands | $100 → not shown | $180 → $245 (Feb $132 to May $368) | $285 → not shown |
| Udaipur, India | $15 → $25 (Nov $19 to Feb $34) | $60 → $50 (May $47 to Nov $75) | $200 → $190 (May $144 to Nov $451) |
| Ulaanbaatar, Mongolia | $25 → not shown | $70 → $155 (Feb $70 to Aug $195) | $180 → $220 (Feb $210 to Aug $231) |
| Ulm, Germany | $60 → $90 (May $89 to Feb $94) | $90 → $130 (Feb $122 to May $135) | $250 → not shown |
| Urganch, Uzbekistan | $20 → – | $40 → Typical price $70 (Feb $70 to Aug $78) (Google) | $90 → – |
| Ushuaia, Argentina | $40 → $95 (May $88 to Feb $142) | $100 → $175 (May $144 to Feb $216) | $265 → $325 (May $316 to Feb $368) [3 hotels] |
| Utrecht, Netherlands | $55 → not shown | $130 → $220 (Feb $174 to May $265) | $280 → not shown |
| Vaduz, Liechtenstein | $90 → $150 (Feb $141 to May $159) | $190 → $225 (Feb $202 to May $231) | $300 → not shown |
| Valencia, Spain | $50 → $120 (Feb $107 to May $138) | $100 → $235 (Feb $200 to May $250) | $260 → $265 (Aug $234 to May $374) |
| Valletta, Malta | $65 → $90 (Feb $56 to May $120) | $130 → $105 (Feb $68 to May $147) | $380 → $340 (Feb $204 to Aug $386) |
| Valparaíso, Chile | $18 → $100 (May $92 to Feb $106) | $65 → $125 (Nov $123 to Feb $129) | $200 → not shown |
| Vancouver, Canada | $100 → $170 (Feb $124 to Aug $237) | $180 → $345 (Feb $210 to Aug $521) | $400 → $525 (Feb $262 to Aug $647) |
| Varanasi, India | $12 → $26 (Aug $26 to Feb $27) | $45 → $45 (Feb $40 to Aug $46) | $130 → $165 (May $112 to Feb $206) |
| Varna, Bulgaria | $35 → $80 (Feb $61 to Aug $114) | $70 → $115 (Feb $106 to May $124) | $140 → not shown |
| Vatican City, Vatican | $75 → $170 (Feb $124 to May $202) | $150 → $255 (Feb $172 to May $355) | $420 → $800 (Feb $544 to May $1076) |
| Velikiy Novgorod, Russia | $12 → not shown | $45 → $55 (Feb $50 to May $60) | $100 → not shown |
| Venice, Italy | $90 → $190 (Feb $158 to May $242) | $160 → $245 (Feb $183 to May $410) | $400 → $820 (Feb $593 to May $1079) |
| Veracruz, Mexico | $30 → $45 (Feb $42 to May $47) | $70 → $85 (Feb $82 to May $85) | $150 → not shown |
| Verona, Italy | $70 → $130 (Feb $91 to May $169) | $130 → $210 (Feb $157 to May $272) | $320 → $370 (Feb $245 to Aug $456) |
| Victoria, Seychelles | $45 → $145 (May $137 to Feb $146) | $140 → $225 (Nov $199 to Feb $259) | $350 → $575 (Feb $541 to Nov $693) |
| Victoria Falls, Zimbabwe | $18 → $110 (Feb $107 to May $118) | $130 → $190 (Aug $113 to Feb $270) | $550 → not shown |
| Vienna, Austria | $60 → $105 (Feb $92 to May $118) | $120 → $160 (Feb $145 to May $206) | $300 → $595 (Feb $455 to May $755) |
| Vientiane, Laos | $15 → $17 (May $16 to Aug $18) | $45 → $40 (Feb $37 to Nov $43) | $120 → $80 (May $78 to Nov $106) |
| Vigan, Philippines | $25 → $30 (Feb $28 to Nov $33) | $45 → $45 (Aug $45 to May $47) | $112 → not shown |
| Vilnius, Lithuania | $40 → not shown | $90 → $110 (Feb $82 to May $146) | $170 → $240 (Feb $164 to May $272) |
| Visby, Sweden | $90 → $110 (Feb $66 to May $174) [3 hotels] | $160 → $125 (Feb $74 to May $172) | $260 → not shown |
| Viña del Mar, Chile | $20 → $105 (May $98 to Feb $109) | $70 → $135 (May $132 to Feb $155) | $180 → not shown |
| Vladimir, Russia | $15 → not shown | $35 → $80 (May $80 to Feb $80) | $70 → not shown |
| Vladivostok, Russia | $30 → not shown | $60 → $70 (Feb $65 to May $68) | $140 → not shown |
| Warsaw, Poland | $40 → $85 (Feb $70 to May $100) | $80 → $170 (Feb $108 to May $201) | $200 → $220 (Feb $166 to May $286) |
| Washington, D.C., United States | $110 → $140 (Feb $119 to May $160) | $200 → $260 (Aug $217 to May $413) | $450 → $555 (Aug $475 to May $864) |
| Weimar, Germany | $50 → $85 (Feb $83 to May $106) | $95 → $115 (Feb $102 to May $136) | $225 → not shown |
| Wellington, New Zealand | $60 → not shown | $120 → $95 (Aug $84 to Feb $120) | $280 → $160 (May $133 to Feb $193) |
| Weno, Federated States of Micronesia | $65 → – | $75 → no hotel price (too few listed online) | $180 → – |
| Whistler, Canada | $120 → not shown | $250 → $400 (May $207 to Feb $545) | $625 → not shown |
| Willemstad, Curaçao | $70 → $155 (May $133 to Feb $173) [4 hotels] | $160 → $200 (May $191 to Feb $217) | $400 → $435 (Aug $385 to Feb $685) |
| Windermere, United Kingdom | $70 → $170 (Feb $170 to Aug $215) | $150 → $250 (Feb $250 to May $265) | $375 → not shown |
| Windhoek, Namibia | $25 → $85 (Feb $82 to May $84) | $95 → $135 (Feb $136 to May $137) | $220 → not shown |
| Winnipeg, Canada | $65 → $140 (Feb $125 to May $151) | $120 → $170 (Feb $156 to May $201) | $260 → not shown |
| Wrocław, Poland | $38 → $75 (Feb $67 to May $79) | $75 → $105 (Feb $85 to May $125) | $200 → $135 (Feb $124 to May $163) |
| Wuyishan, China | $20 → – | $45 → no hotel price (too few listed online) | $122 → – |
| Würzburg, Germany | $55 → $105 (Feb $98 to May $107) | $110 → $125 (Feb $114 to May $152) | $250 → not shown |
| Xi'an, China | $20 → $25 (Feb $23 to May $28) | $55 → $55 (Feb $55 to May $58) | $130 → $110 (Feb $100 to May $122) |
| Xiamen, China | $25 → not shown | $60 → $90 (May $74 to Feb $93) | $130 → $115 (Feb $110 to May $137) |
| Yamoussoukro, Côte d'Ivoire | $20 → – | $45 → no hotel price (too few listed online) | $120 → – |
| Yangon, Myanmar (Burma) | $18 → not shown | $55 → $27 (Feb $25 to May $31) | $180 → $80 (Feb $67 to Nov $113) |
| Yangshuo, China | $12 → not shown | $40 → $40 (Feb $39 to May $43) | $150 → $135 (Feb $118 to May $148) [3 hotels] |
| Yangzhou, China | $20 → not shown | $55 → $55 (Feb $52 to May $63) | $130 → not shown |
| Yaoundé, Cameroon | $30 → not shown | $70 → $125 (Feb $100 to May $151) | $150 → not shown |
| Yaren, Nauru | $35 → – | $110 → no hotel price (too few listed online) | $220 → – |
| Yaroslavl, Russia | $25 → not shown | $45 → $65 (Feb $60 to May $73) | $90 → not shown |
| Yazd, Iran | $15 → – | $40 → no hotel price (too few listed online) | $90 → – |
| Yerevan, Armenia | $25 → $90 (Feb $86 to May $100) | $55 → $115 (Feb $90 to May $141) | $200 → $200 (Feb $156 to May $242) |
| Yogyakarta, Indonesia | $12 → $16 (Feb $15 to Nov $16) | $40 → $35 (Feb $29 to May $38) | $90 → $70 (Feb $64 to May $75) |
| Yokohama, Japan | $45 → $90 (Feb $69 to May $95) | $120 → $175 (Feb $159 to Aug $174) | $300 → $255 (Nov $238 to May $270) |
| York, United Kingdom | $55 → $165 (Feb $161 to May $168) | $140 → $245 (Feb $195 to Aug $273) | $320 → not shown |
| Zacatecas, Mexico | $25 → not shown | $60 → $70 (Feb $69 to May $69) | $180 → $135 (Feb $137 to Feb $137) [3 hotels] |
| Zadar, Croatia | $45 → not shown | $110 → $185 (Feb $136 to May $232) | $200 → not shown |
| Zagreb, Croatia | $45 → $100 (Feb $90 to May $107) [4 hotels] | $110 → $155 (Feb $128 to May $189) | $320 → $210 (Feb $169 to May $257) [4 hotels] |
| Zanzibar City, Tanzania | $25 → $45 (Feb $43 to May $48) | $90 → $100 (May $95 to Feb $104) | $300 → $220 (Nov $205 to May $273) |
| Zaragoza, Spain | $45 → $110 (May $87 to Feb $126) | $90 → $130 (Aug $108 to Feb $166) | $150 → not shown |
| Zhangjiajie, China | $12 → $24 (Feb $23 to May $26) | $28 → $45 (Feb $46 to May $48) | $175 → $85 (Nov $80 to May $89) |
| Zhangye, China | $18 → – | $40 → no hotel price (too few listed online) | $85 → – |
| Zhaoqing, China | $15 → – | $35 → no hotel price (too few listed online) | $140 → – |
| Zhoushan, China | $20 → – | $45 → no hotel price (too few listed online) | $135 → – |
| Zhuhai, China | $35 → $75 (Feb $67 to Aug $82) | $70 → $95 (Feb $91 to May $95) | $160 → $270 (Feb $244 to May $309) |
| Ziguinchor, Senegal | $25 → – | $40 → no hotel price (too few listed online) | $95 → – |
| Zurich, Switzerland | $140 → $220 (Feb $179 to May $245) | $250 → $365 (Feb $278 to May $381) | $550 → $1015 (Feb $889 to May $1188) |
| Ålesund, Norway | $80 → not shown | $160 → $140 (Feb $116 to Aug $263) | $300 → not shown |
| Århus, Denmark | $65 → $110 (Feb $102 to May $120) [3 hotels] | $150 → $190 (Feb $177 to May $202) | $230 → not shown |
| Çeşme, Türkiye | $30 → $95 (Feb $74 to May $129) | $90 → $170 (Feb $125 to May $209) | $315 → $405 (Feb $257 to Aug $570) |
| Şanlıurfa, Türkiye | $18 → $85 (Feb $65 to May $112) | $45 → $125 (Feb $104 to May $143) | $110 → $140 (Feb $137 to May $143) [3 hotels] |
