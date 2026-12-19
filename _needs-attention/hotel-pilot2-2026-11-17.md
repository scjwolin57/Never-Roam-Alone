# Hotel pilot part 2: stopped at the first test, a decision for Jeff (2026-11-17)

*Plan: `hotel-resourcing-plan-2026-10-01.md` (sections 3, 4, 9.9). Part 1: `hotel-pilot1-2026-10-06.md`.
Nothing was written to the site, the sheet or citydata.*

## What we know now

| Item | Finding |
|---|---|
| Link | Works. `https://www.expedia.com/partnernetwork/p/gp/camref:1101l6uv7b/destination:<URL-encoded hotel page>` opened Hotel Casa Fuster with Partnerize tracking (TODO A5b). |
| Feed | None. Partnerize Content tab, Expedia US: Feed 0 (Jeff's screenshot). |
| Plain script requests to Expedia | Refused (HTTP 429). Only a real browser gets pages. |
| One Expedia search in Chrome (Amsterdam, Jordaan, 2 adults, 13 Jan 2027) | Each result card has the name, hotel ID, guest score, review count and nightly price. **Star class is not on the card** unless the search is filtered by stars. Results spread far past the neighborhood (Schiphol, 7 mi), so "in the hood" still has to come from our own map data. |
| Reads this route needs | About 3 star-filtered searches per neighborhood (Luxury, Comfort, Budget): about 350 for the 25-city pilot, about 10,700 for all 893 cities (estimate: 3,580 neighborhoods x 3). |

## Why I stopped

Expedia's terms ban scraping and any "extraction, repurposing and/or aggregation" of its content (11.1.21,
11.1.22). Reading hundreds of search pages by script, from your Chrome, on an account approved five weeks
ago, is close to that line. The plan already said (9.9): run with no Google, count the page reads, and come
back with the number before going further. This is that number.

## Options

| | Route | Expedia reads (pilot / all) | Cost | Risk |
|---|---|---|---|---|
| A | Expedia searches in the browser, star-filtered, first page only, slow pace | ~350 / ~10,700 | $0 | Highest: bulk reading of search pages is what 11.1.21-22 forbid; the account could be closed |
| B | Ask Expedia (expedia.support@partnerize.com) in writing whether reading search results to choose which hotels to link is allowed, then run A or C | none until they answer | $0 | Lowest; waits on their answer |
| **C (proposed)** | Google Places ranks the Overture candidates (rating, reviews, open), then **one Expedia hotel page per final pick**, the same page a person opens to make a link; it confirms the star class, price and address | ~350 / ~10,700 single hotel pages, no search pages | Google: ~116 calls for the pilot (about $5, November's free calls are used up); ~3,600 calls for all (about $150, or free over several months) | Low: one page per linked hotel is normal affiliate use; nothing from Expedia is stored except the page address |

Recommendation: **C for the pilot, and send B at the same time.** If Expedia says search reads are fine, the
full run can drop Google.

## Question

Which route: A, B, C, C plus B, or D (Agoda, below)? C spends money on Google (about $5 for the pilot), so it needs your yes.

## Added the same day: Agoda has the feed Expedia lacks (option D)

Jeff asked whether Agoda was the better choice for this step. Checked 2026-11-17:

| Item | Finding | Source |
|---|---|---|
| Agoda Content API, Feed 5 (hotels, per city) | Per hotel: `hotelId`, `hotelName`, `starRating`, `latitude`, `longitude`, `ratingAverage`, `numberOfReviews`, `accommodationType`, `hotelUrl`. No price, no street address in Feed 5 (another feed may hold addresses; not verified) | developer.agoda.com/demand/docs/content-api (updated 2026-11-12) |
| Access | Token and site ID issued through an Agoda account manager; eligibility not stated | same page |
| Refresh | Data file: refresh at least weekly; feed: full weekly, partial daily | same page |
| Links | Built from the hotel ID plus our partner code (no per-link tool needed) | `_done/hotel-affiliate-programs-2026-09-24.md` |
| Referrer tracking | Agoda credits by HTTP referrer; site sends `strict-origin-when-cross-origin`, so our domain is passed | netlify.toml line 336 |

With Feed 5, stars, location, score and review count come from a file, so the three hotel tiers need no
partner page reads and no Google. Only the price check (G7) still needs a source (Agoda's Lite API search
returns prices by hotel ID; its PDF could not be read, not verified).

**D. Agoda main for the three hotel tiers, Expedia as the backup for a hotel Agoda lacks.** This reverses
decisions.md 2026-10-02 (Expedia main) and answer 11 (Expedia's property class is the star). Costs: Agoda
can close the account after 6 months with no stays (8.1.4); US$200 payout minimum; clause 4.4.1 (Hotel
Brands and SEO) needs a written answer before signing; no Agoda account yet; feed access depends on an
account manager.

## Jeff's Agoda account, checked 2026-11-17 (read only)

Jeff is already an Agoda affiliate. In his dashboard (Tools):

| Tool | What it gives | Status |
|---|---|---|
| Hotel Data File | Agoda's hotel inventory as a zip download: hotel details and GPS coordinates; the hotel IDs the API needs | Available now; not downloaded (size unknown, needs Jeff's OK) |
| API (Affiliate Lite API, doc v1.0 2018) | "Hotel List Search": up to a list of `hotelId`s plus dates and 2 adults returns `starRating`, `reviewScore`, `reviewCount`, `dailyRate` (USD), and a `landingURL` already carrying our `cid`. "City Search" by `cityId`, up to 30 results, filters for minimum stars and review score | Self-serve: "Get Access Now", pick the CID, API key shown. Key not yet issued or read |

So every step of the plan has an Agoda source with no page reads and no Google: candidates and location from
the data file (checked against our neighborhood areas), star, score, reviews and price from the API for a
fixed stay, and the link from `landingURL` (or built from the hotel ID and CID). The API returns 403 if the
request quota is exceeded; the quota is not stated, so the pilot runs slowly and records any 403.

## What Jeff needs to do for D

1. Say yes to D (Agoda main, Expedia backup). It reverses decisions.md 2026-10-02.
2. In Agoda Partners, Tools > API: "Get Access Now", select the CID, then put the site ID and API key in
   `.env` yourself as `AGODA_SITE_ID=` and `AGODA_API_KEY=` (never in chat).
3. OK for me to download the Hotel Data File (one zip from Agoda's partner site, size unknown).
4. Before links go live: ask Agoda (Submit a ticket) whether clause 4.4.1 ("SEO activities ... in respect
   of ... Hotel Brands") covers editorial pages that name hotels.

## Decided 2026-11-17: D (Jeff: "Yes, Agoda main")

Agoda is the main link partner for Luxury, Comfort and Budget; Expedia (Partnerize link pattern) is the backup
for a hotel Agoda lacks; Hostelworld stays for Shared room. The star is Agoda's `starRating` (half stars round
down; none = not a hotel-tier pick). All other 2026-10-02 rules stand.

**Pending decisions.md row:** the task board blocked the edit because decisions.md holds another live task's
uncommitted changes ('Finder bucket-list tour links', session a1060cfa). The row goes in as soon as that task
commits or hands the file over; until then this section is the record.

## Hotel Data File downloaded (2026-11-17, Jeff's OK)

- File: Agoda Partners > Tools > Hotel Data File, one zip (299 MB; 1.5 GB CSV inside), dated 2026-11-17 08:38.
  Kept in `_guidebuild/hotellinks/agoda/raw/` (gitignored), with a slim copy of the 20 columns we use
  (`agoda_slim_2026-11-17.csv`, 326 MB). Descriptions and photos are not used.
- 1,278,161 properties, all with coordinates. Columns include `hotel_id`, `hotel_name`, former name, address,
  `city_id`, `star_rating`, `latitude`, `longitude`, `accommodation_type`, chain and brand, `url`.
- **Scores, review counts and prices in the file are too sparse to use**: in Amsterdam, Stuttgart and Chengdu
  the median hotel shows 0 reviews and `rates_from` is empty. So the score gate (8.0+, 100+ reviews) and the
  price band must come from the API (Hotel List Search returns `reviewScore`, `reviewCount`, `dailyRate`).
  The API key is still needed (A5d step 1).

First look at supply (rough: hotel-type properties with a star rating within 1.2 km of each neighborhood
point; the pilot uses the real area rules):

| Tier | Neighborhoods with 1+ | With 3+ | Median per neighborhood |
|---|---|---|---|
| Luxury (5 star) | 93 of 116 | 66 | 3.5 |
| Comfort (3-4 star) | 107 of 116 | 103 | 28 |
| Budget (1-2 star) | 89 of 116 | 71 | 4 |

79 of 116 neighborhoods have all three tiers before scores and prices are checked. Where a tier has none,
the plan's order applies (Expedia backup, then "Just outside" within 300 m, then empty and logged).

## Pilot part 2 results (2026-11-18)

Run: `_guidebuild/hotellinks/pilot2.py` on the 25 pilot cities, 116 neighborhoods, 348 tier slots.
Agoda Lite API: 456 calls (30 hotels per call, about 1 a second), no blocks. $0, no Google, no Expedia pages.
Every pick with its numbers, beside today's pick: `hotel-pilot2-picks-2026-11-18.md`.

| | Luxury | Comfort | Budget | All |
|---|---|---|---|---|
| Slots filled, rules as approved (100+ reviews) | 45 | 68 | 19 | **132 of 348 (38%)** |
| If the review minimum were 50 | 59 | 84 | 25 | 168 (48%) |
| If it were 25 | 63 | 90 | 27 | 180 (52%) |

Why slots stay empty (rules as approved, 216 empty):

1. **No bookable rate.** About 60% of the hotels in Agoda's file return no rate on either test night
   (20 Jan or 19 May 2027). Checked one at a time and on another date: Agoda answers "No search result", so
   they are listed but not sold. They fail G1 honestly.
2. **Few Agoda reviews.** Agoda's review counts are far lower than Expedia's outside Asia (Pulitzer
   Amsterdam: 132 on Agoda, 1,005 on Expedia). The 100-review bar empties most Latin American and many
   European slots.
3. **Thin Agoda inventory outside Asia.** Saint Petersburg: 0 hotels (Agoda does not sell Russia).
   Florianópolis 0 of 15, Maputo 1, Quito 1, Bogotá 2, Kyiv 2.
4. **Budget has few star-rated hotels.** Many budget places (riads, guesthouses, minsu) have no star on
   Agoda: 1,212 hotel-type properties without a star sit inside the pilot neighborhoods (Marrakech 221,
   Santorini 181, Chengdu 157). Rule 11 keeps them out.

By region (filled of slots, rules as approved): Asia-Pacific 77 of 126 (61%); Europe 32 of 114 (28%,
Amsterdam 12 of 15 is the exception); Latin America 14 of 78 (18%); Africa 9 of 30.

Spot checks: picks are in the right neighborhoods and plausible (Hotel Estheréa, Pulitzer, Sir Albert in
Amsterdam; Radisson Blu Carré Eden in Gueliz; Casa Pucllana in Miraflores). 15 of the 132 new picks are today's
pick under another spelling.

## Decisions for Jeff

1. **Review minimum on Agoda's scale:** keep 100, or lower to 50 (+36 slots) or 25 (+48)? Agoda's counts
   run 5-10x below Expedia's in Europe and the Americas, so 100 on Agoda is a much higher bar than intended.
2. **Empty slots after Agoda (about 170-215 of 348):** fill with the Expedia backup (one Expedia hotel page
   per slot, found by our own candidate list, so no search-page reading), leave them empty and logged, or
   keep today's pick in that slot (today's picks are valid but were never ranked)?
3. **Budget places with no star** (riads, guesthouses): allow them into Budget when their price fits the
   city's Budget band, or keep rule 11 (no star = not a hotel tier)?

Nothing is on the site or in the sheet. The pilot is complete; the full run waits on these three answers.

## Other programs checked for hotel data, 2026-11-21 (Jeff: "any other recommended affiliate programs")

The need now is a legitimate source of star, score, review count and availability per hotel, plus a link.
The 2026-09-24 comparison covered link programs only.

| Program or source | Gives hotel data? | Fit | Source (2026-11-21) |
|---|---|---|---|
| Booking.com, Managed Affiliate Partner (Demand API) | Yes: details, review scores, availability by hotel | Best fit if granted; needs an account manager contract | developers.booking.com/demand/docs/getting-started/prerequisites |
| Trip.com (Jeff already has an affiliate account, used for car links) | Partner API for "qualified affiliates" only (secondary); 30-day window, hotels about 5.5% | Ask Trip.com's affiliate team whether a hotel feed or API is open to us | apify.com/memo23/trip-com-scraper (secondary); trip.com/partners |
| Tripadvisor Content API | Rating, review count, address (hotel class not confirmed); 5,000 free calls a month, card on file, display rules | Not a link partner; a possible free second check in place of Google. Display rules must be read first | tripadvisor-content-api.readme.io |
| LiteAPI (Nuitée) | Yes: starRating, guest rating, reviews by hotel ID | Booking engine (bookings taken on our site), not an affiliate link. Not a fit | docs.liteapi.travel |
| Amadeus Self-Service | n/a | Shut down 17 July 2026 | phocuswire.com |
| Travelpayouts / Hotellook | n/a | Hotellook closed 20 Oct 2025; dropped by Jeff 2026-09-18 | support.travelpayouts.com |
| Stay22 | Links only, keeps up to 70% | Fallback only (as 2026-09-24) | 2026-09-24 comparison |

## Options from Jeff's screenshot, checked 2026-11-21

| Option | What it gives | Problems | Verdict |
|---|---|---|---|
| SerpApi Google Hotels | Per search about 20 hotels: hotel class (number), overall rating, review count, rate per night, GPS, property token; filter by class. Google Hotels lists hotels with live offers, so a hit is bookable now | Free plan 100 or 250 searches a month (sources differ, not verified); our need is about 350 for the pilot, about 10,700 for all, so the full run needs a paid plan. It scrapes Google: Google's suit against SerpApi lost twice (July, Nov 2026) but is not over | Best data of anything checked; only option that is not our own scraping |
| Apify Booking.com / Tripadvisor scrapers | Stars, scores, prices, about $1.50-5 per 1,000 results, $5 free credit a month | Scraping Booking.com breaks its terms while Jeff is applying to its affiliate program; Tripadvisor has an official free API instead | Not recommended |
| Makcorps | Prices across OTAs | No star field found; free tier about 30 calls; paid from about $350 a month | Not a fit |

## Pilot part 3: property list first, from Google Hotels (2026-11-21)

Jeff: list the properties first, then pick the programs. Run: `_guidebuild/hotellinks/pilot3.py`, SerpApi free plan
(234 of 244 searches: 116 plain, 118 star-filtered for empty tiers; 10 left this month). Full list:
`hotel-pilot3-list-2026-11-21.md`.

| | Luxury | Comfort | Budget | All |
|---|---|---|---|---|
| Google Hotels list | 53 | 73 | 22 | **148 of 348 (43%)** |
| Agoda pilot (18 Nov) | 45 | 68 | 19 | 132 (38%) |
| Either one | | | | 199 (57%) |

- Star: Google shows the class for 135 of the 148 picks; the other 13 use Agoda's star. Where both exist they
  agree on 96 of 108 picks (89%); the 12 that differ are flagged and need a check before going live.
- Why slots stay empty: one search returns 20 hotels across the whole city, so a hood gets a median of 10
  star-rated hotels; Budget hotels often show no rate or a low rating; 14 Luxury slots fail the price band.
- China: Lijiang 0 of 12, Chengdu 1 of 12 (Google is weak in China).
- 20 of the 148 picks are today's pick.

### Step 2a: does Agoda sell the 148 picks? (2026-11-22)

`_guidebuild/hotellinks/pilot3_agoda.py`: each pick matched to Agoda's hotel file (name and 200-400 m), then the Lite
API asked for 9 Dec 2026, 20 Jan and 19 May 2027 (11 calls, $0). Three name matches were wrong and removed by hand
(Novotel Bogotá Parque 93, Montebelo Girassol Maputo, Barceló Palmeraie Oasis); the Novotel "star differs" flag was
caused by that wrong match.

| Region | Picks | Sold on Agoda |
|---|---|---|
| Asia-Pacific | 40 | 39 |
| Europe | 58 | 46 (50 outside Russia: 46) |
| Latin America | 35 | 29 |
| Africa | 15 | 13 |
| **All** | **148** | **127 (86%)** |

- Agoda's earlier weakness in Europe and Latin America was its review counts, not what it sells: with Google
  choosing, Agoda sells 46 of 50 non-Russian European picks.
- Saint Petersburg (8 picks): Agoda does not sell Russia. Expedia and Booking.com left Russia in 2022 (not
  re-checked); no link partner known. Decision for Jeff: show the hotel with no link, or leave the slot empty.
- 13 picks outside Russia are not sold on Agoda: they need Expedia (next check) or the next hotel down.
- Flags: Globe Runner Kyiv is a hostel (Rooms & Dorms) and should leave Budget; Theoxenia (Santorini) matched an
  Agoda name that differs, same property not confirmed.

### Step 2b: Expedia for the picks Agoda does not sell (2026-11-22)

First, 3 of the 13 were on Agoda after all under the right ID (Google's pin was 0.4 km+ from Agoda's): Novotel
Bogotá Parque 93, Barceló Palmeraie Oasis Resort, DoubleTree Santiago Vitacura, all on sale (Agoda now 130 of 148).
The Novotel star flag is cleared (4 on both). The other 10: Expedia page found by web search, then one page each in
Chrome for 20 Jan 2027 (7 pages, no search pages). Star read from the page's "Property class".

| Pick | Expedia class | Bookable 20 Jan | Expedia score | Result |
|---|---|---|---|---|
| Hotel Rosales Plaza, Bogotá | 4 (Google 4) | yes, $100-194 | 9.2 | Expedia link |
| Bewiki, Florianópolis | 3 (Google 3) | yes, $71-106 | 9.4 | Expedia link |
| Gran Hotel Bolívar, Lima | 3 (Google 3) | yes, $100-184 | 7.8 | weak: under the proposed 8.0; next hotel down instead |
| Pensión Kursaal, San Sebastián | 2 (Google 2) | yes, $75-86 | 9.2 | Expedia link |
| Montebelo Girassol, Maputo | 3.5 (Google 4) | yes, $117-189 | 9.0 | Expedia link (same tier either way) |
| Traffic Hotel, Poznań | 2 (Google 2) | yes, $38-45 | 8.4 | Expedia link |
| Adagio Neckarpark, Stuttgart | none (aparthotel) | yes, $69-89 | 9.4 | flag: aparthotel, star only from Agoda (1) |
| Casa Tunki, Cusco | | | | hostel on Expedia (dorm beds): remove from Budget |
| Montreal Hostal, Lima | | | | no Expedia page found |
| ตึกเก่าภูเก็ต, Phuket | | | | no Expedia page found |

Where all 148 picks stand:

| | Picks |
|---|---|
| Sold on Agoda | 130 |
| Not on Agoda, bookable on Expedia | 5 clean + 2 flagged (Gran Hotel Bolívar, Adagio) |
| No link partner: Saint Petersburg (Russia) | 8 |
| Removed or no page: Casa Tunki (hostel), Montreal Hostal, ตึกเก่าภูเก็ต | 3 |

Expedia's class matched Google's star on 5 of 6 classed hotels; Montebelo 3.5 vs 4 lands in Comfort either way.

## Booking.com through CJ, read in Jeff's CJ account (2026-12-14, read only)

| Item | Finding |
|---|---|
| Program | "Booking.com North America" (CJ advertiser 7864295), active; joined CJ 13 May 2026; serviceable area US and Canada |
| Commission | 4% on hotel bookings ("Booking NA Action"); flights $2 an order, cars 3.8-6%, attractions 4%, airport taxis 4% |
| Tracking | In-session only: a booking counts only if made in the same browser visit as the click ("we do not use cookie tracking") |
| Commission base, unclear | The terms define the accommodation "Transaction Fee" as "the amount received by Booking.com from the supplier". If the 4% is of that fee and not of the room price, it is far less than Agoda's or Expedia's. Ask CJ or Booking before relying on it |
| Hotel data | None. Products page with "My Advertisers Only": 0 products, so Booking supplies no hotel catalog on CJ. The Demand API needs a direct Managed Affiliate Partner contract, not CJ |
| Links | Deep links to any Booking page: the deep link box on the CJ home page, the Deep Link Generator bookmarklet, or by script with a CJ personal access token (developers.cj.com; Link Search API). No token made |
| Rules that touch us | No iframes; no online targeted advertising or "unfair influence of third-party platforms" for Booking's brands or hotels' brands (same kind of clause as Agoda 4.4.1); no links on sites with unmoderated user content (ours is moderated); no voucher codes |

Fit: Booking adds a third link option but no data, and the weakest tracking of the three (same visit only).
The plan (Google Hotels picks, Agoda main link, Expedia backup) does not change.

## Jeff's calls on the pilot, 2026-12-14 (decisions.md)

1. Rating bar kept (Google 4.2+ / 200+ reviews; Expedia 8.0+). Gran Hotel Bolívar (Lima) dropped at 7.8.
2. A pick no partner sells stays on the guide with no link (Saint Petersburg, 8 picks). Jeff is looking at Russian booking partners.
3. Aparthotels are excluded. Adagio Neckarpark (Stuttgart) dropped.
4. No-star budget places: open. The 2026-10-02 rule already says a property with no star does not qualify, so they stay out unless Jeff changes it.
5. SerpApi spend for the full run: open.
6. Booking 4% basis (what the commission is calculated on): Jeff said "not now" on 2026-12-14.

## Tests on 2026-12-14 (price-based tiers, Budget-only search, city price figures)

- **Price-based tiers** (Luxury 5★, else 4★ filler; Comfort and Budget by price; cut-offs halfway between the city figures), run on saved results, 0 searches: 148 → 194 of 348 filled (Budget 22 → 52). 37 of 52 Budget picks are 3★ to 5★. Of 154 empty slots: 74 good hotels at the wrong price, 33 no candidate, 27 too few reviews, 16 rating under 4.2, 4 no price.
- **5★ hotels rejected as too cheap:** 38, nearly all 5★ on both Google and Agoda (Hyatt Regency Nha Trang, Hilton Colón Quito, Swissôtel Quito, Vinpearl). Real 5★ hotels; the city Luxury figure is the problem.
- **Budget-only search** (sorted cheapest first, capped at the Budget cut-off, Google 4.0+ filter), 25 searches in Florianópolis, Split, Gold Coast, Phuket and Marrakech: Budget 2 → 6 of 25. Two of the 4 new picks are the wrong kind (Tucano House Backpackers, a hostel; Angus O'Tool's Irish Pub). Remaining blockers: too few reviews and no price. Not worth one search per neighborhood.
- **City price figures** (`hotel.b`, `cost.hotel`, `hotel.h`; sheet "Hotel $/night (budget / mid / high-end)") have no written definition, source, date or method in CITY_SCHEMA.md (§4.2 gap). Against the median Google price by star in the pilot (one night, 20 Jan 2027): Luxury figures run high (median 1.34×; 12 of 20 cities over 1.3×; Santorini 3.6×, Nha Trang 3.4×, Quito 2.7×, Chengdu 2.6×), Budget figures run low (median 0.8×; Phuket 0.31×, Chengdu 0.38×), Comfort is mixed (1.18×; San Sebastián 2.1×, Phuket 0.55×). One January night is low season in some cities (Santorini), so the comparison is a sign of skew, not a measurement.

## Trip.com affiliate account, read in Jeff's account (2026-12-14, read only)

- Tools in the account: Deep link, Promotion (top deals, hot sellers), Promotion Center, Search Box, Static Banner, Dynamic Banner, "Make my booking". Account pages: profile, bank details, sites. **No data feed, no API, no token.**
- So the direct program is links only: any Trip.com hotel page can be made a tracked link (the same tag the 32 car-rental links already use). Good as the booking link for the 50 China guides; it cannot supply stars, reviews or prices to pick hotels.
- A hotel data feed and API are listed on Trip.com's program on the **Awin** network, a separate route (would need an Awin account and Trip.com's approval there). Not checked further.
- China hotel picks therefore come from Agoda's hotel file and API (free), with the review bar for China still to be set.

## Shared room tier from current sources (test 2026-12-14, read only, 0 SerpApi searches)

Hostelworld wants more traffic before it approves the site. Test: can Agoda fill the Shared room tier?

- Agoda's data file lists 10,589 hostels worldwide.
- 25 pilot guides: hostels (Agoda type "Hostel", or "hostel" / "backpacker" in the name) inside the guide's area, with a bar of Agoda rating 8.0+ and 50+ Agoda reviews. Then one free Agoda price call (1 adult, 2027-05-19), and a check that the cheapest room is a dorm bed ("Bed in 6-Bed Dormitory", "1 Person in 14-Bed Dormitory - Mixed").
- Result: 28 of 116 neighborhood slots have a hostel that passes the bar and sells a dorm bed on Agoda (24%). 17 of 25 guides have at least one somewhere in the city.
- Strong: Phuket 4/5, Singapore 3/5, Amsterdam 3/5. Empty or nearly: Stuttgart, Kyiv, Quito, Florianópolis, Maputo, Saint Petersburg, Cusco.
- Why Latin America fails: Agoda lists the hostels (Cusco 26, Florianópolis 35) but they have almost no Agoda reviews (Pariwana Cusco 22, Floripa Hostel 5), so the 50-review bar fails. Google reviews for the same places would pass many of them (that costs SerpApi searches).
- Some hostels sell only private rooms on that date (THIS HO(S)TEL "Cube Room", Terra Sagrada "Single Room"); those are not shared rooms.

### Google reviews as the hostel bar (test 2026-12-14, 25 SerpApi searches, 84 left)

One Google Hotels search per pilot guide ("hostels in <city>, <country>"), kept if inside the city box and a hostel by name or Agoda type; Agoda dorm-bed check as before (1 adult, 2027-05-19).

| Neighborhood slots filled (of 116) | Count |
|---|---|
| Agoda bar only (8.0+, 50+ Agoda reviews, dorm bed) | 28 |
| Agoda bar or Google bar 4.2+ / 200+ reviews (50+ in towns under 100k), dorm bed on Agoda | 33 |
| Agoda bar or Google bar 4.0+ / 50+, dorm bed on Agoda | 36 |
| Hoods with any hostel passing Google 4.2 / 200, whatever the link | 29 |

- Google found 251 hostels in the 25 guides; 116 of them are not on Agoda at all (Kokopelli Barranco 4.8 / 2,564, Black Llama Cusco 4.9 / 2,763, Viajero Cusco 4.7 / 2,596).
- Google's reviews rescue some Agoda-listed hostels with thin Agoda reviews (Pariwana Cusco: Google 4.5 / 1,757, Agoda 22 reviews).
- The main limit is where hostels are: most neighborhoods have no well-reviewed hostel at all, so a full tier is not possible from any source. One search per city returns about 20 properties; a search per neighborhood might find a few more (about 116 searches for the pilot).

## Trip.com hotel link test (2026-12-14, Jeff's deep link, read only)

- Jeff's Deep link tool link (`trip.com/t/...`) opens Shangri-La Hotel Chengdu (Trip.com hotel 425825) with `Allianceid=10986851`, Jeff's `SID` and `trip_sub3`. The Allianceid and SID are the same as the car links' `TRIPCOM_TAG` in city-main.js (SID compared by hash, not printed).
- A link we build ourselves works the same: `https://www.trip.com/hotels/detail/?hotelId=<id>&curr=USD&<tag>&trip_sub1=hotelcard` opened the same hotel with a price, kept the tag, and Trip.com set its `Union` tracking cookie. No dates in the link, so it never goes stale.
- Open step: each China pick needs its Trip.com hotel ID. The list page ignores a `keyword=` parameter, and there is no data feed. Likely route, untested: Google Hotels' detail view for a pick lists its sellers with links; Trip.com's link there carries the hotel ID (1 SerpApi search per China pick).

### Trip.com hotel ID for a pick: tested on one (2026-12-14, 1 SerpApi search, 83 left)

- Pick: Grand Hyatt Chengdu (Jinjiang / Chunxi Road, Luxury). One Google Hotels detail search with the pick's saved token lists 29 sellers, Trip.com among them at $149.
- Google gives Trip.com two links: a free booking link (`/travel/lodging/clk`) and a paid ad (`/aclk`). Only the free one was used, and only its first redirect was read (no page load): it points to `us.trip.com/hotels/redirect`, whose next redirect names `hotelid=4395895` (with Google's own Trip.com tag, not ours).
- `trip.com/hotels/detail/?hotelId=4395895` opens "Grand Hyatt Chengdu (Chunxi Road Taikoo Li)", No. 8 Chunxi Road South, Jinjiang District, with prices. Right hotel; our link is that address plus our tag.
- Works. Cost: 1 search per China pick (about 50 guides x up to 4 tiers x up to 5 neighborhoods, fewer in practice). Caution: each read follows Google's free booking link once, which Google counts as a click toward Trip.com; ad links are never followed.
- Method chosen (Jeff left it to me, 2026-12-14): read only Google's first redirect (the hotel number is already in it), never Trip.com's; free booking links only; a few seconds between requests; stop at the first "verify you're human" page. decisions.md 2026-12-14.

## Search plan for the full run (2026-12-14, after the 15,000-search purchase)

Jeff: "make sure we optimize this process as much as possible to not waste searches". Measured by replaying the pilot's cached searches (no searches spent).

**Where the pilot wasted searches**

| Step | Pilot searches | What came back |
|---|---|---|
| Price fallback (H8) | 108 for 23 short tiers | The November 2027 date returned no prices in 21 of 23 tiers (Google does not price that far ahead yet). 7 tiers had fewer than 5 qualifying hotels on the first date and none of them reached 5. Saint Petersburg ran twice (the plain name matched Florida first). |
| Extra class searches for empty tiers (H9) | 119 run, 18 more not run (quota out) | 8 picks gained, about 1 per 15 searches. |
| Hostel search (H10) | 25, one per guide | Saint Petersburg has no Agoda hostel in any neighborhood, so its search could not add a pick (the dorm bed is checked on Agoda). |

**Rules for the full run**

1. Every search is cached. The 25 pilot guides keep the pilot's query wording and dates, so they cost nothing again. A code change is rebuilt from the cache, never re-searched.
2. Price fallback: query "hotels in <city>, <country>" from the start (no second run for a name clash). Search the first date. Stop that tier there if fewer than 5 qualifying hotels show (pilot: 7 of 7 such tiers failed anyway). Otherwise search February, May and August only. November 2027 stays an Agoda date but gets no Google search until Google prices it; the definition already takes each hotel's median over the dates it was priced.
3. H8's Google results also go into H9's candidate pool: more candidates, no extra searches.
4. H9 extra class searches go first only where the free Agoda file shows a qualifying property of that tier in that neighborhood (Agoda 8.0+, 50+ reviews). In the pilot that is 40 searches instead of 137, keeping 6 of the 8 gained picks. The other empty tiers are searched last, only with the budget that is left after H10, so no pick is lost to save searches.
5. H10: one hostel search per guide only where Agoda lists a hostel in at least one of its neighborhoods.
6. Trip.com hotel number (mainland China): only for final picks, never for runners-up, and never twice for the same hotel.
7. Before each batch of 25, a dry run prints the exact number of searches it will spend. The account counter is logged at the start and end of every batch. The run stops with 50 searches in reserve.

**New estimate** (3,525 placed neighborhoods in 893 guides)

| Step | Before | After |
|---|---|---|
| H8 price fallback | about 3,000 to 3,300 | about 1,700 |
| H9 one search per neighborhood (pilot cached) | about 3,400 | about 3,400 |
| H9 extra class searches, Agoda-backed first | about 4,000 | about 1,200 |
| H9 Trip.com numbers, final China picks | about 400 | about 400 |
| H10 hostels | about 900 | about 850 |
| Re-checks | about 1,100 | about 400 |
| **Total** | **about 12,000 to 12,300** | **about 8,000** |

That leaves about 7,000 of the 15,000 for the remaining extra class searches (step 4) and anything that goes wrong. These are estimates from 25 guides; each batch logs its real count.

## Test of today's rules and fixes 1 and 2 (2026-12-14, 25 pilot guides, 348 slots)

Script `_guidebuild/hotellinks/pilot4.py` (results in `pilot4/`). The rules applied: the measured price figures, price tiers, Comfort first with a 3★ floor, Luxury 5★ else the 4★ backup, Budget in band else the lowest-price backup, a price ladder in each neighborhood, the Agoda bar for mainland China. The price-figure fallback results were added to the candidate pool.

| Run | Luxury | Comfort | Budget | Filled of 348 | Searches |
|---|---|---|---|---|---|
| Star tiers (pilot 3) | 53 | 73 | 22 | 148 (43%) | 234 (earlier) |
| Price tiers (earlier test) | | | | 194 (56%) | 0 |
| Today's rules, saved results only | 71 | 74 | 85 | 230 (66%) | 0 |
| + fix 1 (Agoda price when Google shows none) | 72 | 75 | 85 | 232 (67%) | 0 |
| + fix 2 (name search for the best Agoda hotel of an empty tier) | 81 | 81 | 89 | **251 (72%)** | 58 |

- Of the 251: 11 Luxury picks are the 4★ backup (10 "bar", 1 "none") and 21 Budget picks are the lowest-price backup.
- Checks: 0 ladder breaks, 0 hotels in two slots, 0 Comfort picks under 3★.
- Fix 1 added little (2 picks) because the fallback results already gave most hotels a Google price on another date.
- Fix 2: 58 searches, 19 more slots filled (about 1 per 3 searches, against 1 per 15 for the old class-filtered searches). 35 searches opened the hotel directly, 21 returned a short list, 2 returned nothing. A returned hotel is placed by its own map point and passes the same gates, so a wrong match cannot become a pick in the wrong place.
- 58 searches were spent against the "about 40" estimate (the plan listed 58 empty slots with an Agoda candidate).
- Still empty: 97 slots (reasons not yet broken down).

### Update 2026-12-15: serviced apartments out, Agoda match fixed, a price-date problem found

- Serviced apartments and campsites excluded (Jeff; decisions.md 2026-12-15).
- **Bug fixed in the test script:** the Agoda name match counted city, neighborhood and generic words, so some hotels were paired with a different Agoda hotel nearby (Hotel Associa Shin-Yokohama with Courtyard Shin-Yokohama; Novotel Parque 93 with Salvio Parque 93; Riad Dar Zelda with Riad Dar Kleta; Chunxi Hotel with Hilton Garden Inn). A wrong match gives the wrong star, the wrong China review bar and, later, a link to the wrong hotel. The match now uses only the distinctive words of each name. One pair is still doubtful: Barceló Palmeraie Oasis Resort with Palmeraie Oasis Camp (Barceló).
- Result: 245 of 348 (was 251): 14 picks dropped (7 serviced apartments or campsites, the rest from corrected matches), 6 new.
- **Hotel Arrizul Congress, Gros, San Sebastián (Jeff's pin, 2026-12-15):** in the candidate list, 4★, Google 4.3 with 712 reviews, passes the review bar. Left out of Comfort and Luxury by its price: $86 on Google for 20 Jan 2027 and $78 on Agoda for 17 Feb (Agoda showed no rate for May, Aug or Nov). San Sebastián's Comfort cut-off is $125 (halfway between the Budget figure $105 and the Comfort figure $145), so it counted as a Budget candidate and lost Budget to Leonardo Boutique (4.7, 851 reviews). Cause: the city figures are a median over Feb, May, Aug and Nov, but each hotel is priced on one January night, San Sebastián's cheapest season. Gros has no Comfort or Luxury pick as a result.

## Pilot re-run on 19 May 2027 with season figures (2026-12-15)

Script `_guidebuild/hotellinks/pilot5.py`, picks in `hotel-pilot5-picks-2026-12-15.md`. Season figures per tier from the saved Agoda prices (Google fallback where Agoda was short); each hotel priced on 19 May only and compared with that night's tier figures.

| Run | Luxury | Comfort | Budget | Filled of 348 | Searches |
|---|---|---|---|---|---|
| 20 Jan, one year-round figure (pilot 4 after the fixes) | 79 | 80 | 86 | 245 | 58 |
| 19 May, season figures, saved and new results | 70 | 88 | 79 | 237 | 116 |
| + fix 1 | 70 | 88 | 78 | 236 | 0 |
| + fix 2 | 81 | 92 | 84 | **257 (74%)** | 56 |

- 172 searches in all (14,942 → 14,770). Checks: 0 ladder breaks, 0 hotels in two slots, 0 Comfort under 3★, 0 serviced apartments.
- Still empty: Luxury 35, Comfort 24, Budget 32. 11 Luxury picks are the 4★ backup, 23 Budget picks the lowest-price backup.
- 7 tiers have no season figure (too few hotels on any date): Gold Coast, Split and Maputo Budget; Stuttgart Budget and Luxury; Poznań and San Sebastián Luxury. They use the year-round figure.
- Hotel Arrizul Congress (Gros): Google lists it on 19 May with no price and Agoda has no rate that night, so it is not on sale for that date and cannot be compared. Gros Comfort is now Hotel Villa Eugenia (3★, $237; May Comfort band $177 to $293).

### Empty slots: Luxury ceiling removed, second results page tested (2026-12-15)

Why the 91 empty slots were empty (saved results, 0 searches): price outside the band or the ladder 31, the only good hotel already used in another tier 25, Agoda lists one Google did not show 8, not on sale 19 May 4, under the review bar 12, no hotel of that kind at all 11.

| Step | Filled of 348 | Searches |
|---|---|---|
| 19 May run | 257 | 172 |
| No Luxury ceiling (decisions.md 2026-12-15) | 263 | 0 |
| Second page of Google results for the 28 neighborhoods short of candidates | **265 (76%)** | 28 |

- 13 Luxury picks are now above the old ceiling, all real top hotels (Hotel Maria Cristina, Four Seasons Lion Palace, InterContinental Phuket, Marina Bay Sands, Jnane Tamsna).
- Second pages filled 2 slots for 28 searches (1 per 14). Not worth it for the full run: about 850 neighborhoods would qualify for about 60 picks.
- The 4 slots not on sale on 19 May were not retried on another date: the ladder needs all three picks priced on the same night.
- Checks: 0 ladder breaks, 0 hotels in two slots, 0 Comfort under 3★. Searches left: 14,742.
