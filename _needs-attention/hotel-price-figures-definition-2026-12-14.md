# Hotel price figures: definition (approved by Jeff 2026-12-14, as drafted: neighborhood areas, card wording (a))

**The question:** do you approve this definition for the three hotel price figures (Budget, Comfort, Luxury), so they can be re-measured for all 893 guides by one method?

Nothing changes on the site or in the sheet until you approve. Parts marked **(choose)** need your pick.

## Why

- The figures are `hotel.b` (Budget), `cost.hotel` (Comfort) and `hotel.h` (Luxury) in citydata, and "Hotel $/night (budget / mid / high-end)" in the sheet.
- CITY_SCHEMA.md only says "budget/high hotel USD/night". There is no source, date or method, which breaks rulebook §4.2.
- The guide calls them "Nightly Avg ... citywide averages", but nothing says how they were worked out.
- Against real Google prices in the 25 pilot cities (one January night), they look skewed:
  - Luxury runs high: 1.34× the market price on median; Santorini 3.6×, Nha Trang 3.4×.
  - Budget runs low: 0.8× on median; Phuket 0.31×.
  - Comfort is mixed: San Sebastián 2.1×, Phuket 0.55×.
- They feed the hotel card, the daily cost estimator (city guide, finder, directory cost sort) and, if adopted, the price-based hotel tiers.

## The definition

| Part | Definition |
|---|---|
| **What it measures** | The typical price of one night in a standard double room for 2 adults, at hotels of that star level in the guide's neighborhoods. It is the price on the big booking sites (Agoda, which matches Booking.com and Expedia), not the cheapest seller anywhere (Jeff, 2026-12-14). |
| **Tiers** | Budget = 1★ and 2★ hotels. Comfort = 3★ and 4★. Luxury = 5★. Half stars round down, as the picks do. Hostels, apartments, serviced apartments, aparthotels, capsule hotels and holiday parks are left out. |
| **Where** | Hotels inside the guide's neighborhood search areas (the same areas the picks use, `_guidebuild/hoodpicks/areas/`). **(choose)** Or the whole city, which matches today's "citywide" wording but mixes in airport and suburb hotels that readers don't stay in. |
| **Dates** | 4 nights, one per quarter, matching the guide's seasons: a Wednesday in mid-February, mid-May, mid-August and mid-November, all within the next 12 months. |
| **Source** | Agoda's partner API (free; star level and nightly rate for each hotel), using the hotels in Agoda's data file. Where Agoda has too few priced hotels (Russia, and any city under the minimum below), Google Hotels through SerpApi (12 searches per city: one per tier per date). |
| **Statistic** | For each hotel, the median of its prices across the dates it was on sale. Then the **median** across hotels of that tier. A median, not an average, so one $900 suite or one $8 room doesn't pull the figure. |
| **Minimum** | At least 5 hotels in the tier, each priced on at least 2 of the 4 dates. If the neighborhoods fall short, widen to the whole city. If that still falls short, see Estimates below. |
| **Estimates** | A tier still under the minimum gets an estimate: the city's Comfort figure × the median ratio for that tier (Budget ÷ Comfort, or Luxury ÷ Comfort) across the measured guides in the same country, else the same region. It is flagged in the data (`hotel.est`, for example `["h"]`) and shown on the card with "est." and how it was worked out, like the taxi estimates. |
| **Rounding** | Nearest $1 under $30, nearest $5 from $30 up. |
| **Order check** | Budget < Comfort < Luxury must hold. A city that breaks it is listed for review, never forced into order. |
| **As-of** | Month checked and the 4 dates, stored with the figures and in the sheet. |
| **Re-run** | Once a year, the whole column in one commit, never city by city (§4.2). |

## What changes where (after approval)

1. **CITY_SCHEMA.md:** this definition replaces "budget/high hotel USD/night".
2. **citydata:** new values for `hotel.b`, `cost.hotel` and `hotel.h`; new `hotel.est` (only where estimated) and `hotel.asof`.
3. **Sheet:** the three "Hotel $/night" columns get the new values; new columns for "Hotel est" and "Hotel as-of". Parity check reads 0.
4. **Hotel card wording (choose):**
   - (a) "Hotel Room · Nightly Avg" becomes "Hotel Room · Typical Nightly Price". The info text becomes: "The middle price of hotels at each star level in this guide's neighborhoods, on 4 nights across the year, from Agoda (checked <month>). Prices vary by season and neighborhood."
   - (b) Keep "Nightly Avg" and only change the info text. The trouble: a median is not an average, so the label would be slightly wrong.
5. **Daily cost estimator:** daily costs shift in every city, mostly down at Luxury and up at Budget. This affects the city guide, the finder budget math and the directory's cost sort. Nothing in their code changes; only the inputs do.
6. **add_city.py / add-city skill:** a new city gets its figures by this method.

## Cost and time

- Agoda: about 11,000 free calls (893 guides × 3 tiers × 4 dates, up to 30 hotels per call), about 4 hours at a gentle pace.
- Google Hotels fallback: 12 searches per city that needs it. Russia's guides are about 100 searches; the total depends on how many cities fall short of the minimum, and the pilot will show it.

## How it would run

1. Pilot on the same 25 cities. You see old vs new figures side by side before anything is written.
2. Then all 893 in batches of 25, sheet and citydata together, committed per batch.

## Decisions needed

1. Approve the definition? Yes / change: ______
2. Where: the neighborhood areas, or the whole city?
3. Card wording: (a) "Typical Nightly Price", or (b) keep "Nightly Avg"?
