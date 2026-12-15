# Hood picks for the guides that have none: count, plan, cost (2026-12-14)

Asked for by the "Build me an itinerary" test (branch `itinerary-builder`): its day plans are built around each
neighborhood's coffee, lunch, dinner and drinks picks, so a guide with no picks gets a plan with no meals.
Nothing has been spent or loaded yet. **One question for Jeff at the bottom.**

## The real count (from citydata, 2026-12-14)

| Group | Guides |
|---|---|
| All guides | 893 |
| No `eat`, no `cafes`, no `bars` at all | **608** |
| No `eat` and no `cafes`, but some `bars` (Shanghai, Shenzhen, Karbala, Nelspruit) | 4 |
| Missing at least one of the three sections | 691 |

Split of the 608 by the first phase (the 393 guides with 500,000+ international visitors in `destinations.js`):

| Group | Guides | Mapped neighborhoods |
|---|---|---|
| Inside the first phase, still waiting for a batch | **152** | 660 |
| Inside the first phase, mainland China (skipped: map datum and website problem) | 20 | |
| Inside the first phase, batched before and nothing passed (Najaf) | 1 | |
| **Outside the first phase** (under 500,000 visitors) | **435** | 1,459 (not counting 28 in mainland China) |

Outside the first phase by visitors: 138 at 250,000 to 500,000; 136 at 100,000 to 250,000; 161 under 100,000.
The 152-city queue, most visited first, starts: Hiroshima, San Antonio, Geneva, Casablanca, Saint Petersburg,
Algiers, Montego Bay, Guatemala City, Ljubljana, Belgrade, Sofia, Marbella, Paphos.

## Cost of one batch (25 guides, from batch 8's own numbers)

Batch 8 (2026-11-16) used exactly the 1,000 free calls: 612 area searches, 166 article-name checks and 222
name searches. It ran out part-way, so 10 of its cities never got their name searches. A full batch is
about **1,150 to 1,200 Google calls**, so **December's 1,000 free calls cover less than one full batch**
(about 21 cities with name searches, or 25 cities with no name searches, as batch 8 did).
At list price a call is about $0.04 (batch 7: about $40 for about 1,000 calls).

| Part | Batches of 25 | Google calls | Free months (1,000 a month) | Or at list price |
|---|---|---|---|---|
| First phase queue (152) | 7 (6 x 25 + 2) | about 7,100 | about 7 | about $285 |
| Outside the first phase (407, not China) | 17 | about 16,000 | about 16 | about $640 |
| Mainland China (48) | | blocked until the China problem is solved | | |

The 113 gap guides with a cached Google file hold only the one new neighborhood each from the October
thin-keep work (61 already judged by a picker), so there is no free re-pick from cache for these guides.

## What December's free calls were already set aside for

Jeff, 2026-11-16 (TODO W6 and G2f): "g2f first, then thin neighborhoods with what's left". Batch 8 used all of
November, so these wait for December:
1. Name searches for the empty cards of batch 8's last 10 cities (Siem Reap in part, Bucharest, Dubrovnik,
   Colmar, Banff, Marmaris, Fethiye, Samarkand, Aswan, Funchal): about 200 to 250 calls.
2. The thin-keep neighborhoods (`RESUME_thin-keeps-picks.md`): 214 hoods, 127 eat, 164 coffee and 191 drink
   cards empty on 2026-10-10. About 56 hoods need a wider area fetch (about 560 calls).

Using December on a new batch would cross that order, so nothing has been spent.

## Question for Jeff

How should December's 1,000 free calls be used?
- **A (keeps your 2026-11-16 order):** batch 8's 10 missing name searches, then the thin-keep hoods. No new
  guides get picks this month; batch 9 starts on January's calls.
- **B:** batch 9 now (the next 21 to 25 first-phase guides, Hiroshima onward). Batch 8's name searches and the
  thin keeps move to January.
- **C:** pay for the rest of the first phase (about $285 more than the free calls) so the itinerary builder has
  meals in every 500,000+ guide sooner. Needs your yes and a billing check first.

## Update, end of 2026-12-14 (batch 8 name searches and batch 9 loaded)

Loaded today: 14 picks in 5 batch-8 cities (6576c902) and 436 picks in the 25 batch-9 cities (b1933772). No paid Google call.

Correction to the plan above: Google gives 1,000 free calls a month **per SKU** (Text Search and Nearby Search apart), seen in Jeff's billing report by SKU. Text Search is the limit: one full 25-city batch a month fits the free calls (batch 9 used 851 text, 285 nearby). At that pace the 151 remaining first-phase guides take about 6 more months; the outside-first-phase guides would follow.

### Questions for Jeff
1. **ZOHO (Guatemala City, party, Zona 9): keep or leave out?** The bar safety check found an armed attack at its door on 2026-11-20 with four dead (Emisoras Unidas, 2026-11-23), and a 2022 police raid for staying open past legal hours. The safety rules only count overcharging, forced fees, drink spiking and hostess service, and none of those were found. It is held out for now, so Zona 9's party slot shows "Picks coming soon".
2. **One brand in two neighborhoods:** てらにし珈琲店 (Hiroshima coffee) and La Panadería (San Antonio bakery) each fill a slot in two neighborhoods with two different branches. No rule forbids it (same as El Mono Bandido in Bogotá). Keep both, or one per city?
3. **SerpApi test:** still waiting on a yes to use about 60 of the 83 free SerpApi searches left this month (shared with the hotel pilot).

### Decisions to log (decisions.md is held by the hotel session; add these when it is free)
- 2026-12-14: Google free calls counted per SKU, 1,000 each a month; `fetch_rank.py` stops each at 1,000.
- 2026-12-14: Sharjah treated as alcohol-free for bar picks (emirate bans alcohol): cafe / hangout / mocktail.

## SerpApi test (2026-12-14, 23 free SerpApi searches, 60 left; 0 Google calls)
Same searches as batch 9's saved Google results, compared by Google place ID. Raw results in the session scratchpad.
- **Works:** same Google place IDs; rating, review count, coordinates and address on 456-457 of 457 results; website on 374 (82%); opening hours on 449. Name searches ("cocktail bar in <hood>, <city>") overlap Google 45-80%. Searches in Cyrillic and Japanese return full results.
- **Missing: price level, 0 of 457.** The pipeline uses it for fine dining (expensive), dive (cheapest) and ranking. Without it, those rules break.
- **No area limit:** SerpApi cannot hold a search inside the neighborhood box. 61% of its area results were within 1.2 km of the point (Google 95%); Paphos 3 of 20, Atlanta 10 of 40. More pages and more searches per hood.
- **Types are labels** ("Restaurant", "Coffee shop"), not Google's type codes; a mapping table is needed. No closed-status field was seen (no closed venue in the sample), so "permanently closed" detection is unproven.
- Fix that keeps price and closure honest: SerpApi for the searches, then Google Place Details only for the venues that reach a to-do pool (a separate SKU with its own 1,000 free calls a month). Untested; needs a short build and a second small test.
- Correction to the earlier figure: "151 remaining first-phase guides" should read 130 (counted from citydata after batch 9).
