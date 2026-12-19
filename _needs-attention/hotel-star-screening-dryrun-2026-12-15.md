# Hotel star screening: dry run (2026-12-15)

Rules (decisions.md 2026-12-15): Comfort and Luxury count only Agoda type Hotel or Resort; a 5 star needs an Agoda guest score of 8.5+; other types go to a backup list. No searches used, nothing written to the site.

## Files for Jeff

- `hotel-star-review-2026-12-15.csv`: 41 hotels in 28 guides with one warning sign that moves a tier figure by more than 5%. Last column: your call (keep / Budget / Comfort / Luxury / drop). Until you decide, they stay out.
- `hotel-star-backup-2026-12-15.csv`: 17,430 inns, guesthouses, B&Bs, pensions, riads, ryokans and motels rated 3 to 5 stars in 696 guides (Marrakech: 480 riads). For later review; last column: include as Comfort / Luxury, or leave out.

## What the rules do (Agoda-measured tiers only)

| | Same (within 5%) | Up | Down | Lost (too few left) |
|---|---|---|---|---|
| Comfort | 543 | 133 | 36 | 20 |
| Luxury | 154 | 88 | 28 | 67 |

A lost tier falls back to Google Hotels in the re-run (its own star class), or is not shown.

Removed by each rule (5 star listings in guide areas): guest score under 8.5: 2,846; no score: 3,263; not a hotel or resort: 2,114; two or more warning signs: 145.

## Open question

Google-sourced tiers use Google's own star class but no guest-score bar. Should Luxury from Google also need a score (for example 4.3 of 5)?
