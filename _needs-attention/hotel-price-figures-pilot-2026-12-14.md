# Hotel price figures: pilot, old vs new (2026-12-14, re-run with fixes)

*Measured by the definition approved 2026-12-14 (`hotel-price-figures-definition-2026-12-14.md`), with the fixes below. Nothing is written to citydata or the sheet yet. Dates: Wednesdays 17 Feb, 19 May, 18 Aug, 17 Nov 2027; 2 adults; USD. Agoda partner API (free) first; Google Hotels (SerpApi, prices after taxes) where Agoda had under 5 priced hotels.*

Sources for the 75 figures: Agoda 52, Google 12, labelled estimate 11. No city breaks Budget < Comfort < Luxury.

| City | Budget old → new | Comfort old → new | Luxury old → new | Source (B / C / L) | Hotels priced (B / C / L) |
|---|---|---|---|---|---|
| Amsterdam | 80 → **120** | 160 → **200** | 380 → **340** | Agoda / Agoda / Agoda | 38 / 49 / 17 |
| Beppu | 40 → **40** | 100 → **85** | 250 → **145** | Agoda / Agoda / Agoda | 6 / 20 / 12 |
| Bogotá | 20 → **24** | 90 → **80** | 220 → **195** | Google / Agoda / Agoda | 5 / 44 / 20 |
| Chengdu | 20 → **27** est. | 60 → **55** | 180 → **95** | est. / Agoda / Agoda | - / 26 / 22 |
| Cusco | 20 → **40** | 70 → **90** | 200 → **275** | Agoda / Agoda / Agoda | 19 / 50 / 6 |
| Florianópolis | 30 → **40** | 70 → **100** | 200 → **160** | Google / Agoda / Google | 10 / 23 / 5 |
| George Town | 18 → **27** | 45 → **55** | 220 → **115** | Agoda / Agoda / Agoda | 39 / 48 / 22 |
| Gold Coast | 60 → **75** est. | 150 → **150** | 400 → **245** | est. / Agoda / Agoda | - / 21 / 13 |
| Kyiv | 28 → **40** est. | 70 → **70** | 190 → **300** | est. / Agoda / Google | - / 14 / 8 |
| Lijiang | 18 → **22** est. | 45 → **45** | 130 → **125** | est. / Agoda / Agoda | - / 13 / 13 |
| Lima | 35 → **40** | 80 → **80** | 160 → **170** | Google / Agoda / Agoda | 6 / 51 / 18 |
| Maputo | 25 → **50** est. | 90 → **100** | 180 → **180** | est. / Agoda / Agoda | - / 7 / 10 |
| Marrakech | 30 → **35** | 70 → **90** | 250 → **225** | Google / Agoda / Agoda | 7 / 38 / 45 |
| Nha Trang | 12 → **17** | 35 → **35** | 180 → **70** | Agoda / Agoda / Agoda | 12 / 46 / 47 |
| Phuket | 22 → **28** | 55 → **55** | 200 → **140** | Agoda / Agoda / Agoda | 21 / 49 / 37 |
| Poznań | 35 → **50** | 70 → **100** | 190 → **235** est. | Google / Agoda / est. | 6 / 22 / - |
| Quito | 20 → **26** | 75 → **65** | 280 → **145** | Google / Agoda / Agoda | 6 / 35 / 10 |
| Saint Petersburg | 22 → **27** est. | 55 → **45** | 130 → **230** | est. / Google / Google | - / 8 / 10 |
| San Sebastián | 85 → **105** | 170 → **145** | 380 → **340** est. | Agoda / Agoda / est. | 10 / 28 / - |
| Santiago | 40 → **35** | 90 → **100** | 190 → **205** | Google / Agoda / Agoda | 10 / 49 / 10 |
| Santorini | 70 → **100** | 180 → **165** | 540 → **380** | Google / Agoda / Agoda | 12 / 17 / 14 |
| Singapore | 65 → **65** | 140 → **130** | 330 → **315** | Agoda / Agoda / Agoda | 10 / 46 / 26 |
| Split | 45 → **80** est. | 120 → **130** | 250 → **305** | est. / Agoda / Agoda | - / 21 / 5 |
| Stuttgart | 70 → **70** est. | 120 → **115** | 280 → **270** est. | est. / Agoda / est. | - / 25 / - |
| Yokohama | 45 → **55** | 120 → **130** | 300 → **180** | Agoda / Agoda / Agoda | 5 / 34 / 9 |

## Estimates (tier still short after neighborhoods, whole city and Google)

- Chengdu, Budget: $27 = Comfort $55 × 0.49 (Budget÷Comfort, median of 6 measured guides, region)
- Gold Coast, Budget: $75 = Comfort $150 × 0.49 (Budget÷Comfort, median of 17 measured guides, all pilot guides)
- Kyiv, Budget: $40 = Comfort $70 × 0.60 (Budget÷Comfort, median of 4 measured guides, region)
- Lijiang, Budget: $22 = Comfort $45 × 0.49 (Budget÷Comfort, median of 6 measured guides, region)
- Maputo, Budget: $50 = Comfort $100 × 0.49 (Budget÷Comfort, median of 17 measured guides, all pilot guides)
- Poznań, Luxury: $235 = Comfort $100 × 2.35 (Luxury÷Comfort, median of 5 measured guides, region)
- Saint Petersburg, Budget: $27 = Comfort $45 × 0.60 (Budget÷Comfort, median of 4 measured guides, region)
- San Sebastián, Luxury: $340 = Comfort $145 × 2.35 (Luxury÷Comfort, median of 5 measured guides, region)
- Split, Budget: $80 = Comfort $130 × 0.60 (Budget÷Comfort, median of 4 measured guides, region)
- Stuttgart, Budget: $70 = Comfort $115 × 0.60 (Budget÷Comfort, median of 4 measured guides, region)
- Stuttgart, Luxury: $270 = Comfort $115 × 2.35 (Luxury÷Comfort, median of 5 measured guides, region)

## Method fixes made in this re-run (all inside the approved definition; no new searches beyond 8)

1. **Wrong star left out.** A hotel priced above the next tier's figure is a likely wrong star and is not counted (Marrakech: 5 luxury riads listed as 1★ by Agoda, such as Kssour Agafay at $268). Marrakech Budget went from $100 (above Comfort) to $35.
2. **Price per night, not per hotel.** The figure is now the median price on each of the 4 nights (over the hotels on sale that night), then the middle of those nights. A hotel closed or sold out on a night just drops out of it. Santorini Comfort went from $315 (next to Luxury) to $165.
3. **Thin nights skipped.** A night counts only if at least 3 hotels, and at least half as many as on the best night, are on sale. Far-off dates list few hotels and mostly the dearer ones (Amsterdam Budget: 53 hotels priced in February, 6 in November).
4. **Right city.** The Google search for "Saint Petersburg" returned St. Petersburg, Florida. Every hotel must now lie inside the city's own area, and the search retries with the country name.

A first version of fix 2 gave a closed night the hotel's cheapest price. It pulled figures down everywhere (San Sebastián Comfort $155 → $90), because a sold-out night is not a closed night, so it was dropped.

## Taxes (checked on 125 hotels priced on both, same night, 20 Jan 2027)

Google's price includes taxes and fees. Agoda's runs 8% above it at the median (middle half: 0.94× to 1.28×), so the two agree overall. The exception is Latin America, where Agoda runs well above Google: Quito 1.61×, Bogotá 1.52×, Cusco 1.40×, Santiago 1.30×, Florianópolis 1.25×. A likely cause is Agoda adding sales tax that foreign visitors don't pay in Colombia, Peru, Ecuador and Chile, but that isn't confirmed. Effect: a Latin American city measured on Agoda reads high, and one mixing sources (Bogotá: Budget from Google, Comfort from Agoda) has its tiers further apart than they really are.

## Still open before the full run

1. ~~**Latin America and Agoda's price**~~ settled 2026-12-14: the figure is the price on the big booking sites, Agoda everywhere (Jeff: "Big sites, Agoda"). The pilot figures above already use it.
2. **Country → region table** for the estimate step (the pilot used a hand list of 22 countries).
3. **Applying:** CITY_SCHEMA.md, citydata, the sheet (with "Hotel est" and "Hotel as-of" columns), the card wording "Typical Nightly Price", add_city.py, in one change, batches of 25.

## Effect on the site (once applied)

The hotel card's three prices change, and so do the daily cost estimates (city guide, finder, directory cost sort) built from them. Luxury mostly falls (Nha Trang 180 → 70, Quito 280 → 145, Yokohama 300 → 180); Budget mostly rises (Cusco 20 → 40, Split 45 → 80 est., Amsterdam 80 → 120).

## Why Agoda reads higher in Latin America (looked into 2026-12-14, 8 SerpApi searches)

Google's own page for each hotel lists every seller's price for the same night (20 Jan 2027, after taxes):

| Hotel | Hotel's own site / cheapest sellers | Booking.com | Expedia | Agoda |
|---|---|---|---|---|
| Linden Hotel, Amsterdam (control) | $105-115 | $121 | $115 | API $108 |
| Novotel Parque 93, Bogotá | $86-113 | $113 | $110 | API $115 |
| Hotel de la Opera, Bogotá | $117-128 | $172 | $165 | **$172 on Google**; API $165 |
| Estelar Suites Jones, Bogotá | $69-75 | $95 | $90 | - |
| Hilton, Bogotá | $170-198 | $211 | $211 | - |
| Casa San Blas, Cusco | $99 | $103 | $99 | **$111 on Google**; API $81 |
| LK Design, Florianópolis | $212-234 | $262 | $246 | API $257 |
| Porto Madero, Florianópolis | $96 | $124 | $96 | - |

**What this shows:**
- Agoda is not overpriced. In Latin America its price matches Booking.com and Expedia, the big booking sites.
- Google's "lowest price" is the cheapest seller it finds. In Europe all sellers sit within a few dollars, so it hardly matters. In Latin America the hotel's own site and discount resellers (Super.com, trivago deals, Traveluro, Reserving) often sell 20-40% below the big sites. That spread is the whole gap.
- Tax is a likely part of it in Colombia and Peru (foreign visitors don't pay VAT, and the hotel's own price may leave it out), but Brazil has the same spread with no such exemption, so it is mostly seller pricing.
- Agoda's prices also moved since November: Hotel de la Opera was $232 on 22 Nov and is $165 now; Casa San Blas $137 then, $81 now.

**So the choice is what the figure should mean:**
- (a) **The price on the big booking sites** (what a reader sees when they click our Agoda or Expedia link): use Agoda everywhere, no Latin America exception. Google-fallback tiers in Latin America will read on the low side, since only its cheapest-seller price is available without one more search per hotel.
- (b) **The cheapest price you can find**: use Google everywhere, about 12 searches per guide for all 893 (about 10,700).
