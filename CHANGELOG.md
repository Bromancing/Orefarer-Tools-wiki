# Orefarer Tools 2.13 - Game 0.10.3

- Name-based hash links for all sidebar pages, section headings, recipes, specialized ship variants, FAQ questions, resources, stations, skills and talents.
- Copy-link icons and permanent ingredient links; direct routes open the necessary menu, tier tab and expandable entry. Browser history supports Back and Forward.
- Calculator inputs, recipes, sidebar grouping and FAQ source are unchanged.
- No live deployment; future renames should preserve link slugs or add aliases.

## Previous release

# Orefarer Tools 2.12 - Game 0.10.3

- Recreated the Ecind Market & Project Profitability calculator from recovered Preview 7 requirements and current recipes; the actual prototype file was unavailable.
- Supports up to ten outputs, shared owned inventory, ore purity, Best Bid / Best Ask, optional NPC ore (50% purity), project rewards, and recursively costed production. Market prices are user-entered; ore market quotes are per refined yield. Fabricated outputs accept project rewards, not market prices. Sales use both 1% fees reduced by Market Negotiator. Project rewards are not charged market fees.
- Cash-cost route selection is sequential, not globally optimal with limited owned stock; missing prices are flagged. Opportunity cost uses net Best Bid for owned stock when known.
- Grouped the sidebar into seven collapsible sections, added a profitability link to Calculators, labeled Talent Optimizers (experimental), and retained the original FAQ unchanged.
- No game-data changes beyond the version label. Existing settings storage retained.

## Previous release

# Orefarer Tools 2.11 - Game 0.10.3

December 30, 2026. Built from the FAQ-corrected 2.10 website, not from the superseded FAQ rewrite.

## Changed

- Applied the supplied 0.10.3 patch notes as an explicit overlay on the unchanged 0.10.2 client catalog. The raw extraction, source hash, and source version retain their original provenance.
- Updated all material-specialization blueprint recipes: 7 matching crystals per tier for shuttles; 12 per tier for Atlas/mining ships; 25 crystals total for deployables. Mining specializations use 10 laser heads per constituent material at every tier.
- Added 17 crystal supply items to the adapted database. The cart lists these separately, supports owned/completed crystal amounts, and does not invent a deterministic printing recipe, ore requirement or market price for them.
- Halved Fuelless Porter blueprint Liquid Hydrogen Cartridges to 25 per tier. Boomerang's existing 50 Nuclear Fuel Cartridges per tier is unchanged.
- Added current-specialization selections to the upgrade and scrapping planners. Retaining the same material specialization charges only the next-tier difference in crystals; retaining Fuelless charges only the difference in cartridges. The resulting craft and standard next-tier blueprint for Fuelless upgrades are shown explicitly. For material-only carryover, the notes do not identify the exact blueprint variant; the planner flags this instead of assuming it.
- Added Scrap Handler cartridge returns when scrapping Fuelless shuttles or dropping Fuelless in an upgrade. The proportional return is labeled an estimate because the notes do not specify whole-item rounding.
- Allowed partly used tuning rerolls. Matching or higher rarity restores full charge; a lower roll does not. The planner supports same-rarity recharge, including Epic, and cannot satisfy a recharge goal with a lower-rarity roll.
- Updated base deployable blueprint source guidance to allow completed specialized deployables in the same family.
- Added the release notes and relevant inventory/logistics guidance: volume-weighted ore stacking, partial Move to transfers, container-to-Equipment transfers, market-order matching display, refinery-delivery fix, and Pro analytics.
- Updated website release labeling and standalone build to 2.11 / game 0.10.3. Existing storage schema and saved settings are unchanged.

## Preserved

- `advice.js` and `pages.js` are byte-for-byte identical to the FAQ-corrected 2.10 release. No FAQ topics, questions, answers, order or wording were changed.
- Artwork, branding, unrelated recipes, engine and mining rates, copy/build fees and times, and previous calculation features are unchanged.
- The original `catalog-0.10.2.json` is retained unchanged. `tools/apply_patch_0103.py` applies only the supplied patch changes during a database rebuild.

## Verification

76 math/catalog test groups passed: 53 regression groups and 23 new patch groups. The regression suite includes 120 deterministic randomized hauling cases. 53 browser checks passed: 30 regression checks and 23 patch-specific checks. All 27 navigation sections render; the full regression suite checks 390px overflow. See `tests/TEST_REPORT.md` for exact coverage and limits.

---

# 2.10 - Orefarer 0.10.2 update

## Completed implementation

| Area | Changes |
| --- | --- |
| Shared catalog | Rebuilt names, ingredients, base fees, durations, stats and blueprint variants from the supplied client extraction. Active recipes are separated from retired recovery conversions. |
| Engines | Four current engine recipes. T1 27.5, T2 22.5, T3/T4 17.5 s/distance on a 1x hull. Each missing engine tier multiplies speed by 0.8. Engine fuel removed, without removing fuel mechanics from drones, Bees, shuttles and station systems. |
| Travel | Replaced broken initialization and removed the dependency on the printing panel. Full-precision coordinate distances, manual distances, hull/fitting effects, tuning depletion, tier gates and separate Slingshot validation. |
| Mining and hauling | Removed laser tier mismatch penalties. Added purity, T3/T4 purification, shared tool power, mixed hauling fleets, tank-limited range, full-load launch events, cargo pauses and tuning exhaustion. |
| Crystals and tuning | Exact probability calculation in hundredth-m3 rolls; expected count distinguished from at-least-one probability. All five tuned rarities and target-or-better attempt planning. |
| Ships | Buscador I-IV, faction restrictions, current base models, specializations, integrated drives and Swarmkeeper's 40% non-ore depth note. |
| Equipment | Current Dust Collectors, Wayfarer Bays, Ore Purifiers, Cargo Expansions and drone bays, including seven-drone T4 Drone Bay 1. |
| Containers | Separate catalog page with four tiers, fixed capacities, packaged volumes, construction recipes and blueprint links. |
| Shipyard | Revised blueprint times, three concurrent work categories, zero hull construction fee, material upgrade/recovery planner and scrapping estimator. |
| Printing and market | Individual material prices, batch validation, separate listing/sale fees with Market Negotiator, and specialized printing/local-ore inputs. |
| Cart | New recipes available to the recursive planner. Optional blueprint production, separate supplied-blueprint requirements, preserved owned/completed inputs, and quality settings that work outside the cart page. |
| Skills and talents | All 11 skills initialized. Current 32 talents and category ordering. Export import tolerates new talent fields and preserves unrecognized retired talents. |
| Reference pages | Six supplied releases, current FAQ, commissions, maintenance/urgent repair caveats, storage, player refining fuel and radar stacking, tutorial/milestones and offline summary documentation. |
| Persistence | One-time pre-update backup, retained legacy cart entries, renamed engine migration, owned-item migration and export/import controls. |
| Packaging | Same overall site layout and Llamanati branding. Split source files plus a fully embedded standalone HTML build. |

## Corrections discovered during the update

- A Station Design Package has a **15-credit** base printing fee because its base print time is 15 minutes. The earlier 50-credit estimate is not retained.
- Mined Titanium Steel uses a primary Iron share of **10/13**, not the old 95% value.
- 1,000 m3 of 10%-quality ore has **10 expected crystals**. The probability of at least one drop in a single m3 is not the expected number of drops per m3.
- Market Negotiator affects both the 1% listing fee and the 1% sale fee.
- Higher-tier blueprint research, copying an owned craft, specializing a blueprint, and constructing the ship are separate operations and costs.
- Bee flight uses a percentage of a Nuclear Fuel Cartridge, not a liquid-fuel tank. Recipe details distinguish it from hauling drones.

## Intentionally not presented as verified live data

The source does not provide current server-controlled maintenance/urgent-repair amounts, a live station-service directory, real queue delays, market prices, or the Slingshot server base field for each live fitted ship. Those remain labeled manual inputs, estimates, or in-game checks. Event recipes are excluded from the permanent catalog. The historical station list is retained with its date rather than relabeled current.

The standalone build has no access to the user's game account. It has not been deployed to GitHub Pages by this update package.
