# Orefarer Tools / Wiki 2.13

Updated for **Orefarer 0.10.3** using the supplied 0.10.2 client plus seven developer releases through 0.10.3. The 0.10.3 notes are an explicit data/rules overlay, not a new client extraction. The corrected FAQ is unchanged. This is a static community tool, not an account integration or a live server data feed.

## Open it

The simplest option is `Orefarer_Wiki_Standalone_v2.13.html`. Download it, then open it in a modern browser. It contains the styles, data, scripts, and artwork in one file. No game login is needed.

For the multi-file site, keep `index.html`, the JavaScript files, `styles.css`, and the three image assets together. Open `index.html`, or serve the directory with `python -m http.server 8000`. The site loads `data.js` without requiring a server-side application.

## Update GitHub Pages

1. Back up the current repository or make a separate branch.
2. Extract the ZIP. Copy the **contents** of the `Orefarer-Tools-v2.13` folder into the repository directory that currently contains `index.html`. Do not put another nested folder in front of the site.
3. Commit the changed files and let the repository's existing Pages deployment run. This package does not change repository settings or publish anything by itself.
4. Open the hosted page and refresh cached files if necessary. The header should show **Tools v2.13 / Game 0.10.3**.

The old `optimizer.js` is no longer loaded. Older standalone releases are not bundled. Preserve any old release files in your repository only when you deliberately want an archive.

## Share a wiki link

Click the small chain-link icon beside a heading, recipe, FAQ question, station, skill or talent. The address bar updates and the link is copied when the browser allows it. The icon by **On this page** copies a link to the current page. On the hosted site these URLs can be shared in Discord; the standalone file produces local file URLs instead. Opening a deep link selects the relevant sidebar category and recipe tab, adjusts conflicting filters, opens the entry and scrolls to it. Back and Forward work between visited routes. Links point to entries, not to personal calculator inputs or cart contents. Keep existing slugs when renaming entries in future releases.

Examples: `#ships/porter-iii`, `#blueprints/porter-iii-blueprint`, `#calculators/travel`, `#faq/reset-talents`, `#patch-notes/0.10.3`.

## Settings and migration

The existing storage key, `orefarer-wiki-v3`, is retained. On the first successful migration, the previous save is backed up under `orefarer-wiki-v3-before-2.10` when local storage is available.

Compatible saved item names, owned inventory, skills, talents, cart quantities, calculator values, and recipe preferences are migrated. Unsupported retired cart entries are retained and flagged rather than deleted. Retired talents are archived, not applied to current calculations.

Overview includes **Export settings backup** and **Import settings backup**. Browser storage is tied to the browser and site origin. A downloaded standalone file does not automatically share the hosted site's settings. Use the backup controls to move settings. Storage restrictions or private browsing can prevent persistence.

## What is included

- Market & Project Profitability: up to ten products, shared stock, Best Bid/Best Ask, optional NPC ore, and recursive cash-cost estimates using the current catalog.
- Collapsible sidebar groups and the Talent Optimizers (experimental) label.

- Rebuilt permanent catalog: 45 active printing recipes, 116 fabrication recipes, 63 shipyard models including deployables and containers, and 611 blueprint variants.
- Current engines, lower-tier engine speed penalties, tuning bonuses, and tuning exhaustion during normal travel.
- Slingshot leg limits, acceleration options, entered queue delay, and an explicit base-time override.
- Exact client crystal formula, expected yields, and at-least-one probabilities.
- Tuning odds, target-or-better chances, same-rarity full-charge refreshes for partly used equipment, limited-attempt expectations, and reserved crystal costs.
- Mining and drone hauling using full-load departure events, round-trip fuel range, cargo pauses, purity, Ore Purifiers, shared mining power, and tuning depletion.
- Buscador models and faction restrictions, Dust Collector and Wayfarer Bay recipes, updated Cargo Expansions, and T4 Drone Bay capacity.
- All four container tiers, blueprint inputs, shipyard concurrency, upgrade material recovery, and scrapping estimates.
- Specialized printing families, direct local-ore inputs including refining time/fees, commission and maintenance reference updates.
- Updated shopping-cart dependencies, owned/completed inputs, optional blueprint production, and production-work import into optimizers.
- Existing FAQ, XP planner, talent optimizers, profile import, recipe filters, cart controls, and Llamanati branding.

See `CHANGELOG.md` for coverage and `tests/TEST_REPORT.md` for verification details.

## Sources

`catalog-0.10.2.json` is the supplied static-client extraction. `data.json` is its adapted website database; `data.js` contains the same object for offline use. `tools/import_catalog.py` regenerates the adapted database, then `tools/apply_patch_0103.py` applies the supplied patch. Resource/refining definitions and historical station structures are retained. The patch text is in `PATCH_NOTES_0.10.3.md`. Crystal matching and unchanged fees/times use the existing client definitions; changed quantities and rules use the patch notes.

Source bundle: `java_file.js`, with SHA-256:

`d7e2a31892f6ba484da9f150be1dcc2e0b47b81350108634ef917b6e10f4e465`

The original executable game bundle and HAR export are **not** included. No authentication token, session capture, personal account inventory, or chat history is packaged.

## Build and test

Regenerate the adapted catalog when its source changes:

```sh
python tools/import_catalog.py
```

Rebuild the standalone file after editing the website:

```sh
node build.mjs
```

Run dependency and arithmetic tests:

```sh
node tests/math.test.cjs
node tests/patch-0103.test.cjs
```

The browser tests require Python Playwright and a Chromium installation. Set `CHROMIUM_PATH` when Chromium is not on the system path. They load the built HTML inline and use a Web Storage fixture, so they do not contact the game or require an account:

```sh
python tests/browser.test.py
python tests/patch-0103-browser.test.py
python tests/profitability-browser.test.py
```

The website itself needs neither Python nor Node to run. Those are development/testing tools only.

## Important calculation boundaries

**Slingshots:** the client prefers a server-supplied base travel time. The default derived hull/engine/fitting time is labeled an estimate. Enter the game's base time for the selected leg to override it. Queue time is not queried. Tuning/Piloting treatment is not silently inferred for the server's base field.

**Hauling:** the forecast models one uniform ore stream and full loads. Drones start aboard, fuel and destination storage are assumed available, and deposits are assumed not to run out. It does not simulate server ticks, random dust mixtures, other players, ore-slot packing, asteroid expiry, or unloading delays. Fuel shown is committed to complete round trips launched within the forecast, even if their return ends later. A finite tuning bonus cannot sustain the same rate indefinitely. The long-run throughput bound and the finite event forecast answer different questions.

**Production:** crystals are supply requirements, not guaranteed mining outputs or craftable components. No crystal market price is assumed. Summed durations are machine work, not a dependency-aware schedule. Specializations are selected manually. The main cart assumes ordinary production, while the printing calculator can model eligible specialized prints and automatic local-ore refining. Inputs are proportionally expanded; per-job rounding, minimum batches and fees can differ from the estimate. User-entered material prices are not fetched market prices. Low-balance fee waivers are not applied automatically.

**Blueprints and upgrades:** a blueprint is separate from a hull's construction costs unless its production is explicitly added. Specialization source blueprints remain items to supply. Copy-source craft ownership is required but is not purchased by the cart estimate. The upgrade calculator handles material recovery and retention/removal of existing material and Fuelless specializations within the same family, not a live fitted ship. It separately lists carryover differences. Fuelless upgrades use a standard next-tier blueprint. The exact blueprint variant for material-only carryover is not specified by the supplied notes and is flagged for confirmation in game. It does not add a different specialization. Cartridge refunds are proportional estimates; whole-item rounding was not specified by the patch notes. Blueprint fees do not receive Industrialist discounts.

**Optimizers:** the search covers up to 100,000 allocations within a 500-point budget. A capped search is labeled best-found, not guaranteed globally optimal. Mining objectives use current steady-state tuning rates, not full-session simulation. Production time optimizes lane-adjusted work. Rank changes in the recommendation are not automatically applied.

**World data:** the station directory is explicitly dated **December 7, 2026**. Current stations, queues, market prices, maintenance/urgent-repair requirements, and active commissions remain server-controlled. Event-only recipes are not part of this permanent catalog. Patch UI features are documented, not recreated as live game interfaces.
