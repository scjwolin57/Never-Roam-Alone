# H8: browser check of the guides with no hotel price (2026-12-18)

Jeff, 2026-12-18: "for cities with sanctions, write a note that hotel prices aren't found online. For the others, do a browser check for as many as possible".

**Method:** Booking.com search pages, checked by hand in the browser, one page per guide: one night on Wednesday 19 May 2027, 2 adults, 1 room, USD. Property types: hotel, motel, resort, B&B, guesthouse, lodge. Only properties within 5 miles of the centre Booking uses are counted. The price is the total Booking shows, with no separate taxes line. A guide gets a figure from 5+ hotels, or from 3 to 4 hotels within 2x of each other (the same small-sample rule as the tiers). The figure is the median, rounded the same way as the tiers. It is stored as a labelled estimate (`hotel.est`), never as a measured price. Data: `_guidebuild/hotellinks/figures/booking_est.json`.

**Result:** 18 of 55 guides got a figure; 3 were held by the 2x rule; the rest have fewer than 3 hotels on Booking.com and stay empty.

## With a figure

| Guide | Estimate | Hotels | Prices found |
|---|---|---|---|
| Anshun, China | $45 | 5 | 36,39,44,66,132 (DoubleTree, Atour, Xiboen, Lavande, 半隐; Four Points and Zhiye 23 mi out) |
| Bahir Dar, Ethiopia | $30 | 5 | 15,19,30,38,41 |
| Cockburn Town, Turks and Caicos Islands | $175 | 3 | 150,174,248 (Grand Turk: Turks Head Inne, John's Place, Josie Cozy Corner) |
| Gondar, Ethiopia | $35 | 6 | 26,35,36,38,70,116 |
| Harar, Ethiopia | $26 | 5 | 5,24,26,45,58 (Ras Hotel Harar, Belayneh, Zubeyda, Muyadin, Efoyta Pension; search fell back to a property page, Booking listed these as Harar stays) |
| Jianshui, China | $35 | 3 | 32,36,43 |
| Kabul, Afghanistan | $40 | 6 | 19,35,38,41,60,81 |
| Kaifeng, China | $60 | 11 | 22,42,46,56,59,59,61,61,66,108,166 (within 5 mi; 1 at 6.1 mi not counted) |
| Kashgar, China | $55 | 16 | 20,30,33,34,41,48,52,55,55,57,59,67,69,72,82,85 (within 5 mi) |
| Laayoune, Western Sahara | $55 | 8 | 26,30,53,56,56,64,70,122 (within 5 mi; 2 at 13.5 mi not counted) |
| Monrovia, Liberia | $90 | 11 | 75,76,79,84,84,90,145,145,199,200,269 (within 5 mi; Ganta and 10+ mi not counted) |
| Najaf, Iraq | $50 | 5 | 32,50,51,70,200 (an apartment listing not counted) |
| Porto-Novo, Benin | $35 | 7 | 20,29.5,30,35,39,42,49 (one price per property; Okpèyèmi listed 3 times as $28/$20/$20, counted once at $20) |
| Stanley, Falkland Islands | $300 | 3 | 194,300,306 |
| The Valley, Anguilla | $915 | 5 | 230,700,917,1159,1259 (Anguilla Great House, Rendezvous Bay, Zemi Beach House, Aurora, CeBlue Villas; within 5 mi; 3 more 5.6-6.6 mi not counted) |
| Wuyishan, China | $80 | 10 | 27,42,56,67,78,85,88,112,114,126 (within 5 mi; Dahongpao Resort 7 mi not counted) |
| Yamoussoukro, Côte d'Ivoire | $45 | 7 | 23,29,36,44,44,66,200 (Résidence BEDEL listed twice, $24/$22, counted once at $23) |
| Zhoushan, China | $55 | 5 | 35,39,53,53,61 (Dinghai, within 5 mi; 15 more on Putuo/Zhujiajian islands 7-21 mi not counted) |

## No figure

| Guide | Why | Found |
|---|---|---|
| Agadez, Niger | fewer than 3 hotels | (unchanged) |
| Ashgabat, Turkmenistan | fewer than 3 hotels | 43 (6.4 mi out) |
| Asmara, Eritrea | fewer than 3 hotels | (unchanged with wider filter) |
| Axum, Ethiopia | 3-4 hotels more than 2x apart | 16,18,20,54 |
| Bamyan, Afghanistan | fewer than 3 hotels | (retry matched Bayan Lepas, Malaysia) |
| Bangui, Central African Republic | fewer than 3 hotels | (unchanged) |
| Brades, Montserrat | fewer than 3 hotels | (Montserrat: 0) |
| Cyangugu, Rwanda | 3-4 hotels more than 2x apart | 27,62,120,184 (within 1.3 mi; 5 more 14-17 mi out not counted) |
| Djanet, Algeria | fewer than 3 hotels | (only 1 luxury tent) |
| Enshi, China | fewer than 3 hotels | 24 (retry with wider filter; 2 more 19-25 mi out) |
| Funafuti, Tuvalu | fewer than 3 hotels | nothing |
| Ghardaïa, Algeria | fewer than 3 hotels | (3 listings: 1 named Mayotte hostel, 1 duplicate; not 3 hotels) |
| Hebron, Palestine | fewer than 3 hotels | nothing |
| Jamestown, Saint Helena | fewer than 3 hotels | 231 (Mantis St Helena) |
| Kangding, China | fewer than 3 hotels | 67 (others 16-30 mi out) |
| Khartoum, Sudan | fewer than 3 hotels | (Booking matched an Australian hotel; nothing in Khartoum) |
| Majuro, Marshall Islands | fewer than 3 hotels | 400 |
| Manzhouli, China | fewer than 3 hotels | 89 |
| Mek'ele, Ethiopia | fewer than 3 hotels | (only the Mekelle Hotel property page matched, $12, 1 listing) |
| Mogadishu, Somalia | fewer than 3 hotels | 45 (2 more at 5.1 and 5.8 mi, outside the 5-mile rule) |
| N'Djamena, Chad | fewer than 3 hotels | 263,187 |
| Nablus, Palestine | fewer than 3 hotels | 68,122 (rest are Ramallah, 22 mi) |
| Niamey, Niger | fewer than 3 hotels | 261,238 (2 more at 5.7 mi) |
| Pemba, Mozambique | fewer than 3 hotels | 202 (Raphael's Hotel shows $6,784, a bad listing; Chuiba Bay 5.4 mi) |
| Port Sudan, Sudan | fewer than 3 hotels | nothing |
| Saint Martin's Island, Bangladesh | fewer than 3 hotels | nothing |
| Saint-Pierre, Saint Pierre and Miquelon | fewer than 3 hotels | 150,307 |
| Sana'a, Yemen | fewer than 3 hotels | (1 listing 13.6 mi out) |
| Tamanrasset, Algeria | fewer than 3 hotels | nothing |
| Tarawa, Kiribati | fewer than 3 hotels | (Booking matched a Peru hostel; nothing in Kiribati) |
| Timbuktu, Mali | fewer than 3 hotels | nothing |
| Timimoun, Algeria | fewer than 3 hotels | 22 (Hotel Gourara 10.5 mi) |
| Weno, Federated States of Micronesia | fewer than 3 hotels | nothing |
| Yaren, Nauru | fewer than 3 hotels | (Nauru: 0) |
| Zhangye, China | fewer than 3 hotels | 51,376 |
| Zhaoqing, China | fewer than 3 hotels | 56 (2 more 11-15 mi out) |
| Ziguinchor, Senegal | 3-4 hotels more than 2x apart | 24,36,38,67 (2 more at 6.6-6.7 mi) |

## Sanctions note (no check run)

These guides get the note "Hotel prices for this city aren't found online." Iran, Cuba, Syria and North Korea were treated as the sanctioned countries.

Aleppo (Syria), Baracoa (Cuba), Cienfuegos (Cuba), Damascus (Syria), Hamadan (Iran), Havana (Cuba), Isfahan (Iran), Kashan (Iran), Kerman (Iran), Kermanshah (Iran), Mashhad (Iran), Pyongyang (North Korea), Qom (Iran), Santiago de Cuba (Cuba), Shiraz (Iran), Tabriz (Iran), Tehran (Iran), Trinidad (Cuba), Yazd (Iran)
