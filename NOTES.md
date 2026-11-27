# TrueDeal AU — build notes

Entry for make.fun bounty **black-friday-deal-finder-01** ("Build the best real
Black Friday deal finder", $250, ends Sun 29 Nov 2026 11:42 AEDT). Built fresh
in this session, which started after the bounty opened (27 Nov 2026 06:08 UTC).
Repo to create later under robertyygu-lab: **black-friday-deal-finder**.
NOT submitted yet — submission happens later with Robert's go-ahead. No GitHub
login was attempted; no signed-in session is available to this run.

## How the deals were found

All 39 deals were researched in this session on 28 Nov 2026, about 09:00 AEDT
(27 Nov 22:00 UTC), by reading published Australian Black Friday round-ups
and store sale pages through web search. Every deal records the exact source
and the check time (`2026-11-27T22:00:00Z`) in `app/data.js` and on its deal
page. All prices are Australian dollars.

Rules followed while researching:

- A deal went in only if a source showed the product, the store, the sale
  price and the usual price together. If any of those could not be verified,
  the deal was left out.
- Deals whose "usual price" looked inflated were either left out or flagged.
  Left out: ECOVACS DEEBOT T80 Omni and Roborock Qrevo Curv 2 Flow (the
  implied usual prices were implausible), Dyson V8 Cyclone (three sources
  gave three different sale prices: $359, $329 and $268). Flagged in the
  site: Dreame L10s Ultra Gen3 (72% off a $1,999 RRP — "Check the RRP").
- Adore Beauty deals were dropped (Estée Lauder Double Wear, SkinCeuticals
  C E Ferulic, La Roche-Posay Anthelios, L'Oréal setting spray) because no
  working store search URL pattern could be confirmed for adorebeauty.com.au
  (all tried patterns returned 404). The prices themselves were verified, but
  the store link could not be.
- The Miu Miu sunglasses deal (Sunglasses Hut) was dropped for the same
  reason — the store's search URL could not be confirmed.

## Store link patterns

Each deal links to the store's own search for that product. The patterns
were checked with a status probe on 28 Nov 2026:

- Amazon AU `amazon.com.au/s?k=` — 200
- JB Hi-Fi `jbhifi.com.au/search?query=` — 200
- The Good Guys `thegoodguys.com.au/search?query=` — 200
- Myer `myer.com.au/search?query=` — 200
- Harvey Norman `harveynorman.com.au/search?query=` — 200
- Big W `bigw.com.au/search?text=`, Kmart `kmart.com.au/search/?q=`, Dyson
  `dyson.com.au/search?q=` — returned 403 to the probe (bot protection);
  these are the stores' standard search URLs and resolve in a real browser.

## Every deal, its source and its check

All checked 27 Nov 2026 22:00 UTC (28 Nov 09:00 AEDT).

| # | Deal | Store | Price / Was | Source |
|---|------|-------|-------------|--------|
| 1 | Blink Outdoor 4 security camera, 5-pack | JB Hi-Fi | $95 / $379 | GadgetGuy, JB Hi-Fi Black Friday 2026 round-up, 27 Nov 2026 |
| 2 | Eufy Omni C28 robot vacuum | JB Hi-Fi | $497 / $1,499 | GadgetGuy, JB Hi-Fi round-up |
| 3 | Sennheiser Momentum Wireless 4 | JB Hi-Fi | $249 / $579 | GadgetGuy, JB Hi-Fi round-up |
| 4 | Samsung 85" QN70H Neo QLED 4K TV | JB Hi-Fi | $1,945 / $3,895 | GadgetGuy, JB Hi-Fi round-up |
| 5 | Motorola Razr 50 Ultra 5G 512GB | JB Hi-Fi | $849 / $1,699 | GadgetGuy, JB Hi-Fi round-up |
| 6 | Google Pixel 11 5G 256GB | JB Hi-Fi | $997 / $1,499 | GadgetGuy, JB Hi-Fi round-up |
| 7 | LG UltraGear 27GX700A OLED monitor | JB Hi-Fi | $649 / $1,399 | GadgetGuy, JB Hi-Fi round-up |
| 8 | Lenovo Tab Pro 12.7" 3K 128GB | JB Hi-Fi | $399 / $799 | GadgetGuy, JB Hi-Fi round-up |
| 9 | Philips 2000 Series 4.2L airfryer | JB Hi-Fi | $88 / $179 | GadgetGuy, JB Hi-Fi round-up |
| 10 | Amazon Echo Dot 5th gen | JB Hi-Fi | $49 / $129 | GadgetGuy, JB Hi-Fi round-up |
| 11 | Logitech G305 Lightspeed mouse | JB Hi-Fi | $49 / $99 | Press Start, JB Hi-Fi 100 half-price deals, 26 Nov 2026 |
| 12 | Apple AirPods Pro 3 | Amazon AU | $284 / $429 | GadgetGuy, Amazon Black Friday 2026 round-up, 27 Nov 2026 — flagged "New low" (several round-ups call it a record low) |
| 13 | Amazon Kindle Colorsoft 16GB | Amazon AU | $237 / $449 | GadgetGuy, Amazon round-up |
| 14 | Blink Video Doorbell 2K+ | Amazon AU | $44 / $109 | Amazon Black Friday live round-up, 27 Nov 2026 |
| 15 | Amazon Fire TV Stick 4K | Amazon AU | $49 / $129 | GadgetGuy, Amazon round-up |
| 16 | Dreame L10s Ultra Gen3 robot vacuum | Amazon AU | $549.99 / $1,999 | GadgetGuy, Amazon round-up — flagged "Check the RRP" |
| 17 | Ninja Slushi frozen drink maker | Amazon AU | $195 / $599.99 | GadgetGuy, Amazon round-up |
| 18 | Sony WH-CH730N headphones | Amazon AU | $148 / $229.95 | GadgetGuy, Amazon round-up |
| 19 | Logitech G502 Hero gaming mouse | Amazon AU | $49.99 / $149.95 | GadgetGuy, Amazon round-up |
| 20 | PlayStation DualSense controller | Amazon AU | $79 / $119.95 | GadgetGuy, Amazon round-up |
| 21 | Garmin Vivoactive 5 smartwatch | Amazon AU | $247 / $499 | GadgetGuy, Amazon round-up |
| 22 | Anker 20,000mAh power bank | Amazon AU | $69.99 / $169.99 | GadgetGuy, Amazon round-up |
| 23 | Shark CryoGlow LED face mask | Amazon AU | $498 / $699.99 | WHO, Amazon Black Friday sale 2026, 27 Nov 2026 |
| 24 | Crocs Classic Clog | Amazon AU | $39.99 / $79.99 | WHO, Amazon Black Friday sale 2026, 27 Nov 2026 |
| 25 | LG 65" OLED AI B6 4K Smart TV | The Good Guys | $2,491 / $3,295 | Groupon AU, The Good Guys Black Friday deals, verified 27 Nov 2026 |
| 26 | Ecovacs DEEBOT N20 Pro Plus | The Good Guys | $495 / $999 | Groupon AU, The Good Guys deals |
| 27 | HP 15.6" AI laptop, Core Ultra 7 | The Good Guys | $1,199 / $1,899 | Groupon AU, The Good Guys deals |
| 28 | Philips 9L Dual Basket XXL air fryer | The Good Guys | $198 / $399 | The Good Guys in-store Black Friday signage, via Facebook post, 21 Nov 2026 |
| 29 | Dyson V16 Piston Animal | Dyson | $898 / $1,349 | Ranzware, Black Friday 2026 Australia round-up, 27 Nov 2026 |
| 30 | Dyson V15 Detect Absolute + Dok | Dyson | $788 / $1,299 | Ranzware, Black Friday 2026 Australia round-up |
| 31 | Dyson Supersonic Nural hair dryer | Myer | $449 / $699 | Gourmet Traveller, Best Black Friday sales 2026, 27 Nov 2026 |
| 32 | LEGO Star Wars Mos Eisley Cantina | Big W | $59 / $129.99 | BricksValue, LEGO Black Friday 2026 Australia, checked 27 Nov 2026 |
| 33 | LEGO Pokemon Pikachu and Poke Ball | Big W | $199 / $279 | BIG W Black Friday 2026 page, Nov 2026 |
| 34 | Hot Wheels City Roller Coaster Rally | Big W | $39 / $79 | BIG W Black Friday 2026 page, Nov 2026 |
| 35 | Nintendo Switch 2 console | Big W | $688 / $769 | BIG W Black Friday 2026 page, Nov 2026 |
| 36 | LEGO Magnolia Branches | Kmart | $39 / $99.99 | BricksValue, LEGO Black Friday 2026 Australia, checked 27 Nov 2026 |
| 37 | LEGO Retro Telephone | Kmart | $19 / $39.99 | BricksValue, LEGO Black Friday 2026 Australia |
| 38 | LEGO Bluey's Family House | Kmart | $49 / $99.99 | BricksValue, LEGO Black Friday 2026 Australia |
| 39 | Dyson V16 Piston Animal Submarine | Harvey Norman | $1,178 / $1,395 | DreamsFinder, Harvey Norman Black Friday deals guide, 23 Nov 2026 — only 16% off, kept to show the signal working |

Coverage: 39 deals, 16 categories, 8 stores. 25 deals at 50% off or better.
Biggest saving: $1,950 (Samsung 85" QN70H TV). Biggest discount: 75% (Blink
Outdoor 4, 5-pack).

## The "really a deal" signal

Computed from the discount against the usual price, with two research flags
overriding it:

- **New low** — sources call it a record low (AirPods Pro 3 only).
- **Real deal** — 50% off or more.
- **Good deal** — 40–49% off.
- **Decent saving** — 30–39% off.
- **Modest saving** — 20–29% off.
- **Small saving** — under 20% off.
- **Check the RRP** — big discount, but the usual price looks high (Dreame
  L10s Ultra Gen3 only).

## Verification (28 Nov 2026)

Browser test (`shots.mjs`, headless Chrome via playwright-core) — all passed:

- Board renders 39 cards; "39 of 39 deals".
- Search "Dyson" narrows to 4 cards; category filter Toys shows 6; store
  JB Hi-Fi + 50%+ shows 10; sort by price low-to-high puts the $19 LEGO
  Retro Telephone first.
- Deal page for AirPods Pro 3 shows "New low" verdict with the full check.
- Phone viewport (390×844) renders 39 cards with the single-column layout.
- Zero console errors, zero page errors, zero non-local requests (the site
  makes no network requests at all).
- 4 screenshots, all JPEG under 256 KiB: 1-board-desktop.jpg (1280×800),
  2-search-dyson-desktop.jpg (1280×800), 3-deal-airpods-desktop.jpg
  (1280×800), 4-board-phone.jpg (390×844).

Kit check and transcript bundle results are recorded in the run report
(see the make.fun daily log); this file records the research and the
browser verification only.

## Files

- `app/index.html`, `app/style.css`, `app/main.js`, `app/data.js` — the site,
  written fresh in this session. No copied code from any earlier entry.
- `main.ts` — hand-in program (copies app/ + screenshots/ to /output, writes
  dossier.json via vendor/makefun-frontend.ts).
- `serve.ts` — local dev server (Node standard library only).
- `vendor/makefun-frontend.ts` — kit copy, unchanged (sha256 verified
  identical to the kit's).
- `LICENSE` — MIT, from the kit starter.
- `shots.mjs` — the browser test / screenshot script (not part of the site).
- `screenshots/` — 4 real renders of the site's own code.
