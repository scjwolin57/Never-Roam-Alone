# Hotel price figures: Expedia check, taxes and Saturday nights (2026-12-16)

Asked by Jeff: "yes, run the expedia check and saturday night", then "use after-tax prices everywhere". Read only: nothing on the site changes.

## 1. Expedia check

27 guides (Paris, Rome, Prague, Lisbon, Kraków, Edinburgh, New York, Las Vegas, Seattle, Toronto, Mexico City, Bogotá, Lima, Buenos Aires, Cusco, Bangkok, Tokyo, Hanoi, Denpasar, Kuala Lumpur, Seoul, Dubai, Istanbul, Marrakech, Cape Town, Sydney, Strasbourg). In each Agoda tier, 3 of the counted hotels (cheapest, middle, dearest) were looked up on Google Hotels for the same Wednesday night. Google's seller list gives that night's price on Expedia, Agoda and Booking.com, before and after taxes. No booking site was read directly. 240 searches.

| | Result |
|---|---|
| Hotels looked up | 240 |
| Found on Google by name | 180 (60 not matched by name, left out) |
| With an Expedia price | 109 |
| Our Agoda price vs Agoda's own price on Google, before tax | the same (median ratio 1.01) |
| Expedia before tax vs ours | the same (median 1.00, middle half 0.89 to 1.04) |
| Expedia after tax vs ours | 10% higher (median 1.10) |
| Booking.com after tax vs ours | 12% higher (median 1.12) |

**What it means:** the prices agree across the big sites. The gap was taxes and fees: Agoda's API gives prices before them, the Google Hotels fallback tiers (161) gave prices after them. So two tiers on one card could be on different bases.

## 2. Taxes and fees (decided: after tax everywhere)

Each guide now has one tax factor: the median of Google Hotels' after-tax / before-tax price over the hotels in that guide's Google results. 429 guides from saved results, 425 from one new search each (467 searches in all, including 3 retries). Agoda prices are multiplied by it before any tier bound or figure is worked out; Google prices already include tax.

| | Guides |
|---|---|
| Tax factor found | 854 |
| Typical factor | 1.11 (middle half 1.07 to 1.15) |
| No tax data (Google shows no prices: Iran, Cuba, Syria, North Korea, Sudan, Afghanistan, Pacific islands and similar) | 39, of which only Vatican City has Agoda figures; flagged |
| Factor 1.0 (foreign visitors exempt from VAT, as in Colombia and Peru, or tax already in the price) | about 105 |

Check against the hotel-by-hotel seller lists in the 27 sample guides: the city factor matches within 7% in 25 of 27 (median ratio 1.00). The two exceptions are Bogotá and Lima (city factor 1.0, seller lists 1.19 and 1.10): Google shows US visitors the VAT-exempt price there, which is what a foreign visitor pays.

Highest factors: Maldives (Malé) 1.37, the Netherlands (Amsterdam 1.34, Rotterdam 1.28, Utrecht 1.31), Bahrain 1.33, Edinburgh 1.23, Cancún 1.22.

**Effect on the figures** (all 893 guides, Wednesday nights, `figures/all_v5/`):

| | Before tax (all_v4) | After tax (all_v5) |
|---|---|---|
| Typical change, Agoda tiers | | Budget +12%, Comfort +12%, Luxury +10% |
| Tiers out of order | 0 | 0 |
| Empty tiers | 970 | 976 |

Six tiers no longer qualify, because the Google hotels counted for them were cheaper than the tier below once that tier included tax: Luxury in Brazzaville, Kinshasa, Lusaka, Salamanca and San Diego, and Budget in León (Nicaragua). Before this fix, four guides (San Diego, Zagreb, Zacatecas, León) had tiers out of order.

## 3. Saturday nights

Same method and rules as the after-tax Wednesday set (all_v5), with one Saturday night in each season: 20 Feb, 22 May, 21 Aug, 20 Nov 2027. Agoda prices only (free). No Google searches were spent, so a tier that leans on Google reads short on Saturday alone; the comparison below uses only tiers priced from Agoda on both nights.

**Saturday only vs Wednesday only** (tiers from Agoda both times):

| Tier | Tiers compared | Middle change | Middle half | Up more than 15% | Down more than 15% | Up more than 30% |
|---|---|---|---|---|---|---|
| Budget | 502 | none | 0% to +14% | 115 | 22 | 60 |
| Comfort | 713 | none | −3% to +13% | 164 | 41 | 89 |
| Luxury | 285 | none | −7% to +8% | 49 | 30 | 30 |

Most cities price the same either night. About 1 guide in 5 is much dearer on Saturday, and a few business cities are cheaper:

- Dearer on Saturday (guide's middle change): Jerez de la Frontera ×2.9, Las Vegas ×2.7, Nagoya ×2.4, Niagara Falls ×2.4, Kaohsiung ×2.3, Liverpool ×2.2, Cardiff ×2.0, Reno ×2.0, Banff ×1.9, Hiroshima ×1.8, Belfast ×1.8, Brugge ×1.8. Japanese and Taiwanese cities, UK cities, US leisure cities and resort towns.
- Cheaper on Saturday: Brasília ×0.5, Oranjestad ×0.66, Bremen ×0.70, Montreal ×0.73, Ottawa ×0.74, Nantes ×0.76, Frankfurt ×0.81.
- Tiers out of order on Saturday: 0.

**All eight nights (Wednesday + Saturday) vs Wednesday only**:

| Tier | Tiers compared | Middle change | Up more than 15% | Down more than 15% | Filled, Wednesday only | Filled, all eight nights |
|---|---|---|---|---|---|---|
| Budget | 524 | none | 74 | 25 | 549 | 595 |
| Comfort | 720 | none | 92 | 33 | 784 | 793 |
| Luxury | 295 | none | 31 | 23 | 370 | 388 |

Empty tiers drop from 976 to 903 with eight nights, because more hotels have a price on at least 2 nights. Tiers out of order: 0.

| Guide | Wednesday only (B / C / L) | Saturday only | All eight nights |
|---|---|---|---|
| Las Vegas | 65 / 70 / 360 | 150 / 260 / 625 | 115 / 155 / 390 |
| Reno | 75 / 80 / – | 145 / 165 / – | 100 / 115 / – |
| New Orleans | 115 / 190 / 470 | 140 / 250 / 585 | 160 / 195 / 615 |
| Miami | 135 / 190 / 825 | 225 / 275 / 600 | 215 / 260 / 820 |
| Tokyo | 105 / 155 / 510 | 140 / 205 / 595 | 120 / 185 / 510 |
| Paris | 185 / 260 / 750 | 195 / 255 / 800 | 180 / 235 / 805 |
| Bangkok | 27 / 70 / 175 | 27 / 75 / 180 | 26 / 70 / 180 |
| Seattle | 185 / 290 / 455 | 175 / 235 / 410 | 195 / 235 / 400 |

Odd moves to look at before writing (eight nights vs Wednesday): Mecca ×2.0, Positano ×1.8, Cortina ×1.7 up; Mykonos ×0.58, Sanya ×0.60, Mardin ×0.61 down. Seasonal resorts swing because a hotel open only some weekends changes which hotels qualify.

Prices are after tax (section 2). Files: `figures/all_sat/` and `figures/all_both/`, built by `figures/sat_run.py`.

**Question for Jeff:** which nights should the card figure use? Recommended: all eight (Wednesday and Saturday in each season). It stops weekday-only prices under-reading leisure cities like Las Vegas, and it fills 73 more tiers. This changes the definition, so it needs your yes, a decisions.md row and an amendment.
