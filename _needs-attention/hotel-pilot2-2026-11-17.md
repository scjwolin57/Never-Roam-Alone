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
