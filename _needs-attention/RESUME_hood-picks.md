# Resume note: Where to eat / Coffee & takeaway / Where to drink (started 2026-09-21)

> **Scope changed 2026-09-24:** destinations.js visitors now equal the sheet (decisions.md 2026-09-24). Cities at 0.5 M+ are **393**, not 412 (28 newly in, 47 out; none of the 30 finished cities is out). Re-derive the batch plan from destinations.js before the next batch.

*Read CLAUDE.md, then `decisions.md` (rows dated 2026-09-21 about hood picks), then this.
The full reasoning is in `_done/hood-picks-plan.md`; where the two differ, THIS FILE wins.*

## Scope (Jeff, 2026-09-21)
- **412 cities** with 500,000 or more international visitors (`destinations.js` `visitors >= 0.5`), most-visited
  first, 25 cities per batch (17 batches: 16 x 25 + 12). Only neighborhoods with a `hood_geo` point (1,913).
- **All 10 kinds per neighborhood**, one pick per kind:
  - `eat`: `local` (traditional food of this city/country), `casual` (any other good sit-down restaurant),
    `fine` (tasting menu, or a Michelin/national-guide listing, or clearly the top price tier)
  - `cafes`: `coffee`, `takeaway` (counter or street-food style, eaten on the go), `bakery` (bakery or pastry)
  - `bars`: `dive`, `party`, `cocktail`, `pub` (pub, wine bar, beer bar, gastropub, casual bar).
    Dry places (Saudi Arabia, Kuwait, Iran, Brunei, Indian dry states, dry neighborhoods): `cafe`, `hangout`, `mocktail`.
- **A one-line note for every pick, written in the same pass. No note available = leave `d` blank** (never invent one).
- **Independent second check on every batch** (Step 5) plus the random audit (Step 6).
- **Runs autonomously, batch after batch, until the 412 are done or a stop condition below is hit.**

## Definitions (adopted 2026-09-21 from the plan's recommendations; Jeff may change them)
1. **Quality bar:** Google rating 4.2 or higher AND at least 100 reviews (cities over 100,000 people) or 25 (towns
   under 100,000). Fine dining may qualify on a Michelin or national-guide listing instead of the review count.
   (The plan's "a review in the last 6 months" is dropped: review dates cost an extra paid tier. Freshness is
   covered by Google's OPERATIONAL status plus a live second source.)
2. **"Best":** weighted rating W = n/(n+m)*R + m/(n+m)*C (C, m from the city's own candidates for that section),
   then Jeff's cross-check: if one of the top 5 of a kind appears in a qualifying article, pick the highest-ranked
   such one; otherwise the top of the rank order.
3. **In the neighborhood:** within 800 m of the hood point (1.2 km for hoods that are whole towns or beach strips),
   and Google's address must not name a different hood of the same city.
4. **Chains:** no global chains (Starbucks, McDonald's, Costa and the like) in any section. A local chain is
   allowed when it is what locals actually go to; say so in the note.
5. **Names:** the name the venue uses in Latin letters (sign, own site). If none, romanised name then local script
   in brackets, e.g. `Sushi Dai (寿司大)`.
6. **Note (`d`):** one factual clause, max 90 characters, written from the second source or the article; what it is
   and what it is known for. No prices, no superlatives unless the source says so. Blank when no source says
   anything usable.
7. **Safety:** no hostess or go-go venues; skip any venue with repeated recent (24 months) reports of overcharging,
   forced fees, drink spiking or tourist-trap pricing. Search for it explicitly for bars and nightlife.
8. **One venue once per city** (not in two sections or two hoods).
9. **Honest gaps:** a kind with no candidate that passes stays empty. Never stretch a candidate into another kind.


### Amended 2026-09-22 (decisions.md 2026-09-22, after the batch-1 funnel review)
1. Quality bar: rating 4.2 first; a kind with no 4.2 candidate in a hood falls back to the city's median rating for the section and takes the top weighted-rating venue above it (sheet column `bar`: standard / median). Reviews: 100 / 25 as before, and 25 everywhere for `dive` and `party`.
2. Second source: chooses between candidates and supplies the note; never eliminates. Google's open listing in the hood is the proof of existence. No source = blank note.
3. Kinds: `fine` = expensive price level or guide listing; `takeaway` = any counter-service food eaten on the go; `bakery` includes pastry, churro and dessert shops; `local` = the city's own everyday traditional food.
4. Chains: detected by the script (same name at 2+ points in the city's cache, or Overture brand); agents no longer count outlets; unmarked = single venue.
5. Bar safety: its own pass; unsearched bars are held (`safety: pending`), never skipped.
6. Neighbor-hood pick: an empty kind may take a spare qualifying venue from another hood within 1.5 km, stored as `near` (source hood index) and flagged on the card. Needs the §5.3 change protocol (schema, example, add_city, sheet column, skill, inventory) before load.
Batch 1 is re-picked from the existing cache (zero Google calls); the 301 verified picks stay, only empty slots are re-picked. Script changes needed first in `fetch_rank.py` / `check_picks.py`: median fallback, dive/party review bar, chain marking, `near` candidates, kind rules.

## Storage (Google's terms)
Store only: our name (from the venue's own source), kind, note, Google **place ID**, second-source URL, article
URL, as-of month. Do NOT store Google's rating, review count or address in citydata or the sheet (used once to
choose, then discarded). Map link: `https://www.google.com/maps/search/?api=1&query=<name, city>&query_place_id=<id>`.

## Pipeline per batch
1. **Candidates (Google Places Nearby Search, Enterprise fields, cached):** one search per hood per section
   (`fetch_rank.py`, 800 m, 20 results by popularity). Then **one per-kind search only where a kind has no
   qualifying candidate** (e.g. "cocktail bar" near the hood point). The pilot filled only 50% of slots with
   per-section searches alone, so the per-kind fill is expected on about half the slots.
2. **Script checks** (`check_picks.py`, to build first): status OPERATIONAL, distance/hood, primary type matches the
   kind, quality bar, global chain, duplicate place ID in the city, alcohol rules. Fails are dropped, no judgement.
3. **Pick agents** (5 cities each) using `PILOT_BRIEF.md` updated to these rules: classify from the venue's own
   site, article cross-check at city level, second source required, safety screen, note, output JSON.
4. **Independent check** (a separate agent that has not seen step 3's reasoning): CONFIRMED / WRONG / UNVERIFIED per
   pick. Not CONFIRMED = replaced from the candidate list or left blank, then checked again.
5. **Random audit:** a third fresh agent re-checks 10% of the batch from scratch. One defect = the whole batch is
   checked again before commit. Defect rate goes in the commit body and the batch log below.
6. **Sheet first, then site:** new "Hood Picks" tab (city, country, hood #, hood, section, kind, name, note, place
   ID, source URL, article URL, as-of, verdict); a loader writes `eat`, `cafes`, `bars` into citydata by span from
   the sheet. Parity check before every commit.
7. **Commit per batch, staged by path. Do not push** (a push is live). Jeff pushes, or says "push".

## Before batch 1: DONE 2026-09-21 (one commit)
Schema rows (`eat`, `cafes`, `bars` with `pid`), `example-city.json`, `add_city.py`, `add_city_to_sheet.py` (mirrors picks into the tab),
the add-city SKILL.md, the CLAUDE.md 5.1 inventory, `_guidebuild/check_schema_drift.py`, city.html map links (`query_place_id` when a pick has `pid`),
`hoodpicks/check_picks.py`, `hoodpicks/fetch_rank.py` (per-kind gap search by Text Search, per-month counter, credit tracker, stop on any Google error),
`hoodpicks/load_picks.py` (seed / stage / apply / parity), the brief. The "Hood Picks" tab is seeded with the 409 existing bars (baseline rows).
`_guidebuild/` is gitignored, so those scripts are on disk only.

### Tools and files (all in `_guidebuild/hoodpicks/` unless noted)
| Step | Command |
|---|---|
| Scope, most-visited first | `scope412.json` (from `destinations.js`, 412 cities, 1,913 mapped hoods) |
| 1 Candidates | `fetch_rank.py fetch <slugs>`, then `fetch_rank.py gaps <slugs>` (per-kind Text Search), writes `cands/<slug>_candidates.json` |
| 2 Script checks | `check_picks.py picks <workdir>`; `check_picks.py baseline <slugs>` for cities with existing bars |
| 6 Sheet, then site | `load_picks.py stage <workdir>` (needs `<slug>_final.json`), `load_picks.py apply <slugs>`, `load_picks.py parity` |
| Calls and credit | `fetch_rank.py status` |
Work dir per batch: `work/batchNN/` (`<slug>_picks.json` from pick agents, `<slug>_checks.json` from the checker, `<slug>_final.json` after merge).
Not applied yet: the 1.2 km radius for whole-town and beach-strip hoods (decisions.md 2026-09-21); Indian dry-state cities (`DRY_SLUGS` in `fetch_rank.py`).
Open: destinations.js and citydata disagree on visitors for 741 cities (`visitors-destinations-vs-citydata.md`); the run uses destinations.js.
Console check of September's Places count could not be made from here; the counter (72) is used.

## The 40 cities that already have bars
Their bars are the verified baseline (rulebook §4.5). Run the script checks on them; anything that fails goes to
`_needs-attention/hood-picks-bar-conflicts.md` with both values; nothing is overwritten. Fill eat, cafes and any
missing bar kind as normal.

## Budget gates (hard, enforced by the call counter in `fetch_rank.py`)
- Places calls used before this run: 72 (pilot). Free allowance: 1,000 Nearby Search Enterprise calls a month.
- **Gate 1 (now): free allowance only.** Stop at September's remaining ~928 calls, then October's 1,000.
- **Gate 2: the $281 trial credit (about 8,000 calls), only after Jeff confirms in Google Cloud that the
  never-roam-alone project is linked to the billing account that holds the trial credit.** Until he confirms,
  a call beyond the free allowance could bill a card instead. Trial ends 2026-10-30.
  **UNLOCKED 2026-09-21: Jeff confirmed the free trial is linked to the never-roam-alone project.** The run may
  use the credit after the free allowance, until the credit or the trial (2026-10-30) ends; then gate 3.
- **Gate 3: no out-of-pocket spend without Jeff's explicit yes.** Estimated total ~15,300 calls; free + credit by
  Oct 30 covers ~10,000. The rest either ~$190 at list price, or about 5-6 more months of free allowance.
- When a gate is reached: finish and commit the current batch, update this note, and stop. Say which gate.

- **The call counter is per month** (`{"2026-09": n, "2026-10": n}`), because the free allowance resets on the
  1st. The pilot's 72 are September's. Before batch 1, compare September's Nearby Search count in Google Cloud
  (APIs & Services > Places API (New) > Metrics) with the counter; if the console shows more, use the console figure.

## Stop conditions (write the batch log first)
Budget gate reached; web-search budget for the session exhausted (resume next session); any batch whose audit
still finds defects after a full re-check (stop and report to Jeff). Never work around a stop.
- **Google quota or billing error (Jeff, 2026-09-21):** any Google error (HTTP 429 quota, 403 billing or key,
  5xx) stops the run at once. The failed response is never cached and never read as "no results". The batch
  in progress is not committed with the missing searches treated as blanks: it is redone once Google answers
  again (the next day for a daily quota). Applies to the per-section search and the per-kind gap search alike.

## Pace: one batch per run
The web-search budget (~200 searches) is shared by every agent in one session (memory
`research-pass-gotchas-2026-09`), and a 25-city batch uses most of it. So the run goes one batch per session:
finish and commit a batch, update the logs below, then create a scheduled task that starts the next batch in a
fresh session about an hour later. The last batch deletes the schedule. If search runs out mid-batch, pick
agents write `_aborted` for the cities they could not finish, and the next run picks those cities up first.

## Google data kept on disk
The raw responses in `_guidebuild/hoodpicks/cache/` hold Google ratings and addresses. Delete a batch's cache
files once that batch is committed and audited. Only place IDs go into citydata and the sheet.
**Exception (Jeff, 2026-10-10): batch 1's cache is kept for further research** (it is also the free source for re-picks). Do not delete `cache/` for batch 1 until he says so; later batches still follow the rule above.

## Concurrency
City files are one line each. Do not run another data job on citydata while this runs (see _done/HANDOFF-2026-09-21.md,
"Traps"). Stage by exact path; never `git add -A`.

## Batch log
| Batch | Cities | Commit | Slots | Filled | Blank | Checker overturned | Audit defects | Places calls |
|---|---|---|---|---|---|---|---|---|
| 1 (25 cities, Hong Kong to Taipei) | hong-kong bangkok macau singapore london paris dubai new-york mecca istanbul tokyo antalya seoul osaka rome phuket kuala-lumpur barcelona amsterdam medina milan los-angeles prague madrid taipei | **NOT LOADED** (audit failed; see below) | 1,190 | 437 proposed by pick agents, 258 survive the checks (50 more held) | 932 | 129 of 437 (88 WRONG, 41 UNVERIFIED) | **6 of 26 (23%)** | 702 (72 pilot + 702 = 774 for September) |

### Batch 1 status: picks are staged on disk in `_guidebuild/hoodpicks/work/batch01/`, NOT in the sheet or citydata
Per this note (step 5), one audit defect means the whole batch is checked again before commit. The audit found 6 defects in 26: four local chains not
disclosed in the note (Pan Lee Bakery, Blend & Grind, Taverna El Glop, Turgut Kebab), one `local` that is really casual (26 Beach), one hood-boundary call (Signature,
Siam / Ratchathewi). The search budget (~200 for the session) also ran out during the independent check, so the checkers could not run the bar scam searches.
Nothing was loaded: the sheet's Hood Picks tab has only the 409 baseline bars and no citydata file has `eat` or `cafes`.

**What is on disk:** `cands/` (candidates), `cache/` (Google responses, kept: the re-check needs them), `work/batch01/` per city: `_picks.json` (437), `_checks.json` (verdicts),
`_final.json` (258 that passed the checker; bars and all of Amsterdam removed), `held.json` (50: 29 bar picks whose scam search was not run + 21 Amsterdam), `_dropped.json`, `audit_*.json`.
**Amsterdam is held:** two hood points are wrong (`hood-picks-amsterdam-hood-points.md`); it needs a new point from Jeff or a re-geocode, then a fresh fetch (~28 calls).

**Next session, first task (fresh search budget), in this order:**
1. Re-check all 258 finals with the tightened rules now in `PILOT_BRIEF.md` (rules 10-12: outlets counted from the venue's own branch page, two or more = "; local chain" in the note; `local` = traditional only; hood by address).
   Fix by editing the note (append "; local chain", keep 90 characters) or dropping the pick; never keep a pick whose outlet count cannot be found. Reclassify 26 Beach as `casual`.
2. Run the bar scam / overcharging search for the 29 held bars (each bar: search "<name> <city> overcharge scam" plus recent reviews) and release those that pass.
3. New 10% audit from scratch (fresh agent, no reasoning shared). If it is clean, `check_picks.py picks`, `load_picks.py stage`, `load_picks.py apply <slugs>`, `parity`, city.html preview on one city with a `pid` pick (verify the map link carries `query_place_id`), commit by path.
4. Only then batch 2 (cities 26-50 in `scope412.json`).

**Lessons for the pipeline (apply from batch 2):**
- The ~200-search budget is shared by every agent in a session and is spent by the pick agents alone. Do picks in one session and the independent check + audit in the next, or split a batch into two half-batches.
- WebFetch on the venue's own site is not capped the same way and is the main second source; keep searches for articles, chain counts and bar scam checks.
- 129 of 437 picks (30%) failed the checker, mostly hood-boundary (adjacent district), undisclosed chains and wrong kind. The tightened brief should cut that.


### Batch 1 re-pick, 2026-09-22 (rules of decisions.md 2026-09-22): STAGED, NOT LOADED
- Cache reused, no Google calls for the re-pick itself; 53 calls to re-fetch 10 hoods whose map point was wrong (`_done/hood-points-batch1.md`). Counter: 845 of September's 1,000.
- Re-pick of the 509 empty slots: 471 picks by 5 agents → independent check (5 agents, no search) 459 confirmed → bar safety pass (121 bars, 4 fail) → first fresh 10% audit: **5 defects in 46** (2 kind, 3 hood) → full re-check: kind of all 95 dive/local picks (38 refiled or dropped), hood fit of all 216 picks whose address does not name the hood (94 out), 10 hood points re-placed and their 63 slots re-picked and re-checked → second fresh 10% audit: **5 defects in 35** (1 kind, 4 hood on the sub-district question).
- Result on disk: `work/batch01r/final/<slug>_final.json`, **641 picks** (301 kept from the first run + 340 new), `check_picks.py` clean, `load_picks.py stage --dry` = 641 rows, 0 baseline clashes. 6 neighbor-hood picks, 146 blank notes, 1 median-bar pick.
- Fill per section (slots / baseline bars / new): eat 360 / 0 / 265 (74%), cafes 360 / 0 / 253 (70%), bars 470 / 251 / 123 (80%). Total 75%. Empty by design: dive (12 filled; Google's "bar" type rarely matches a cheap dive), party, cocktail in cities whose baseline already holds them.
- **Third fresh 10% audit (2026-09-22, under Jeff's hood-fit reading A): 3 defects in 29 (10%)**: one unsupported note claim (blanked), a cocktail bar filed as `party` and a dessert cafe filed as `takeaway` (both dropped). No wrong venue, no wrong neighborhood. **Stop condition reached** (an audit still finds defects after the full re-check): 638 picks stay staged; Jeff decides in `_done/hood-picks-batch1-load.md`. Medina remapped by hood name to its new 3-hood list (bac06bdb); the sheet's Hood Picks tab is untouched.
- **Hood points (2026-09-22):** all 4,033 placed points checked site-wide before any further Google spend; 314 moved, 38 for Jeff (`hood-points-site-check.md`). Batch 1's ten were part of it. Pre-flight for every batch: `hoodpoint_check.py`.
- **LOADED 2026-09-22 (option B done):** kind pass on 267 party/takeaway/bakery/coffee picks (223 keep, 2 refiled, 42 dropped), fourth fresh 10% audit 1 defect in 23 (a global chain the list missed; fixed for the whole batch by script), then `load_picks.py stage` (595 rows), `apply` (25 cities), `parity` 0 mismatches. 595 picks with place IDs are live in citydata plus the 251 baseline bars. Medina's Hood Picks rows re-numbered by hood name after its hood list shrank.
- Batch 2 next: run `hoodpoint_check.py` on its 25 cities first (all points already checked site-wide), then the pipeline with REPICK_BRIEF + KINDPASS definitions. (hood-fit-definition.md is resolved: reading A) (which reading of "in the hood"). Then: one more fresh 10% audit under that reading → `load_picks.py stage work/batch01r/final` → `apply` → `parity` → browser check of a `near` flag → commit.
- Lessons for batch 2: run `hoodpoint_check.py` first; the REPICK brief (second source never eliminates, script chains, looser kinds) holds; `dive` needs a definition Google's types can serve or the kind will stay mostly empty; a local-cuisine venue may fill `casual` once `local` is taken (added to the brief).

### Batch 1 gap pass, 2026-09-22 (Jeff: "yes, do 1, 3 and 4 on batch 1"): LOADED
- Cause breakdown of the 385 empty slots after the first load: 51% offered candidates the agents rejected (kind collisions, hotel venues, adjacent districts, one venue already holding a kind), 29% venues in the hood but none tagged for the kind by Google, 8% hoods never searched (no point), 7% no result at 800 m, 5% neighbor-only.
- Item 4: Shinjuku, Patong and Muratpaşa points placed from OpenStreetMap place nodes (Belek stays unplaced: 35 km out, a day trip). Item 3: `gap_fill.py search` ran one Text Search per empty slot plus Nearby for the 3 new hoods: 359 calls, 833 candidates added, merged into `cands/` by `gap_fill.py merge` (the base responses were deleted after the first load, so rank output is unioned in). Item 1: `GAPPICK_BRIEF.md`: the agent classifies the kind from the venue's page across the whole hood pool (`kind_by: "page"`, accepted by `check_picks.py`; the nearest-point `near` heuristic is waived for such picks because the checker judges hood fit from the address).
- 350 slots offered → 159 picks (5 agents) → script check (11 fixed) → 5 independent checkers (`GAPCHECK_BRIEF.md`, 21 wrong: 10 fixed in place, 12 dropped, 2 global chains dropped and added to the list) → bar safety (32 bars, 1 fail) → audit 1: 2 in 14 (kinds resting on pages nobody could load; both dropped, batch swept) → audit 2: 3 in 13 (Dotonbori is Namba by the site's own text: 3 Shinsaibashi picks dropped; a padded note trimmed; address-vs-other-hood-description sweep: Mecca Clock Tower venues moved or dropped) → audit 3: 2 in 12 (hotel lounge as party, wine bar as dive; both dropped) → kind re-check of all 15 dive/party picks (3 dropped) → audit 4: 1 in 10 (a note contradicted by its source, blanked) → load.
- **Loaded: 131 new picks** (sheet rows appended per slot, `apply` 25 cities, parity 0 mismatches). Batch 1 now: 983 of 1,212 slots (81%; the slot count grew by 22 with the three new hoods): eat 86%, cafes 75%, bars 82%; 726 picks carry a place ID; 13 neighbor-hood picks. Still empty by kind: takeaway 60, dive 37, fine 26, party 25 (see the lessons).
- Lessons: (a) 57 of the loaded 131 were classified from Google's type and the name because the venue's page would not load, and most audit defects came from that group: for batch 2, a pick with no loadable page and a kind that needs evidence (fine, party, dive, takeaway) should be skipped, not judged from the name. (b) Hood fit must also be checked against the OTHER hoods' descriptions (Dotonbori/Namba, Clock Tower/Al Shubaikah); `gap_fill.py` could do this by script. (c) The 20-result Nearby cap is the root cause of thin pools; paginating to 60 (item 2, not approved) would help fine/takeaway most. (d) Google calls: 1,193 in September; $7.72 of the trial credit spent.

## Counts
| Cities done | Remaining | Picks loaded | Blank slots | Places calls used |
|---|---|---|---|---|
| 1 (25 cities loaded 2026-09-22, gap pass same day) | 387 | 726 new + 251 baseline bars = 983 of 1,212 slots (81%) | 0 mismatches | 1,193 (September; free allowance 1,000; credit spent $7.72 of $260; $40/1,000 past the allowance) |

### Low-defect pilot, 2026-09-23 (hood-picks-low-defect-plan.md; decisions.md 2026-09-23): LOADED
Five of batch 2's cities (Vatican City, Las Vegas, Lisbon, Hanoi, Ho Chi Minh City), 210 empty slots, from the cache, **0 Google calls**.
Pipeline now: `annotate.py` (chain detector, big brands removed, name and hotel flags) → pick agents (CHECKLIST.md) → `gate.py` → `namecheck.py` → independent checker → fresh audit of every confirmed pick → bar safety search → `merge_pilot.py` → `load_picks.py stage / apply / parity`.
| Round | Picks | Checker wrong | Audit wrong (of confirmed) |
|---|---|---|---|
| 1 | 104 | 28 (27%) | not run |
| 2 | 87 | 10 (11%) | 3 of 73 (4%), fixed |
| Empty-slot re-pick | 35 | 4 (1 caused by the gate cutting a note; gate fixed) | 2 of 34 (1 fixed, 1 dropped) |
**Loaded: 105 picks** (Vatican City 15, Las Vegas 22, Lisbon 28, Hanoi 20, Ho Chi Minh City 20) = 105 of 210 slots (50%); plus the 20 baseline bars, untouched. Every loaded pick was confirmed by a checker and then by a fresh auditor; 7 were corrected after a check or audit (names, a chain count, a cut note, a blanked note). Bars: 38 safety-searched, 1 fail (The Balcony Beer, not loaded). Parity 0 mismatches.
Still empty: 105 slots, mostly no loadable page, chain limits, strict hood edges, and Summerlin (Las Vegas) with no candidates at all.
Next: the other 20 cities of batch 2 through the same pipeline (their batch-2 picks and checks are in `work/batch02r/`; re-pick from the cache).

### Wider-area round, 2026-09-24 (decisions.md 2026-09-24): LOADED
Same 5 cities. Search area per hood in `_guidebuild/hoodpicks/areas/<slug>.json` (whole boundary for Belém, Chinatown LV and the
5 Hanoi 2025 wards; 800 m with boundary check for Alfama, Bairro Alto, Baixa, Borgo; 1.2 km for the other 12). Tay Ho and
Summerlin pins moved to their venue-density peaks. `fetch_rank.py area`: **93 Google calls ($3.72)**. Only venues no agent had
judged before were offered: 53 empty kinds to fill, 40 current picks open to challenge by a higher-ranked new venue.
| Step | Result |
|---|---|
| Pick agents | 55 picks (29 fills, 26 challenges won by the picker) |
| Gate | 1 rejected (a flagged chain with no outlet count) |
| Checker | 45 confirmed, 9 wrong (5 of them challengers: the current pick stays), 1 renamed |
| Audit of confirmed | 36 audited, 3 wrong (2 names, 1 note), all fixed; 1 bar held (Stage Door Casino, reviews mention solicitation) |
**Loaded: 35 picks**: 22 fills (Summerlin 7 from zero) and 13 replacements (Hanoi 6, Ho Chi Minh City 4, Las Vegas 1, Vatican City 1,
plus Lisbon 0), 1 "Just outside" pick (Le Paris Bakery, 280 m outside Chinatown's boundary). Parity 0 mismatches; baseline bars
untouched; city.html shows "Just outside <hood>" (checked at 320, 375 and desktop). 9 live picks sit just outside an official
boundary and stay unflagged pending Jeff (`hood-boundaries-measurement.md`).

### Batch 2, remaining 20 cities (2026-09-24): LOADED
Cities: `_guidebuild/hoodpicks/work/b2rest_slugs.txt` (Vienna to Hurghada; the 5 pilot cities are done). Karbala is treated as
alcohol-free (`DRY_SLUGS`, Iraq bans alcohol sales in its holy cities). Areas built by `build_areas.py` (a boundary is used only
when its name matches the hood with no extra words and it contains the pin): 16 whole-boundary, 8 small-boundary, 70 at 1.2 km.
`fetch_rank.py area` 480 calls + `gaps` 20 calls ($20.00; trial credit total $68.32 of $260). To-dos in `work/b2x/` (840 slots,
115 big brands removed by `annotate.py`). Briefs: `B2X_BRIEF.md`, `B2X_CHECK_BRIEF.md`, `B2X_AUDIT_BRIEF.md`.
To resume: for each `work/b2x/<slug>_picks.json` present -> `gate.py work/b2x <slug>` -> `namecheck.py work/b2x/<slug>_gated.json`
-> checker (B2X_CHECK_BRIEF) -> audit of confirmed (B2X_AUDIT_BRIEF, input `<slug>_auditin.json`) -> bar safety (SAFETY_BRIEF)
-> `HP_W=b2x python3 merge_pilot.py <slugs>` -> `load_picks.py stage work/b2x/final` (it takes the sheet lock itself) -> `apply` ->
`parity` -> commit by path. A city with no picks file yet needs its pick agent (B2X_BRIEF) first.
**Result:** 356 picks from 840 offered slots (7 pick agents) -> gate 1 rejected -> independent checker 41 wrong (dropped, or fixed
from the checker's own evidence: 14) -> fresh audit of all 328 confirmed or fixed picks: 23 wrong (17 fixed: names, one outlet count,
blank notes; 6 dropped), 2 held (MASSO: its own site says Adliya but the map puts it in Juffair; a Karbala sweets shop with a likely
second branch and no romanised name) -> bar safety 67 searched: 2 fail (Rock Factory, FinUp, Pattaya), 2 held as possibly closed
(Carol, Cairo; Stella Cocktail Club, Dublin). **Loaded: 316 picks in 19 cities** (Shanghai 0: almost no venue there lists a website),
9 "just outside" picks; 87 baseline bars untouched; parity 0 mismatches. Google calls this batch: 500 ($20.00; credit $68.32 of $260).
Next: batch 3 (cities 51-75 in scope412.json) with build_areas.py -> fetch_rank.py area -> gaps -> todo -> annotate -> the same pipeline.

### Batch 3, cities 51-75 (started 2026-09-24): LOADED 2026-09-25 (22 cities; Najaf, Shenzhen, Beijing have no picks)
Cities: `_guidebuild/hoodpicks/work/b3_slugs.txt` (Sharm el-Sheikh to Fukuoka). Najaf added to `DRY_SLUGS` (Iraq holy city).
Pre-flight: `hoodpoint_check.py` 123 points, 18 flagged, 2 moved (Beijing Chaoyang -> Sanlitun; Chiang Mai Riverside -> Wat Ket;
commit "Batch 3 pin pre-flight"). `build_areas.py` now requires the boundary's name to equal the hood's name (or its bracketed
alternate): 26 boundaries used (e.g. all 5 Berlin Ortsteile, Seville Triana), the rest 1.2 km. Google: base fetch 360 + area 642
+ gaps ~420 calls (about $56.50; credit $125.20 of $260; one network timeout stopped the area run once, resumed from cache).
To-dos in `work/b3/` (1,204 slots; Shenzhen pool 0, Beijing 9, Najaf 7). Briefs `B3_BRIEF.md`, `B3_CHECK_BRIEF.md`,
`B3_AUDIT_BRIEF.md`. Same resume steps as batch 2 with `work/b3` and `HP_W=b3`.

Batch 3 loaded 2026-09-25: 533 picks in 20 cities (Berlin 38, San Francisco 37, Budapest 36, Vancouver 34, San Diego 33,
Chiang Mai 32, Munich 32, Valletta 32, Toronto 29, Heraklion 27, Sydney 27, Palma 26 incl. 5 from the Playa de Palma re-pick
in work/b3pp, Seville 26, Ibiza 24, Mexico City 24, Marrakech 17, Nha Trang 17, Niagara Falls 17, Fukuoka 13, Da Nang 12).
Every pick: gate -> name check -> independent check -> fixes marked fixed_after_check -> fresh audit (fixes logged in the
audit evidence as "FIXED by the lead") -> bar safety search (5 groups, 205 bars: 202 ok, 1 fail Baybar Beach Club, 2 pending
MINIMAL and Milch und Bar, all kept off). Left out after the checks: 71, listed by `HP_W=b3 python3 merge_pilot.py <slugs>`.
Held for Jeff (owner-group question, `_needs-attention/hood-picks-owner-groups.md`): Blue Coffee, Maruni, Half Penny,
Baltazár, Pierrot. Rules applied in this batch: a kind shown only by the page title is not evidence (Casa Portuguesa,
Sabor Italiano dropped); a venue on another listed hood's streets is wrong for any other hood even with a nearer pin
(Sydney CBD vs Darling Harbour). Shenzhen and Beijing: no picks (pools 0 and 9).
Finished 2026-09-25: Sharm el-Sheikh 7 picks, Jeddah 8 (baseline bars kept; Granny's Cuisine order-only, French Pastries uncounted branches: dropped). Najaf 0: one candidate with a website, the shrine's guest house. Owner-group ruling (Jeff: brand) released the 5 held picks. Batch 3 total 553 picks in 22 cities.

### Batch 4, cities 76-100 (started 2026-09-25): LOADED 2026-09-25 (25 cities, 403 picks)
Cities: `_guidebuild/hoodpicks/work/b4_slugs.txt` (Delhi to Amman). Pre-flight: `hoodpoint_check.py` 125 points, 30 flagged, 0
moved (each flag was OSM's point for the name being far off or a non-place object; the pin's own district matched).
Areas: 26 boundaries (Melbourne, Edinburgh and Buenos Aires hoods, Playa del Carmen colonias, Delhi Hauz Khas/Karol Bagh/Saket,
Menteng, Bandra West, Vieux Nice, Le Port, Miramar, Intramuros), the rest 1.2 km. Google: 1,319 calls ($56.64; credit $182.28 of
$260; one network timeout stopped the first fetch, resumed from cache). To-dos in `work/b4/` (1,220 slots). Briefs `B4_BRIEF.md`
(adds batch 3's lessons), `B4_CHECK_BRIEF.md`, `B4_AUDIT_BRIEF.md`. Dry: Riyadh, Mashhad. 8 pick agents launched.
Same resume steps as batch 2 with `work/b4` and `HP_W=b4`.
Pins moved during the batch (sheet and citydata together): Manila BGC 14.527516,121.026465 (Fort Bonifacio by Villamor, all
candidates were Pasay) -> 14.551193,121.049326 (Bonifacio High Street); Hoi An Cam Thanh 15.886487,108.357265 (Cua Dai road, old
Cam Chau ward) -> 15.886624,108.363493 (Cam Thanh commune house). Each hood re-searched (cache deleted, ~30 calls) and re-picked
in `work/b4pp`. Loaded 2026-09-25: 372 picks in 21 cities. Bar safety: Kiss Bar Ao Nang (hostess drinks), Clandestino RoofTop,
The Red Room Bar (reports may be about Tulum's Red Room), The Highlander failed; Fermento Wine Bar pending; all kept off.
Credit after the re-searches: $182.64 of $260.
Finished 2026-09-25: Amman 12, Alanya 10, Muscat 6, Mashhad 2, plus Hoi An Cam Thanh 1 (Lantern Restaurant). Dropped at the
audit: Sheen (modern take, not local), Plato Rooftop (not a cocktail bar), Obaköy (outside Cleopatra Beach's area), Toast House
(sit-down, not takeaway), آبمیوه سجاد (6+ branches uncounted); 4 Facebook-only picks UNVERIFIED (login wall). Batch 4 total:
403 picks in 25 cities. Next: batch 5 (cities 101-125 in scope412.json).

Press-path pilot 2026-09-25 (CHECKLIST F, decisions.md): 5 picks kept in Jakarta 3, Tbilisi 1, Riyadh 1 (loaded); 7 made in 285 slot-tries across two rounds; result and question in `_needs-attention/hood-picks-press-path-pilot.md`. Working files `work/b4px`, `work/b4px2`.

Batch 4 second look 2026-09-25 (decisions.md 2026-09-25; rating 4.0, reviews 50 by env; briefs B4S_*): 1,054 website candidates the first pickers never reviewed, in 450 open slots, 9 pickers told to log every candidate. 72 picked -> check 14 of 69 wrong (20%) -> audit 4 of 52 wrong (8%), 1 held (Dolce Ragusa: born in Italy, all 5 stores in Riyadh; question for Jeff) -> safety 20 bars ok. Loaded 49 picks in 19 cities; 25 of them passed only under the looser floors. Working files `work/b4s`; loaded files `work/b4s/load`.

Dive by reviews 2026-09-26 (CHECKLIST G, dive_reviews.py): batch 4 had 68 candidates (4.0+, 50+ reviews, cheapest price) in 23 of 109 empty dive slots; Google returns 5 reviews each (340); 7 said dive or local bar, 4 within 24 months; all 4 passed check, audit and safety; loaded (Borgerkroen, Østerbros Perle Pub, Le Murmure, Swanny's Bar). Credit $186.00 of $260.

Takeaway by Google's type 2026-09-26 (CHECKLIST H, takeaway_type.py; Jeff's option 2, no ice cream): batch 4 had 77 candidates (fast food, meal takeaway, sandwich, snack bar, juice; 4.0+, 50+ reviews) in 45 of 107 empty takeaway slots; 75 Place Details calls. 3 pickers -> 11 picks (most rejections: chains, no counter evidence in 24 months) -> gate 11 -> checker 8 (Alhanaien chain; Frit Flagey, FOCA no counter proof) -> full audit 5 (Halka Fulka has a second outlet; Mazmez single unproven; Hugo's Deli weak evidence). Loaded 5: Sindhi Corner (Delhi), Oriental Delight (Edinburgh), Madam Khanh (Hoi An), Jimmys Souvlaki and Quicky's (Santorini). Pizza-by-slice and chain fallback measured, not adopted: `_needs-attention/hood-picks-takeaway-pizza-chains.md`. Credit $190.68 of $260. Working files `work/b4t`.
Takeaway round 2 2026-09-26 (CHECKLIST H2: pizza by the slice, national-chain fallback; both Jeff's yes): 44 still-empty slots offered pizza places and chain candidates (7 more Place Details calls). 3 pickers -> 11 picks (3 pizza, 8 chain) -> gate 11 -> checker 7 (Banchero seated pizzeria; Sajjad juice 6 branches unprovable; Amar Juice Centre count unknown; Juice Time no counter proof) -> full audit 5 (Diamond Slice seated with reservations; Tikkaway no counter proof). Loaded 5: Pizza Renzo (Playa del Carmen), and national chains Chicago Chicken City (Johor Bahru), Chowking and Jollibee (Manila), El Pechugón (Puerto Vallarta). Takeaway gain for batch 4 today: 10 slots. Near misses: Asl Al Lulua (Riyadh; the script's same-name flag may be wrong, one place found), Pizza El Punto (Puerto Vallarta; 2-outlet chain founded in San Pancho), MARGE (Tbilisi; branches uncountable). Credit $190.96 of $260. Working files `work/b4t2`.

Batch 1 chain check 2026-10-07 (Jeff: "yes, item 1"; `_done/hood-picks-batch1-chain-report.md`; decisions.md 2026-10-07): the 134 batch-1 picks the chain detector flagged were page-checked and rechecked; 62 removed (51 break the rule, 10 unverifiable, Gyumon 27 outlets), 48 marked "; local chain", 24 single. The emptied slots were re-picked from the saved 2026-09-22 Google cache only (zero calls; work dir `work/b1c`, briefs `B1C_*`): 28 filled after checker + 100% audit, 34 left empty. Commits d49bac06, 8800eca0. Batch 1's cache files are still on disk (the cleanup rule above says delete after commit and audit): not deleted, Jeff to say.

Batch 1 chain check, part 2 (G4, Jeff "G4 go" 2026-10-10; commits 512aa250 and the re-pick commit). The 181 batch-1 picks the detector flagged on weak evidence only: 4 were already replaced in part 1, so 177 were page-checked by 8 agents (briefs `G4_CHAIN_BRIEF.md`; `work/g4/`), then the 43 unverifiable or shaky ones by 4 more (WebFetch was rate-limited, so the built-in browser read the pages). Result: 145 single venues unchanged, 17 local chains marked "; local chain", 15 removed (11 break the rule, 4 unverifiable twice). Rule as in part 1: 10 or fewer outlets of the brand anywhere AND founded in this city. Zero Google calls. The 15 emptied slots were re-picked from the saved batch 1 cache (`work/g4r`, briefs `G4R_*`): 6 filled (Daai Zaak Hong Kong; Alva KL and Budaya Kuala Lumpur; Usagiya and Chitose Osaka; Heritage Bakery Taipei) after a checker (6/6 confirmed) and a 100% fresh audit (6/6 confirmed); 9 left empty (no candidate passed: Bangkok, Los Angeles, Medina, Seoul x2, Tokyo x3, Osaka x1). Judgement calls for Jeff: MOSU Seoul removed because the brand began in California (about 2 outlets, single-chef venue); Roganic Hong Kong removed because the brand began in London. Weakly evidenced SINGLE verdicts kept: Unculture Silom, Pobnar, Pinsitaly Trevi, RestDay, Shimatoneriko, Antico Forno Serpenti (no evidence of a chain found). The batch 1 cache is still on disk (D5, Jeff 2026-10-10).
**2026-10-12 (Jeff): MOSU Seoul and Roganic Hong Kong restored** as chain-rule exceptions (decisions.md 2026-10-12). Roganic took back its slot from Daai Zaak. Hong Kong: Roganic Hong Kong, Seoul: MOSU Seoul; both rows from the sheet as of 2026-10-09.

### Takeaway and dive under option 2 (CHECKLIST I; decisions.md 2026-10-16; Jeff: "go with option 2 for both"): DONE 2026-10-16, 51 picks, 0 Google calls
Scope: the 125 cities of batches 1 to 5 (102 with work after filtering; 88 other cities with a cache set aside in `work/td/out_of_scope/`). To-do `work/td/<slug>_todo.json`: cached venues per empty slot filtered by section I's Google side (takeaway types; plain bar types with inexpensive or no price level), every candidate re-offered, including ones earlier agents rejected under the old wording rules. 97 takeaway + 194 dive slots, 551 candidates (32 big brands removed by annotate). Briefs `TD_*`; plumbing `pf_tools.py` with `PF_DIR=td`. Zero Google calls.
- **Groups 4 and 5 (42 cities): LOADED 2026-10-16, 23 picks** (takeaway 9, dive 14): 30 proposed -> gate 29 -> 2 checkers 22 confirmed + 3 fixes, 4 dropped (The Basement a cocktail-and-events bar; Starbeers a craft-beer bar; Now Now a national chain founded in Cape Town; Grand Central a bar-restaurant) -> audit of all 25: 2 dropped (Kilowatt runs DJ nights, no cheap wording; Havnens BBQ a sit-down grill with table booking) -> safety 14 dive bars ok. Lead ruled against one checker fix: "3al Fa7m (ع الفحم)" keeps the venue's own romanisation plus script (B2 house style). Found on the way: verdict matching keyed on the hood index missed verdicts written with the hood's name; fixed in pf_tools.py and Ta' Pawla (Valletta) removed (commit a114f2ad).

- **Groups 1 to 3 (60 cities): LOADED 2026-10-16, 28 picks** (takeaway 19, dive 9): 34 proposed -> gate 31 (Napoli Reykjavik: whole pizzas and no single-venue page; Le Must marked just-outside by the lead) -> 2 checkers 28 confirmed + 2 fixes, 1 dropped (Sand Wish has 3 branches it did not count) -> audit of all 30: 2 dropped (TAKOTAKOKING an eat-in takoyaki bar; Hua Yun Gui Chuan a dine-in noodle house), 2 name fixes (Juice Time; Kantina Michalakopoulou with its Greek name in brackets) -> safety 9 dive bars ok (a police report on My Bar's Bareilly outlet, a different city, noted). Three H2 national-chain takeaways loaded: Grill Kebab (Minsk), Oqtepa Lavash (Tashkent), Juice Time (Riyadh).
- **Totals:** 291 empty slots (97 takeaway, 194 dive) in 102 cities, 551 candidates, 64 picks proposed, 51 loaded (takeaway 28, dive 23). Dive went from near zero to 23; most empty slots still have no candidate with a website, a plain-bar category and a cheap signal. The 88 other cities with a cache (`work/td/out_of_scope/`) can run the same pass on request.

### Pool-fix re-pick, batches 1 to 5 (2026-10-15 to 2026-10-16; Jeff: "fix the bug, re run batches 1-5"): DONE, 226 picks loaded in 5 commits plus 14 held picks on Jeff's call = 240, 0 Google calls
Cause: `fetch_rank.py rank` pooled each section only from that section's own search files, dropped live-music venues, and offered only the typed top 12 per kind (decisions.md 2026-10-16; `hood-picks-article-first-test.md` item 3). Fix in `fetch_rank.py` (city-wide pool, `live_music_venue`, `POOL_ALL` = 60). Re-rank of the 125 cities from the cache (zero Google calls) merged into `cands/` (union, nothing dropped): 9,361 candidates added. `gap_fill.py todo` (HP_BATCH=pf) built `work/pf/<slug>_todo.json` for the 3,027 still-empty slots; pools reduced to venues never offered in any earlier todo (4,856, 4,341 after `annotate.py` removed 515 big brands); 1,698 slots have at least one. Five batches in the original order (`work/pf1..5_slugs.txt`; Barcelona, Punta Cana, Shenzhen have no new candidate). Briefs `PF_BRIEF.md`, `PF_CHECK_BRIEF.md`, `PF_AUDIT_BRIEF.md`, `PF_SAFETY_BRIEF.md`; plumbing `pf_tools.py` (finalize0 / auditin / finalize1 / safetyin / finalize2 -> `work/pf/load<N>/`). Audit: every pick when a city has 6 or fewer, else a seeded 40 percent sample (min 6).
- **Totals:** 3,027 empty slots offered to agents across 122 cities, 4,341 never-offered candidates, 284 picks proposed, 226 loaded (batch 1: 16, 2: 39, 3: 54, 4: 54, 5: 63; eat 167, cafes 50, bars 46 by section at load), 7.5 percent of the empty slots. Every loaded pick passed the script gate, an independent checker and a fresh auditor (sample 40 percent, min 6, 100 percent in cities with 6 or fewer; the rest audited whenever a batch had 2 or more defects), and bars a safety search. Google spend: $0.
- **Held picks, LOADED 2026-10-16 on Jeff's call ("g2c are good to include"; decisions.md 2026-10-16; `work/pf/loadheld/`), 14 rows, total now 240:** these were 11 picks that two readers loaded but a later reader hit a Facebook login wall on (batch 4: Legends Rock Bar Rhodes party, Choga Manila casual, Mundo Pizza Havana casual, Chaah Noodles Johor Bahru local; batch 5: Beidou Jinzhi Heilun Dian Kaohsiung local, Taksim Kaohsiung casual, 73 Steps Kaohsiung casual, Café Ksar Ayed Tunis coffee, Heng Kee George Town local, White Smoke George Town casual, The Pokok George Town pub); ReFrame Cafe Lounge Jeddah coffee (site down at audit); 2 bars failed safety (CODA Toronto, Sailing Club Nha Trang). Loaded from `work/pf/loadheld/<slug>_final.json`, Verdict column says why each was held.
- **Why the yield is low:** the never-offered candidates were what the typed top-12 had cut or another search had found: mostly venues with no website (B1 skip, 30 to 50 percent of every pool), big and foreign chains, venues in another listed hood, and the wrong kind for the open slot. Takeaway and dive stay near zero under the own-page rules. The article-first order (TODO G2b) is still the open route for the hard kinds.
- **PF batch 1 (Hong Kong to Vatican City, 25 cities, 293 slots, 267 new candidates): LOADED 2026-10-16, 16 picks.** 6 pick agents -> 17 picks -> gate 16 (Wanaka takeaway chain fallback rejected by script) -> checker 14 confirmed + 2 fixed (Sauvignon note, Kaki Bakeries & Sweets name) -> audit 16 of 16 confirmed -> safety 3 bars ok -> loaded: Macau 1, Tokyo 1, Antalya 3, Seoul 2, Osaka 2, Amsterdam 1, Medina 1, Vatican City 5 (eat 6, cafes 7, bars 3). 17 cities got nothing: every new candidate failed on chains, no page, wrong hood or kind. Parity 0.
- **PF batch 2 (Vienna to Sydney, 25 cities, 554 slots, 893 new candidates): LOADED 2026-10-16, 39 picks.** 8 pick agents -> 44 picks -> gate 43 (one note without a source) -> 2 checkers 39 confirmed + 3 fixed (Lisboa note, Maeyai and Kyo Unawa names), 2 dropped (Miami oyster bar not local, Ella's no counter service) -> 2 auditors on 36 of 42: 4 defects (Gen Bar is Generator hostel's bar; The Director's Club has no price level or guide listing; Sand Dollar's second outlet uncountable; Klimataria name), so the 6 unaudited (Dublin) were audited too: 6 of 6 -> safety 7 bars ok -> loaded 39: dublin 11, hanoi 2, abu-dhabi 1, pattaya-chonburi 2, venice 1, cairo 1, sharm-el-sheikh 1, orlando 4, athens 3, ho-chi-minh-city 3, doha 3, las-vegas 1, lisbon 2, vienna 1, kyoto 1, hurghada 1, sydney 1 (eat 22, cafes 10, bars 7). 8 cities got nothing. Parity 0.
- **PF batch 4 (Santorini to Nara, 25 cities, 766 slots, 1,175 new candidates): LOADED 2026-10-16, 54 picks.** 10 pick agents -> 62 picks -> gate 61 (one note over 90 characters) -> 3 checkers 59 confirmed + 1 fix (Rabieta note), 1 unverified (Panificación Castillo, Facebook login wall) -> 3 auditors on all 60: 3 fixes (UKI Matcha chain mark, Le Carne and Bergamot names), Tostado's outlet count corrected to 4 all in city, 2 dropped on kind (LOBO CAFÉ coffee not bakery, Le Saëtone mixed French-Italian not local), 4 held unverified behind Facebook login walls (Legends Rock Bar Rhodes, Choga Manila, Mundo Pizza Havana, Chaah Noodles Johor Bahru: the picker and checker had loaded those pages; an auditor's login wall is UNVERIFIED under CHECKLIST C, so they stay out until re-read) -> safety 12 bars ok -> loaded 54 (eat 28, cafes 14, bars 12): krabi 6, jakarta 5, rhodes 2, santorini 2, hoi-an 2, manila 1, buenos-aires 5, mumbai 4, alanya 3, riyadh 3, brussels 2, muscat 2, san-juan 6, amman 4, nice 2, nara-shi 3, havana 1, edinburgh 1. 2 cities got nothing (Mashhad had no new candidate; Johannesburg, Playa del Carmen, Puerto Vallarta, Tbilisi, Havana's second: nothing passed). Parity 0.
- **PF batch 3 (Budapest to Melbourne, 25 cities, 567 slots, 1,349 new candidates): LOADED 2026-10-16, 54 picks.** 10 pick agents -> 61 picks -> gate 61 -> 3 checkers 56 confirmed + 1 fix (Megapark note), 4 dropped (Bánh mì Phan no counter service, 38 Barracks multi-cuisine, Bottegin Palazzo Xara general bistro, La Belle Patate founded in Esquimalt) -> 3 auditors on 55 of 57: Ta' Pawla ruled WRONG (Maltese/Italian/Mediterranean menu, not local) but loaded by mistake: the auditor wrote the hood's name, not its index, so pf_tools finalize1 did not match the verdict; removed 2026-10-16 (sheet and citydata), verdict matching now keys on section, kind and place ID only, and every earlier check and audit file was re-scanned (no other case), Baeshen Fish Restaurant name fixed to the romanised form, ReFrame Cafe Lounge (Jeddah) held UNVERIFIED (its site refused connections at audit time; picker and checker had loaded it), so the 2 unaudited Toronto picks (Union, Dineen Coffee) were audited by the lead: both confirmed -> safety 15 bars: 13 ok, 2 FAIL and dropped: CODA Toronto (police drugging investigation at the club, April 2024) and Sailing Club Nha Trang (forced lounger fees by its beach sublessee, Dec 2024; both outside or at the edge of the 24-month window, held for Jeff in TODO) -> loaded 54 (eat 32, cafes 9, bars 13): toronto 7, palma-de-mallorca 4, valletta 2, budapest 2, seville 2, da-nang 1, chiang-mai 1, nha-trang 4, mexico-city 4, jeddah 2, munich 3, ibiza 2, delhi 1, fukuoka 5, berlin 4, san-diego 4, san-francisco 3, vancouver 1, melbourne 2. Beijing, Heraklion, Najaf, Marrakech, Niagara Falls, Ha Long got nothing. Parity 0.
- **PF batch 5 (Tashkent to Bogotá, 22 cities, 779 slots, 657 new candidates): LOADED 2026-10-16, 63 picks.** 6 pick agents -> 77 picks -> gate 77 -> 3 checkers 62 confirmed + 3 fixes (Il Transatlantico name, Mellqvist note and single-venue record, Hideaway Bar name), 5 dropped (Billboard Live a 3-outlet brand founded in Tokyo, Red Bar a casino show bar, ZAVOD a gastropub-karaoke, Father Ted's a pub, hibarido not coffee-led), 7 held UNVERIFIED behind Facebook login walls (Kaohsiung Beidou Jinzhi Heilun Dian, Taksim, 73 Steps; Tunis Café Ksar Ayed; George Town Heng Kee, White Smoke, The Pokok) -> 3 auditors on 62 of 65: 3 fixes (Pizzeria Gorizia 1962 and Vic'Street names, yokohama 7th AVENUE name and note), 2 dropped (Zhiguli Russian-and-European menu not local; Tonshou has a Daegu outlet and no founding city), the 3 unaudited Naples picks audited by the lead, all confirmed -> safety 14 bars ok -> loaded 63 (eat 39, cafes 10, bars 14): naples 9, stockholm 5, yokohama 4, baku 3, phnom-penh 2, andorra-la-vella 1, porto 6, kaohsiung 3, zurich 5, bogota 4, minsk 1, reykjavik 2, george-town 3, moscow 4, auckland 4, busan 3, sapporo 2, male 2. Kota Kinabalu, Tashkent, Yerevan got nothing. Parity 0.

### Batch 5, cities 126-150 of the 393 scope (2026-10-12 to 2026-10-15): LOADED 2026-10-15 (25 cities, 237 picks)
Cities: `_guidebuild/hoodpicks/work/b5_slugs.txt` (San Juan to Bogotá). Scope re-derived from destinations.js (393 cities at 0.5 M+; the first 100 done = batches 1 to 4 lists). Four mainland-China cities (Guangzhou, Xiamen, Zhuhai, Chongqing) were swapped for Kaohsiung, Yokohama, Yerevan and Bogotá: earlier China batches got no picks (almost no venue lists a website) and Google's China datum is unresolved; they stay for later. Pre-flight `hoodpoint_check.py`: 124 points, 19 flagged, 0 moved (each flag was OSM's name match; the pin's own district matched). Areas: boundary for 4 hoods, the rest 1.2 km. Google (Jeff, 2026-10-12: $155.04 credit left in the Billing console, expiring 2026-10-29; cap raised to $385 in `fetch_rank.py`, trial end set 2026-10-28): 633 area calls + 344 gap searches = 977 calls, about $39 on the counter (console fell $155.04 to about $117). To-dos `work/b5/` (1,130 slots, 3,502 candidates). Briefs `B5_BRIEF.md`, `B5_CHECK_BRIEF.md`, `B5_AUDIT_BRIEF.md`, `B5_AUDIT2_BRIEF.md`, `B5_SAFETY_BRIEF.md`.
Funnel: 8 pick agents -> 269 picks -> script gate 269 -> independent checker (8 agents) 231 confirmed, 43 wrong (a few more checked after name fixes) -> fixes: 4 Cyrillic / Armenian-only names restored to the house style (romanised name, local script in brackets), 14 names trimmed to the venue's own (TOA, Frágil, CONFECTION, Club 11, City Space, Maple Palace ...), 6 notes blanked, 21 dropped (wrong kind, hood or chain: Cafe 1991, Bacalhau, Ben Rahim, MAP Petite Maison, Kofi, Mutekiro ...) -> fresh audit of the 22 fixed picks and a random 25% (80): 9 defects, so the whole batch was re-audited (all remaining 173 picks, 8 more agents): 23 not confirmed, 10 dropped (Murphy's Law, Szechuan Chen, Mealea Restaurant, Brauð & Co, Fornlebnen, Ervilha Bar, Chayki and 3 Kaohsiung script-only picks), 13 fixed -> bar safety on 67 bars: all ok (English searches; local-language search only for Nara, Busan, Moscow, Sapporo, Yokohama: weaker coverage for the other cities) -> loaded: 237 picks (eat 119, cafes 51, bars 67), 0 baseline clashes, parity 0. 21% of the 1,130 slots (batch 4: 403 of 1,220).
Lessons: pick agents that fetched pages with plain HTTP (group 1) were not worse than the others once re-read by the checker; the defect rate that passed the checker (11% in the audit) is why the full second audit is needed; blank notes are common because the agent keeps a note only when the page's own words are quoted.
Thin keeps (same session): the free retry of the 49 candidates with a website that an earlier pass could not read gave 1 pick (Coffee Lab, Tbilisi; not yet checked or loaded): most Google-listed sites are dead or script-only. The 41 thin-keep hoods with no Google pool need a paid refetch (about 410 calls) and are the lowest-yield part; held.
Next: batch 6 (cities 151-175) if the credit is used before 2026-10-29 (about $110 left after batch 5), else after the free allowance resets 2026-11-01.


### Batch 6, cities 151-175 of the 393 scope (2026-10-16 to 2026-10-17): LOADED 2026-10-17 (25 cities, 315 picks)
Cities: `_guidebuild/hoodpicks/work/b6_slugs.txt` (Santiago to Rio de Janeiro). First batch on the new pipeline (city-wide pool, section I for takeaway and dive, article-first discovery for fine and party). Pre-flight: 122 points, 6 flagged, 0 moved. Google: 339 area calls + 222 article-name verifies + about 410 gap searches, about $39 on the counter. Five discovery agents gave 270 names (leads only; the venue's own page stays the evidence). 5 pick agents (groups 1, 3 and 4 re-run once for blank notes and skipped Facebook/Instagram pages) -> 348 picks -> script gate 346 -> 8 checkers: 290 confirmed, 43 wrong, 13 unverified (the built-in browser pane was unavailable to checkers and auditors, so Facebook-only picks stay out) -> 27 fixed (names trimmed to the venue's own, notes blanked) -> full fresh audit of all 317: 304 confirmed, 11 wrong (8 name trims applied, 1 note blanked, Eomeoni Ppangjip and Hitsumabushi Hanaoka kept in house style), 2 unverified dropped (Keladi, Wilensky's Light Lunch) -> bar safety on 97 bars: all ok -> loaded 315. Parity 0.

### Batch 7, 25 cities (Mont-Saint-Michel to Riga, `work/b7_slugs.txt`; mainland China skipped): LOADED 2026-10-17 (352 picks)
Next 25 by visitors in destinations.js after batches 1 to 6 (mainland-China cities left out again). Pre-flight 0 moved; two stale area files (Honolulu, Izmir) rebuilt with `build_areas.py --force`. Google: 573 area calls + 132 article-name verifies + 300 gap searches, about $40 on the counter (tracker $363.92 of $385). Pick agents (the first launch misread a message about an unrelated sign-up and wrote nothing; relaunched) -> gate 407 (2 rejected) -> 9 checkers: 353 confirmed, 50 wrong, 4 unverified -> 17 fixed (names trimmed, notes blanked, Strasbourg La Fignette recorded as a 2-outlet local chain) -> full audit of 370: 352 confirmed, 15 wrong, 3 unverified dropped -> bar safety on 100 bars: all ok -> loaded 352. Parity 0.

### 2026-10-19: empty slots searched by the hood's name; address-named hood fit (Jeff, decisions.md 2026-10-19)
`run_gaps` and `gap_fill.py` now call `name_search` ("<kind words> in <hood>, <city>, <country>", no location) and cache `__<kind>__name.json`; a slot that had an old biased gap search gets one name search too. `assign()`: when no hood's area takes a venue, an address naming exactly one tracked hood places it there (10 km cap, never inside another tracked hood's area, not for a hood named like the city); candidates carry `named_hood: true`; the B7 briefs (copied forward) tell checkers not to reject those for distance. Test and numbers: `hood-picks-name-query-test-2026-10-19.md`.

### Name-search re-pick, top 68 cities of batches 1 to 7 (2026-10-19; Jeff: "run the name searches for the top 68 cities on the remaining credit, then pick, check and load"): LOADED, 55 picks in 35 cities (commit d3e8c970)
Slots: the no-candidate slots of the 68 most-visited batch 1-7 cities (mainland China, takeaway and dive left out), 580; `work/ns/plan.json`. Google: 578 name searches (cap reached at $388.16 of $388.20; credit cap set from Jeff's Billing figure $38.16); the last 2 slots wait for the free calls (2026-11-01). `gap_fill.py merge` into cands (2,655 added; backup in `work/ns/cands_backup/`); `HP_BATCH=ns gap_fill.py todo` with pools cut to venues from the name searches never offered in any earlier to-do (996, 967 after `annotate.py`), 393 open slots in 60 cities. Briefs `NS_BRIEF.md`, `NS_CHECK_BRIEF.md`, `NS_AUDIT_BRIEF.md`, `NS_SAFETY_BRIEF.md`; plumbing `pf_tools.py` with `PF_DIR=ns`; `work/ns/named_recheck.py` re-tests address-placed picks.
Funnel: 14 pick agents -> 64 picks -> gate 64 -> address re-test 2 rejected (street names: CALM "Soi Sukhumvit 31", Sira "Lara Caddesi"; the matcher now skips a hood name used as a street, STREET_AFTER / STREET_BEFORE / PARTICLES in fetch_rank.py) -> 5 checkers: 3 fixed, 3 dropped (Magnum Deira hotel party venue, Centre The Bakery second branch uncounted, Library Alehouse not local) -> full audit of all 58 (every pick, since the checkers confirmed almost all): 2 fixed, 3 dropped (NINA, Al Marwa, Besa: `needs_guide` fine with no guide article; the gate does not test this, `check_picks.py` does: run it before the checker next time) -> safety 16/16 ok -> check_picks 55 / 0 problems -> stage, apply, parity 0.
Loaded: eat 31, cafes 8, bars 16; 23 rely on the address-named hood rule. Yield: 55 picks for 578 searches (about $23 of credit), 1 pick per 10.5 searches, against 0 for the old gap search on the same slots.
Lessons: many agents hit "tab cap reached" in the built-in browser with 14 running at once; run 8 or fewer. A hood name inside a bigger place name (Jumeirah in "Palm Jumeirah", "Jumeirah Village Circle") still matches the address rule; the pickers caught those by hand.


### Name-search re-pick part 2, next 48 cities of batches 1 to 7 (2026-10-21; Jeff: "go for 343 searches, try hong kong first"): LOADED, 74 picks in 20 cities
Credit: Jeff read $13.92 left on 2026-10-20; the counter had spent $388.16 and matched the console to the cent ($24.24 both ways over the first name-search run), so `CREDIT_CAP_USD` = 388.16 + 343 x $0.04 = $401.88, no margin. The cap is now reached; no paid call is left on the trial credit.
Slots: the no-candidate empty slots (no pick, no Google candidate of that kind in the hood's pool) of the batch 1-7 cities NOT in the first run's 68, in visitor order, Hong Kong and Macau first (the first run had left them out with no recorded reason; likely the "no mainland China" filter catching "China (SAR)"); takeaway, dive and mainland China left out. 343 slots in 48 cities, Hong Kong to Stockholm; `work/ns2/plan.json`. Driver: scratchpad loop over the plan calling `fetch_rank.name_search` (writes the usual `__name.json` cache files).
Google: 343 calls, 0 errors. `gap_fill.py merge` (998 candidates added; backup `work/ns2/cands_backup/`), `HP_BATCH=ns2 gap_fill.py todo`, pools cut to name-search venues never offered in any earlier to-do, takeaway/dive removed: 277 open slots, 733 venues, 41 cities (Heraklion, Rhodes, Reykjavik, Naples, Chicago, Andorra la Vella, Stockholm: no new venue). `annotate.py`. Briefs `NS2_BRIEF.md` (+ NS2 section), `NS2_CHECK_BRIEF.md`, `NS2_AUDIT_BRIEF.md`, `NS2_SAFETY_BRIEF.md`; plumbing `pf_tools.py` with `PF_DIR=ns2`; `work/ns2/named_recheck.py`.
Funnel: 8 pick agents (no tab-cap trouble at 8) -> 78 picks -> gate 78 -> address re-test 0 rejected -> `check_picks.py` 0 problems -> 4 checkers: 3 name/note fixes (Sundays, Clandestino, Sala Stereo note), 4 dropped (H Club Ha Long: "Sexy Show" behind an 18+ gate; Moon Chaweng: careless new site, a second brand outlet only in hidden page data; Stories Coffee Shop: all-day cafe-restaurant, not coffee; Panaderia Blanca: current trading name unsettled vs Google's "Panaderia JM") -> full fresh audit of all 74: 74 confirmed -> safety 28/28 bars ok -> check_picks 74 / 0 -> stage 74 rows, apply 20 cities, parity 0, check_sheet_parity 0.
Loaded: eat 33, cafes 13, bars 28; 6 `near` picks (4 for Alicante's Postiguet, 1 Benalua, 1 Boston Beacon Hill). By city: Alicante 23, Ko Samui 23, Johor Bahru 7, San Jose 3, Krabi 2, Boston 2, Ha Long 1, and 1 each in Hong Kong, Macau, Delhi, Sao Paulo, San Diego, Cape Town, Sharm El Sheikh, Edinburgh, Washington D.C., Frankfurt, Houston, Phnom Penh, Muscat. Yield: 74 picks for 343 searches, 1 per 4.6 (first run 1 per 10.5), almost all from the two big resort pools.
Saltie Girl (Boston): London closed early 2024, now 2 outlets, chain_confirm corrected before load. Jimmy's Bar (Frankfurt) reopened with the Taj Hessischer Hof on 2026-06-01 per the hotel's own statement. Pelican (casual) and Pelican Club (party) share one complex in Playa de San Juan: both kept, different cards.
Question for Jeff (TODO G2f): Hong Kong Central `local` left empty; The Chairman fits if high-end traditional Cantonese counts as local (CHECKLIST says chef-led fine dining is never local).
Left: about 943 no-candidate slots in the other 81 batch 1-7 cities; batch 8 not started. Both need the free calls from 2026-11-01 (1,000 a month).

### Re-pick of blanket-skip cities (RP, 2026-10-21; Jeff: "re-pick chicago and the other blanket-skip cities from the cached venues, judging each one"): LOADED, 66 picks in 5 cities, 0 Google calls
Why: Jeff saw Chicago's Loop coffee card empty beside 4.0+ cafes on Google Maps. Trace: Google had returned them (Mojo, Happy Monday, Intelligentsia, Hero, Cafe Deko, Prasino reached the Loop pool); the batch-6 picker dismissed the whole cafes section of 3 hoods in ONE skip line ("candidates are chains over the limit or page unreadable") without counting each brand, and later passes never re-offered them (pool-fix and name-search passes only offered never-offered venues; the name search only targeted no-candidate slots). Other reasons the map's cafes were absent: 100-review floor (Brewlée 90, Groundswell 41), the Loop has no boundary file so its pool is an 800 m circle (Espresso and Milk at 20 N Wacker is 1.17 km out), Caffe Umbria is River North and Seattle-founded.
Same blanket skip found in: Panama City (b6 "all coffee/bakery/takeaway candidates"), Rio de Janeiro (b6), Bogotá (b5 "all"), Washington D.C. (b6 "others chains"). 
Method: `HP_BATCH=rp gap_fill.py todo` = every cached venue per open slot (earlier rejections included), `annotate.py`; brief `RP_BRIEF.md` (no group skips: one skipped entry per venue; a chain rejection needs the count and URL; takeaway and dive open under CHECKLIST I); `RP_CHECK/AUDIT/SAFETY` briefs. 163 open slots, 945 venues.
Funnel: 5 pickers 71 -> gate 70 (Old Ebbitt Grill: chain flag, no count) -> checkers 61 (2 note/name fixes: Mami Chula, Manoel & Juaquim; dropped Hero Coffee Bar (several stores, no full list), Al's #1 Italian Beef (franchises in AZ/CA/NV/TX), Tune Inn (restaurant & bar, no cheap wording), Disco Jaguar (outside Chapinero), Red Club Casco (no DJ/dance evidence); Jimmy's Woodlawn Tap and Boulangerie Saint Georges UNVERIFIED (Facebook, browser pane had closed) then CONFIRMED by a browser re-check) -> follow-up picker on the 5 reopened slots: Cafe Deko (Loop coffee) confirmed, Vista Corona dropped (Corona beer-brand venue in several countries) -> full fresh audit 66/66 -> bar safety 25/25 ok -> check_picks 66 / 0 -> stage 66, apply 5 cities, parity 0, check_sheet_parity 0.
Loaded: Chicago 12 (25 -> 37), Washington D.C. 9 (29 -> 38), Bogotá 15 (12 -> 27), Panama City 15 (7 -> 22), Rio 15 (14 -> 29). Loop: Cafe Deko (coffee), Remington's (fine). Intelligentsia stays out: 16 coffeebars on its own locations page.
Lessons: (1) the browser pane closes when the last agent closes the last tab; agents now get "never close the tab named seed". (2) A grouped skip line in any picks file is a defect: check `skipped` for "/" names or comma hoods before trusting an empty slot (about 5 cities had one; list above). (3) Open questions for Jeff: El Mono Bandido now shows in two Bogotá hoods (no rule forbids a brand twice); Pelican/Pelican Club in Alicante the same.

### Batch 8, 25 cities (Kuwait City to Funchal, `work/b8_slugs.txt`; mainland China skipped): LOADED 2026-11-16 (409 picks)
Jeff 2026-11-16: "g2f first, then thin neighborhoods with what's left". Free monthly calls only: `fetch_rank.py` gate changed so the trial-end stop applies only past the 1,000 free calls; it stopped exactly at 1,000 (no paid call). `build_areas.py` moved to Overture release 2026-10-21.0 (2026-08-19.0 was removed from S3); Ko Samui's stale area file rebuilt with `--force`. Pre-flight: 23 suspect points, 0 moved (the 3 real ones, Abidjan Riviera, Samarkand Registan, Hue Kim Long, were already fixed; the review cache was stale).
Google: 612 area calls + 166 article-name verifies + 222 name searches = 1,000. **The name (gap) searches stopped part-way through Siem Reap: Siem Reap (part) and Bucharest, Dubrovnik, Colmar, Banff, Marmaris, Fethiye, Samarkand, Aswan, Funchal had no gap search**; their empty slots were picked from the area pool only and can get the name search on December's free calls.
Funnel: 5 discovery agents (246 article names) -> 5 pickers 436 -> gate 435 (Banff Ave Brewing: chain without count) -> 8 checkers: 399 confirmed, 24 fixed (names, notes from the page, NÜMF/Kochi Aidad near, Panorama kind local, Osteria Galletto local chain), 12 dropped -> full fresh audit of 423: 9 fixed (Rundle Bar note, SamCraft and Local local chains, Fedya Shaurma Latin name, Vigonovo note blanked, Ukllay chain mark removed, Palmieri 3 outlets), 14 dropped (incl. Nautika closed for the 2026 season, CoCoRum 5.8 km from Mae Nam) -> bar safety 111/111 ok -> loaded 409. Hood-picks parity 0; sheet parity 0. check_picks.py shows 34 type-guess flags (b7 had 29); the gate is the authority.
Watch: Cave Bar More (Dubrovnik) one 2024-data listing says temporarily closed (own page did not); Sakurajima kiwami (Cebu) Facebook says "Opening Soon" though open on Google; Siem Reap under-filled (browser failures in the pick run).

### Batch 8 name searches (b8n, 2026-12-14; Jeff: "Yes, go"): LOADED, 14 picks in 5 cities (commit 6576c902)
The 10 batch-8 cities that missed their name searches (Siem Reap part, Bucharest, Dubrovnik, Colmar, Banff, Marmaris, Fethiye, Samarkand, Aswan, Funchal): 140 Text Search calls on December's free calls. Pools cut to the new name-search venues only. Funnel: 3 pickers 15 -> gate 15 -> checkers 14 (LUUQ dropped: same name as a 61+ outlet Turkish franchise) -> full audit 14/14 -> bar safety 9/9 ok -> loaded 14. Banff, Marmaris, Samarkand, Aswan, Funchal: no new venue passed.

### Google free calls are per SKU (2026-12-14)
Jeff's Cloud billing report by SKU shows each SKU gets its own 1,000 free calls a month (Text Search Ent+Atmosphere and Nearby Search Ent+Atmosphere each had 1,000 free in Sep and Oct). `fetch_rank.py` now counts `{"text","nearby","details"}` per month (from 2026-12) and stops each at 1,000; `dive_reviews.py` and `takeaway_type.py` call `F.count_call("details")`. Text is the tight one: a 25-city batch uses about 860 text (336 area, 167 article verifies, 353 name searches) and about 285 nearby. One full batch a month fits the free calls.

### Batch 9, 25 cities (Hiroshima to Carcassonne, `work/b9_slugs.txt`; mainland China skipped): LOADED 2026-12-14 (436 picks)
Google (December, free only): text 991 of 1,000 (b8n 140 + area 336 + article verifies 167 + name searches 348), nearby 285 of 1,000. No paid call. Every empty slot got its name search.
Pre-flight: 121 points, 23 suspects, 0 moved (Durres and Atlanta suspects were a stale review cache). Sharjah added to `DRY_SLUGS` (emirate bans alcohol; bars kinds cafe/hangout/mocktail).
Funnel: 5 discovery agents (248 article names) -> 5 pickers 478 -> gate 466 at first; 23 picks failed only on chain-record wording (count and URL present, "all in Belgrade" not "all in city", or the page URL kept outside the record) and were re-admitted after rewriting the record from the picker's own evidence; 3 stayed out (La Grande Table Marocaine: also in Marrakech; Траппист, Restavracija Strelec, Трпковић: no count) -> 12 checkers: 412 confirmed, 42 fixed from the checker's reading of the page (34 notes trimmed to note_basis, 8 local-chain counts, 5 names: 4 Sofia names in Cyrillic as their pages write them, "Elsewhere"), 19 dropped -> full fresh audit of 454: 17 dropped, 2 fixed (KURO note, The RITZ 2 outlets) -> bar safety 127: 126 ok, 1 held (ZOHO, Guatemala City: armed attack at the door 2026-11-20, four dead; not one of the brief's reasons, held for Jeff) -> loaded 436. Hood-picks parity 0; sheet parity 0. check_picks.py shows 46 type-guess and near flags (b8 34, b7 29); the gate, checkers and auditors are the authority.
Dropped at check: Maestro Cabaret (Hotel Argana's nightclub), Master Lounge Bar (no cocktail list), J'adore & more (London brand), Spiller Park and BRASH (outlets outside Atlanta), Velika Skadarlija (site blocked), Bounty (Qerret, not Golem), 7 Caldos (multi-branch), San Jorge Café (bar first), Barrica (Envigado outlet), Bababa (Da Nang namesake), Benz Eatery and Кафе Бейрут (quoted text not on page), Du Nord 1834 (one address, restaurant first), Shahrayar (branches, no count), Bigla Bar ($$, not dive), Safran (Marrakech outlet), Curry Bowl (Šibenik outlet), Holographik Space (event space).
Dropped at audit: San Antonio Anaqua Garden Bar, CommonWealth, Tenfold Rooftop (all north of Cesar Chavez = Downtown, not Southtown), Veranda (mostly pizza and pasta, not local), Le Cuistot Traditionnel (Centre Ville), La Santa (no sign it is open since 2024), Sibaristica (Obvodny Canal, outside Kolomna), Sugar Mill (no fine evidence), La Bohème (Midoun, 4.1 km), Rai Urban Vege (catering page with injected spam links), Langouste and Mandarina (Stari Grad, slots already filled), STOW (Slovenian brand), Selene (couples-only hotel bar, no non-guest access shown), Luna Folk (jazz lounge, no cocktail list), The Little Tart Bakeshop (note misread the page), Voraz (page shows nothing).
Watch: The Rose (San Antonio) and Blackjack Bar Tapas (Atlanta) each have one MapQuest "Closed" listing; Google shows both OPERATIONAL in this month's cache. Sites with injected spam: Paloma Nera (Split), savcic.rs (Belgrade). Pages with text aimed at AI readers (read as data only): San Francisco Coffee Roasting Company, La Tuna, Gare Aux Gorilles, Gangnam Pocha, Mille et une envies, HeyCat. Brand in two hoods via two branches: てらにし珈琲店 (Hiroshima), La Panadería (San Antonio). Close calls: Arte Dolce (gelateria as bakery), Number 3 (TableCheck page), Spagos Pool Bar (hotel pub with nightlife billing).
Next: batch 10 needs January's free calls (text resets 2027-01-01).
