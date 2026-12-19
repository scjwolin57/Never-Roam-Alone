# Hotel price figures: definition (approved by Jeff 2026-12-14, as drafted: neighborhood areas, card wording (a); amended 2026-12-15: low and high season figures, see Amendment)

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

## Amendment 2026-12-15: low and high season figures (approved by Jeff)

Jeff: "what if we showed a peak season and off season rate?" (for the hotel card's figures and the tier figures, not hotel rates), then "Yes, amend it". Reason: one year-round figure fits no season in seasonal cities. San Sebastián Comfort is $82 in February and $365 in August against one figure of $144, so a good 4★ at $86 in winter (Hotel Arrizul Congress, Gros) was read as Budget.

| Part | Definition |
|---|---|
| **Date figure** | For each tier and each of the 4 dates: the median price across the tier's hotels on sale that night. A date counts only with 3+ hotels on sale and at least half as many as the tier's best date (the existing date rule). |
| **Low season / High season** | The lowest and the highest of the tier's counted date figures, each with its month. Seasons come from the prices, not the calendar (Phuket's high season shows in February and November). With one counted date, one figure is shown, not a range. |
| **Year-round figure** | The figure defined above (median of the date figures) stays in `hotel.b`, `cost.hotel`, `hotel.h`. It feeds the daily cost estimator, the finder and the directory cost sort, which keep needing one number. It is no longer shown on the hotel card. |
| **Estimates** | A tier estimated by the ratio method gets its low and high from the city's Comfort low and high × the same ratio, flagged as estimated. |
| **Order check** | Budget < Comfort < Luxury on each date with all three; a break is listed for review, never forced. |
| **Hotel picks** | Each pick is compared with the tier figures of the date it was priced on (cut-offs halfway between that date's figures). The neighborhood searches run on 19 May 2027, a figure date, instead of 20 Jan (19 May, not 17 Feb: February misses hotels closed for winter, e.g. Santorini Comfort 11 on sale in Feb, 27 in May; Jeff, 2026-12-15). A tier with no figure on that date uses its year-round figure and is noted. |
| **On the card** | *(Replaced 2026-12-18, Jeff: header "Hotel Room · Estimated Nightly Price", the bubble calls them estimates ("these figures are estimates"); a Low season / High season switch, one line per tier: tier, three-month range of that tier's own low or high month (Feb = Jan–Mar, May = Apr–Jun, Aug = Jul–Sep, Nov = Oct–Dec), price; square boxes, Low first; the info bubble says each range is priced from one Wednesday and one Saturday in its middle month.)* Was: each tier shows "Low season (<month>) $X · High season (<month>) $Y". No hotel's own rate is shown anywhere. The info text says the figures come from 4 sampled nights across the year, so a short peak (Christmas, a festival) can fall between them. Wording approved in the preview (H12). |
| **Data** | Per guide: low and high figure and month for each tier, beside the year-round figure; exact keys and sheet columns set in CITY_SCHEMA.md in the H8 change (2 figures and 2 months per tier). |
| **Cost** | No extra searches or calls: the 4 dates are already priced for the year-round figure. |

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

## Amendment 2026-12-15 (2): Budget includes unrated hotels (approved by Jeff)

Budget = Agoda hotels, inns and guesthouses rated 1 or 2 stars **or with no star rating**, priced at or below the guide's Comfort figure. Hostels, apartments and serviced apartments stay out. Every guide's Budget is re-measured by this rule (Agoda only, no searches). Reason: under the star-only rule Budget was worked out, not measured, in 433 of 893 guides.


## Amendment 2026-12-15 (3): pooled typical price (approved by Jeff)

A guide with no tier measured gets one pooled "Typical price" from every hotel, inn and guesthouse in the area, any star or none (Agoda first, else Google with no star filter), same date rules. The card shows only measured tiers; a guide with nothing measured shows no hotel price and says too few hotels are listed online. The cost estimator and finder use the nearest measured figure for a missing tier inside the math only. (decisions.md 2026-12-15)

## Amendment 2026-12-15 (4): price floor (approved by Jeff)

Comfort is worked out first with no bounds and anchors the others: Luxury counts only hotels priced at or above the Comfort figure, Budget only hotels at or below it. Budget prices under half the Budget figure are checked for the room sold; a bunk, dorm or bed in a shared room does not count. (decisions.md 2026-12-15)

## Amendment 2026-12-15 (5): star screening (approved by Jeff)

Comfort and Luxury count only properties Agoda types as Hotel or Resort; other types with 3 to 5 stars go to a backup list (`hotel-star-backup-2026-12-15.csv`). A 5 star needs an Agoda guest score of 8.5 or higher (no score = out). A hotel with 2 or more warning signs is out (Agoda and Google 2+ stars apart; a guesthouse-type word in the name; under 20 reviews as a second sign only). Hotels on the review list (`hotel-star-review-2026-12-15.csv`) stay out until Jeff's call is written to `star_overrides.json`. Comfort has no second price trim (option B). (decisions.md 2026-12-15)

## Amendment 2026-12-16: small samples and duplicate listings (approved by Jeff)

| Part | Rule |
|---|---|
| **Minimum** (replaces the line above) | 5 hotels in the tier as before. If neither Agoda nor Google reaches 5, Agoda with 3 or 4 hotels is accepted when the dearest costs no more than 2 times the cheapest. Neighborhoods first, then the city; each hotel priced on 2+ of the 4 dates; 2+ nights with 3+ hotels on sale. |
| **Duplicates** | A hotel Agoda lists twice under two IDs counts once, in every tier: the same name (accents, "hotel", "the", "de" and similar words set aside) within 400 m, or one name inside the other within 30 m ("Hotel Chopin" and "Hotel Chopin Grands-Boulevards Paris"). A brand-tier word in the difference keeps them apart (ibis budget Bern Expo and ibis Bern Expo are two hotels). Copies found by hand that the rule misses are listed by Agoda ID in `figures/same_hotel.json` (Gateway Madurai, Skostredet Bergen, Regent Petite France Strasbourg and its annex). |
| **Card** | A tier from 3 or 4 hotels says so in the hotel card's info bubble ("based on 3 to 4 hotels"). It is a measured price, not an estimate. |

(decisions.md 2026-12-16; dry run `hotel-small-sample-2x-dryrun-2026-12-16.md`)

## Amendment 2026-12-16 (2): after taxes and fees (approved by Jeff)

Every figure is the price after taxes and fees, what a traveler pays per night. Agoda's API gives prices before taxes and fees, so each Agoda tier is multiplied by the guide's tax factor: the median of Google Hotels' after-tax / before-tax price over the hotels in that guide's Google Hotels results (saved results with 5+ priced hotels, else one search for 19 May 2027). Google tiers are already after tax. One factor per guide, for all three tiers. A guide with no tax data is flagged and its Agoda tiers stay before tax until checked. Expedia check behind this: `hotel-expedia-saturday-check-2026-12-16.md`.

(decisions.md 2026-12-16; `figures/tax.py`, `figures/tax_factor.json`)

## Amendment 2026-12-17: all eight nights (approved by Jeff)

| | |
|---|---|
| **Nights** (replaces the four Wednesdays) | Eight one-night stays: a Wednesday and a Saturday in each season. Wednesdays 17 Feb, 19 May, 18 Aug, 17 Nov 2027; Saturdays 20 Feb, 22 May, 21 Aug, 20 Nov 2027. Weekday prices alone under-read leisure cities (Las Vegas Comfort $70 on Wednesdays, $260 on Saturdays). |
| **Hotel price** | A hotel counts when it is priced on 2+ of the 8 nights in 2+ different months; its price is the median of its nights. (With one night a month, "2+ nights" already meant 2+ seasons; a Wednesday and Saturday in the same month do not count as two seasons. Without this, Mecca's Budget figure came from February alone, Ramadan 2027.) |
| **Tier figure** | The median of the night figures (each night needs 3+ hotels on sale, and at least half as many as the best night), over up to 8 nights; the qualifying nights must fall in 2+ different months. |
| **Low and high season** | A season is a month. Its figure is the mean of that month's Wednesday and Saturday night figures (the one night when only one qualifies). Low season is the cheapest month, high season the dearest, so one month is never both. |
| **Google tiers** | Use the same Wednesday and Saturday nights as Agoda (17/20 Feb, 19/22 May, 18/21 Aug), same wording for both (Jeff, 2026-12-17). Google Luxury counts only hotels with a Google guest score of 4.3 of 5 or higher. Orlando is searched as "hotels in Orlando, Florida". |
| **Unrated chain hotels** | The 396 listed in `hotel-unrated-dropped-2026-12-16.csv` stay out (Jeff, 2026-12-17). |
| **Vatican City tax** | Uses Rome's tax factor, x1.146 (Jeff, 2026-12-17). |

(decisions.md 2026-12-17; check behind it: `hotel-expedia-saturday-check-2026-12-16.md` section 3)


| **Guides with no price from Agoda or Google** *(added 2026-12-18, Jeff)* | Sanctioned countries (Iran, Cuba, Syria, North Korea): no figure; the card says "Hotel prices for this city aren't found online." Every other guide: a Booking.com browser check (one night, Wed 19 May 2027, 2 adults; hotel, motel, resort, B&B, guesthouse or lodge within 5 miles of the centre; the total Booking shows). Figure from 5+ hotels, or 3 to 4 within 2x; median, tier rounding. Stored as `hotel.est` with the source and date, a labelled estimate, never a measured price. Fewer hotels: no figure, the card says too few hotels are listed online. |
| **Card for a Booking.com estimate** *(added 2026-12-18, Jeff)* | One "Typical price" line, no season switch; the bubble says it is an estimate from Booking.com for one night in May 2027, with the checked date. Feeds the estimator as Comfort. |
