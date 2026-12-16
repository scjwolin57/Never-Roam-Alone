# "Bring cash" warning on the cost card: definition for Jeff (2026-12-16)

Jeff asked for a warning under the cost-estimate votes for countries or cities where cash is
absolutely necessary because cards do not work or ATMs are restricted (example: US visitors
to Cuba). A preview is built on Havana (not committed). Rulebook §4.1: this is a new fact, so
the definition needs your approval before any research.

## Proposed definition

A country (or a single city, where only that city differs) gets a **Bring cash** warning when
a dated government source says one of these:

| Kind | Meaning | Example |
|---|---|---|
| `blocked` | Cards issued abroad (all, or from named countries) do not work in shops or ATMs: sanctions, or Visa and Mastercard have left | Cuba (US-issued cards), Iran, Russia, Belarus, North Korea |
| `cash` | Foreign cards technically work, but the government advice says to bring cash because almost nowhere takes them and ATMs that accept foreign cards are rare, empty or unreliable | to be researched (likely candidates: Afghanistan, Libya, Lebanon, Myanmar, Syria, Venezuela, Turkmenistan, Eritrea) |

Not a warning: card acceptance that is just low. The "Paying by card" tile already shows the
percentage, and a low figure alone is not "cash is absolutely necessary".

Rules (same bar as the "before you rent" notes):
- At least two independent dated sources (US State Department, UK FCDO, Government of Canada,
  Australian Smartraveller, the country's own authority). Never from memory.
- Note: at most 2 sentences, naming who is affected ("cards issued by US banks").
- `who`: the card-issuing countries it applies to, when it is not everyone.
- Checked date shown on the card ("Checked Oct 2026").
- Data: `cash-notes.js`, country-keyed, site-only (like `rental-notes.js`); not in the sheet.

## Already sourced (from the 2026-10-06 rental notes, both sources each)

Cuba (US cards), Iran, Russia, Belarus. North Korea is not in the rental notes and needs research.

## Our guides in candidate countries

- **`blocked`:**
  - Cuba: 5 guides
  - Iran: 11 guides
  - Russia: 12 guides
  - Belarus: 1 guide
  - North Korea: 1 guide
- **Possible `cash` (research decides):**
  - Afghanistan: 2 guides
  - Syria: 2 guides
  - Libya: 1 guide
  - Lebanon: 1 guide
  - Myanmar: 1 guide
  - Venezuela: 1 guide
  - Turkmenistan: 1 guide
  - Eritrea: 1 guide
  - Sudan: 2 guides
  - Yemen: 1 guide
  - Somalia: 1 guide
  - South Sudan: 1 guide

## Questions for Jeff

1. Approve the definition (two kinds, two sources, site-only)?
2. Russia's "Paying by card" tile says 80 to 90% of businesses take cards, which is true for
   Russian cards only. In `blocked` countries, should the tile add "(local cards only)"?
3. Show the warning to everyone, or only to readers whose saved passport matches `who`
   (Cuba: US)? Preview shows it to everyone, worded with who it applies to.

---

## Decision and research log (2026-12-16)

Jeff: "research as it appears that european bank cards dont work in cuba either". The
definition was approved by that go-ahead. Questions 2 and 3 above are still open: the card tile
is unchanged, and everyone sees the warning.

Research read the UK FCDO and Canada pages directly, and Smartraveller in a browser. US State
Department pages block automated reading (Cloudflare), so none are cited.

| Country | Kind | Sources (updated) | Note |
|---|---|---|---|
| Cuba | blocked | FCDO 2026-09-25, Canada 2026-10-05 | Since 6 June 2026, Visa and Mastercard from any country no longer work. Jeff was right that it is not only US cards. |
| Iran | blocked | FCDO 2026-11-18, Canada 2026-10-13 | |
| Russia | blocked | Canada 2026-11-19, FCDO 2026-12-01 | FCDO says "may not" be able to access money. |
| North Korea | blocked | FCDO 2025-12-10 (current 2026-12-16), Canada 2026-10-15 | Canada: some hotels take cards with notice. |
| Eritrea | blocked | Canada 2026-10-14, Smartraveller 2026-12-05 | FCDO has no card text. |
| Sudan | blocked | Canada 2026-10-13, FCDO 2026-05-11 | FCDO is softer ("difficult", "most"). |
| Belarus | cash | FCDO 2026-12-01, German FFO 2026-06-19 | Canada (2026-07-02) says many places take cards. Older and disagrees. |
| Venezuela | cash | Canada 2026-10-13, FCDO 2026-11-18 | |
| Afghanistan | cash | FCDO 2026-07-30, Canada 2026-10-14 | |
| Syria | cash | FCDO 2026-11-18, Canada 2026-07-23, Smartraveller 2026-12-04 | All say "may not" work. |
| Libya | cash | FCDO 2026-07-21, Canada 2026-12-01, Smartraveller 2026-12-05 | FCDO alone says cards cannot be used at all. |
| Lebanon | cash | FCDO 2026-12-15, Smartraveller 2026-12-10 | Canada (2026-11-18) says many stores accept cards. |
| Myanmar | cash | FCDO 2026-08-04, Canada 2026-11-06 | Smartraveller says cards are widely accepted at hotels, shops and restaurants. |
| Turkmenistan | cash | FCDO 2026-10-21, Smartraveller 2026-12-04, Canada 2026-10-14 | |
| Yemen | cash | Canada 2026-10-13, Smartraveller 2026-12-03 | |
| Somalia | cash | FCDO 2026-06-04, Canada 2026-10-15 | ATMs in Hargeisa take international cards; that is not one of our guides. |
| South Sudan | cash | FCDO 2026-08-25, Canada 2026-11-27 | |
| **Iraq** | **held** | Canada 2026-07-23 only | FCDO and Smartraveller have no card text. US page unreadable. |

**Found a copy that has drifted:** `rental-notes.js` says for Cuba that only US-issued cards
fail. Since June 2026 that is out of date. The note is held for Jeff (not changed in this task).

---

## Pass 2: every country (2026-12-16)

Jeff: "have a notice for any country where foriegn cards may present a problem, regardless of nationality. The warnings can be tailored for specific nationalities if they are signedin with a passport attached, otherwise make it a blanket statement. Find any other currency related relevant information, such as in argentina where there is two rates for cash exhange and it is prefered to have clean new USD bills for exchange".

Method: the UK FCDO (gov.uk content API) and Canada money sections for 216 countries were read by script; four agents sorted each into a heading level, tips and passport notes, quoting the text; Smartraveller money sections (179 pages, read in the browser) were then the second source for every one-source item. A heading or tip ships only with two sources. Hand checks dropped the Guatemala, Ecuador and Albania card headings (Australia only said cards work in cities, which is no support) and the Bulgaria leva tip (expired 30 June 2026). Six headings came down one level where Australia was milder (Algeria, Angola, Bosnia and Herzegovina, Guyana, Kosovo, Pakistan: "Bring cash" to "Foreign cards may not work"). Name mismatches caught: Equatorial Guinea, Guinea-Bissau and Republic of the Congo had been paired with the wrong Australian page, so nothing from those pages was used. The 17 countries checked by hand first keep their wording. Zimbabwe added by hand (UK, Canada and Australia all say bring US dollars cash; old or torn notes refused).

Result: 127 countries, 425 guides: 7 blocked, 45 cash, 49 cards, 26 tips only; 100 tips; 9 passport notes.

**Argentina:** none of the three governments mentions two exchange rates or a need for clean new US notes now (Argentina ended its currency controls in 2025). The only Argentina item is a cards heading: Canada (low ATM limits for foreign cards) and Australia (Australian cards failing at ATMs). Nothing on rates is shown. Clean-note tips that are sourced: Cambodia, Myanmar, Russia, Sudan, South Sudan, Timor-Leste, Uzbekistan, DR Congo, Zimbabwe.

**Not readable:** US State Department pages (blocked to scripts). Smartraveller has no page for Cabo Verde, Suriname, Togo, São Tomé, Equatorial Guinea, Guinea-Bissau, Republic of the Congo and most territories, so their one-source items stay held.

**Sweden and other cashless places:** many shops no longer take cash. That fits no tip kind yet; a "cash may not be accepted" kind is a possible addition (Jeff to decide).

### Held, one source only (133 items)

- Algeria: tip: Black-market currency exchange is illegal.
- Algeria: tip: Declare all foreign currency on arrival and keep bank receipts for every exchange; you must show them when you leave.
- Angola: tip: Newer US dollar bills are preferred.
- Angola: tip: The kwanza is not convertible abroad; change dollars at exchange bureaus in Luanda or at local banks.
- Anguilla: tip: US dollars are widely accepted.
- Aruba: tip: US dollars are widely accepted alongside the florin.
- Bahamas: tip: It is illegal to leave with more than 10,000 Bahamian dollars.
- Bahrain: tip: US dollars and Saudi riyals are widely accepted.
- Bangladesh: tip: You need a ticket out of Bangladesh to exchange taka for US dollars.
- Bangladesh: tip: You cannot leave with more US dollars than you declared on arrival.
- Belize: tip: US dollars are widely accepted; change is often given in Belize dollars, so confirm which currency a price is in.
- Belize: tip: Black-market exchange is punishable by law; use banks or official exchange offices only.
- Bermuda: tip: The Bermudian dollar is interchangeable with the US dollar.
- Bolivia: level cards
- Burundi: tip: US dollars must be dated after 2006 and without tears, or they are refused.
- Burundi: tip: An unofficial exchange rate exists and can differ greatly from the official rate.
- Cabo Verde: level cards
- Chad: level cash
- Chad: tip: Taking local currency out is prohibited; foreign currency taken out is limited to what you declared on arrival.
- China: tip: Using foreign currency for everyday payments is illegal; exchange only at approved places.
- Colombia: tip: Exchange US dollars and euros only at banks and authorised exchanges; do not change money on the street.
- Costa Rica: level cards
- Curaçao: tip: US dollars are widely accepted alongside the guilder.
- Côte d'Ivoire: tip: You can bring up to 500,000 CFA francs in cash into the country.
- DR Congo: tip: Any foreign currency must be declared when you leave.
- Democratic Republic of the Congo: tip: Any foreign currency must be declared when you leave.
- Denmark: level cards
- Egypt: level cards
- Egypt: tip: US dollars are preferred, especially at tourist sites; some tour operators want US cash only.
- Egypt: tip: At the Taba border crossing all payments are in US dollars cash and ATMs are unreliable.
- Equatorial Guinea: tip: You may need to declare all currency on arrival and departure; import and export limits may apply
- Ethiopia: tip: Black-market exchange is illegal; use banks or official exchange offices
- Ethiopia: tip: Keep exchange receipts or you may not be able to change birr back
- Faroe Islands: level cards
- French Guiana: level cards
- Gabon: tip: Euros and US dollars are widely accepted, with high exchange charges
- Gambia: tip: US dollars, euros and CFA francs are widely accepted
- Gambia: tip: A currency declaration form must be completed on arrival
- Georgia: tip: Avoid unlicensed exchange facilities
- Ghana: tip: Exchange only at banks or forex bureaus; deals with private people are illegal; record exchanges on the T-5 form
- Ghana: tip: Export of cedis is prohibited; spend or reconvert before leaving
- Gibraltar: tip: Notes issued in Scotland or Northern Ireland are not usually accepted
- Greece: level cards
- Guinea: tip: Foreign currency taken out is limited to the amount declared on arrival
- Guinea-Bissau: tip: Import and export of local currency is prohibited
- Guyana: tip: US dollars are widely accepted
- Guyana: tip: Exchange only at banks, hotels and established cambios
- Haiti: level cards
- Haiti: tip: Prices are often quoted in Haitian dollars (5 gourdes) or US dollars
- Honduras: level cards
- Hungary: tip: Euros accepted in Budapest where signposted, at poor rates; avoid unofficial moneychangers
- India: tip: Non-residents may not import or export rupees
- Indonesia: level cards
- Indonesia: tip: Use only licensed changers with a Bank of Indonesia logo and QR code
- Iraq: level cash
- Iraq: tip: US dollars are accepted in some shops
- Israel: level cards
- Israel: tip: In Palestine the Jordanian dinar, shekel and US dollar are all accepted
- Israel: tip: Taba border payments are cash only; bring US dollars
- Italy: tip: Cash payments only for transactions under 1,000 euros
- Jordan: tip: Only US dollars and euros are easily convertible
- Kazakhstan: tip: Damaged or marked notes and US dollars issued before 2013 may be refused
- Kazakhstan: tip: Change money only at banks or authorised exchanges, with your passport
- Kazakhstan: tip: Foreign cash over 10,000 US dollars may not be exported (only in tenge)
- Kenya: level cards
- Kiribati: tip: The Australian dollar is the currency
- Kuwait: tip: US dollars are widely accepted
- Kyrgyzstan: tip: US notes from before 2007 are usually refused or charged extra
- Kyrgyzstan: tip: Som is usually unavailable outside Kyrgyzstan; US dollars are the easiest currency to exchange
- Laos: tip: Kip is hard to get or exchange outside Laos; US dollars and Thai baht are commonly accepted
- Liberia: tip: You cannot take more than 7,500 US dollars in cash out
- Madagascar: tip: Euros are widely accepted; US dollars sometimes in Antananarivo, major cities and tourist areas.
- Madagascar: tip: You may not take Malagasy ariary out of the country.
- Malaysia: tip: You need approval before taking ringgit worth 10,000 US dollars or more into or out of Malaysia.
- Malaysia: tip: You may leave only with the amount of currency declared on arrival.
- Mexico: tip: There is a limit on how many US dollars residents and foreigners can exchange, depending on immigration status.
- Moldova: tip: Bring notes in perfect condition, or they may be refused.
- Moldova: tip: Euros are accepted.
- Montserrat: level cards
- Morocco: level cards
- Morocco: tip: It is illegal to take dirhams out; unused dirhams can be changed back at the airport with proof of purchase.
- Mozambique: tip: Use only authorised exchange bureaus.
- Nepal: tip: Indian rupees are widely accepted in larger cities and tourist areas.
- Nepal: tip: Indian rupee notes above 100 are prohibited.
- Netherlands: level cards
- Nicaragua: tip: Exchange money only at banks or official exchange offices.
- Niger: tip: Exchanging more than 1 million CFA francs needs Ministry of Finance authorisation, available from major banks.
- Nigeria: tip: US dollars are widely accepted.
- Nigeria: tip: Taking naira out of the country is limited by law.
- North Macedonia: level cash
- North Macedonia: tip: Change money only at banks or official exchanges, never with street dealers.
- Pakistan: tip: Currency can be exchanged at all international airports.
- Palestine: tip: There is no official currency; Jordanian dinars, Israeli shekels and US dollars are all accepted.
- Panama: tip: Counterfeit US$50 and US$100 bills are an issue; carry only small US dollar bills.
- Paraguay: level cards
- Paraguay: tip: Only new US$100 bills can be exchanged.
- Peru: level cards
- Peru: tip: The US dollar is widely accepted.
- Philippines: level cards
- Philippines: tip: You may bring in up to 50,000 Philippine pesos; more needs written authorisation.
- Republic of the Congo: level cash
- Republic of the Congo: tip: Major hotels and stores generally accept euros and US dollars.
- Romania: tip: Carry crisp notes; merchants may refuse worn ones.
- Rwanda: tip: Most shops will not accept or exchange US dollars printed before 2006.
- Saint Helena: level cash
- Saint Helena: tip: British pounds in cash are accepted at most places, with change given in St Helena pounds.
- Saint Pierre and Miquelon: tip: Canadian dollars are widely accepted.
- Saint-Martin: tip: US dollars are widely accepted alongside the euro.
- Serbia: tip: Euros are not legal tender; banks and exchange offices convert them readily.
- Serbia: tip: Scottish and Northern Irish banknotes cannot be exchanged.
- Seychelles: tip: Rupees, euros and US dollars are all accepted for payment.
- Seychelles: tip: Exchanging at any rate other than the official one is prohibited; use banks, hotels, casinos or the airport.
- Sint Maarten: tip: US dollars are widely accepted.
- Spain: tip: Use only official exchange offices or banks; unofficial changers may give counterfeit money.
- Suriname: tip: Exchanging money on the street is illegal; use hotels, banks or official cambios.
- Suriname: tip: Bring US dollars or euros; British pounds cannot be exchanged.
- São Tomé and Príncipe: tip: US dollars, euros and CFA francs are widely accepted for exchange at banks.
- Taiwan: level cards
- Tajikistan: tip: Exchange booths may refuse damaged or marked notes and US dollars issued before 2013.
- Tanzania: tip: Pound notes not issued by the Bank of England may get a lower exchange rate.
- The Gambia: tip: US dollars, euros and CFA francs are widely accepted.
- Timor-Leste: tip: Bringing 20,000 US dollars or more needs Central Bank authorisation before you arrive.
- Togo: tip: Exchange foreign currency only at banks or official exchange offices.
- Turkey: tip: Banks and exchanges may refuse 50 and 100 US dollar bills because of counterfeits.
- Turkey: tip: Exchange only at reputable banks or official exchange offices.
- Turks and Caicos Islands: level cards
- Turks and Caicos Islands: tip: The currency is the US dollar.
- Türkiye: tip: Banks and exchanges may refuse 50 and 100 US dollar bills because of counterfeits.
- Türkiye: tip: Exchange only at reputable banks or official exchange offices.
- Ukraine: tip: Scottish and Northern Irish notes are not accepted.
- Uruguay: tip: Some businesses accept US dollars and Argentine pesos.
- Uzbekistan: tip: You cannot leave with more foreign currency than you brought in.
- Vatican: tip: Cash payments are limited to transactions under 1,000 euros (Italy's rule).

---

## Pass 3 question: cards outside Visa and Mastercard (2026-12-16)

Jeff: "Cards issued outside the visa or mastercard network may not work at atm's in certain countries. I have a discover card network checking account and couldnt withdraw cash in Jordan or Uruaguay".

**What the research found**

- UK, Canada and Australia travel advice says almost nothing about card networks. Discover is never named; American Express is named only for Cyprus ("not widely used"). So the two-government-source rule cannot cover this.
- The primary source is Discover's own country lookup (travel.discoverglobalnetwork.com/global-acceptance, data "as of 12/31/2025"). For each country it gives a level (many / growing number / limited / no locations accept your card) and, where it has them, the ATM banks that take the card.
  - Jordan: "No locations accept your card here"; ATM coverage "emerging".
  - Uruguay: "Growing number of locations"; ATMs: BROU only, plus any ATM with the Discover, Diners Club or PULSE logo.
  - Both match what happened to Jeff.
- Capital One's own help page ("Traveling with your debit card") tells its debit customers to look for Discover or PULSE ATMs in North America and the Caribbean, and Discover or Diners Club ATMs elsewhere. So Capital One debit cards now run on Discover. Press reports say this applies to about 25 million cards since mid-2025, but those reports could not be read in full (paywalls).

**Proposed definition (needs Jeff's yes)**

- `disc`: Discover's own level for the country (`many` / `growing` / `limited` / `none`) and the named ATM banks, with the as-of date. Source: Discover's lookup. One primary source counts as confirmed under §4.3.
- Shown in the "Cash and cards" popup as a line for Discover, Diners Club and Capital One debit cards, e.g. "Discover, Diners Club and Capital One debit cards: no ATMs in Jordan take them yet (Discover, Dec 2025)."
- Where the level is `none` or `limited`, the cost card shows the box even if the country has no other note. Heading: "Discover cards may not work".

**Questions**

1. Add it on that definition?
2. Show the box for `none` / `limited` countries that have no other note, or keep it inside the popup only?
3. Reading the data: Discover's lookup only answers one country at a time through the page. Reading its data feed directly was refused by the safety check, so it needs Jeff's OK; otherwise the 197 countries are read one by one through the page.

**Jeff's answers (2026-12-16)**

1. Yes, add it.
2. "Popup only": no box on the card for countries without another note; the line sits inside the "Cash and cards" popup.
3. Reading Discover's data feed was refused by the safety check (and the feed itself answered "Forbidden"), so Jeff said "Read page, notice countries": the countries that already have a notice were read one by one through Discover's page.

## Pass 3 result: Discover line (2026-12-16)

- Read: every country that has a notice, except the 7 "Cards don't work here" countries (no line there: no card works). 120 countries read on Discover's page on 2026-12-16 (Discover data as of 31 Dec 2025).
- Written: `disc` on 119 countries in `cash-notes.js` (`lv` = shops level, `atm` = Discover's named ATM networks, `[]` where Discover says "ATM coverage is emerging", `d` = 2025-12-31).
- Not written: São Tomé and Príncipe. Discover's search has no match for it, so there is no source and no line.
- Name matches: Discover's own names were used where they differ (Czech Republic, Ivory Coast, DR Congo, Swaziland for Eswatini, Turkey, Myanmar, Gambia, Micronesia, Saint Kitts and Nevis); each result was checked against the popup heading before saving.
- Shown in the popup, below the government sources, with its own source line (Discover Global Network, data date; Capital One help page): "Shops and hotels that take them: many / a growing number / a few / none yet" and "ATMs that take them: only <networks> / none yet".
- Counts:

| Shops level | Countries |
|---|---|
| none | 81 |
| limited | 6 |
| growing | 15 |
| many | 17 |
| total | 119 |

ATM networks named: 44 countries. "ATM coverage is emerging" (no ATM named): 75 countries.
