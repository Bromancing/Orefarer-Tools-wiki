# v2.13 verification

- 76 math/catalog test groups passed, including 120 randomized hauling cases.
- 63 existing browser regression checks passed.
- 27 new anchor browser checks passed, including direct startup, nested routes, filter adjustment, specialization, all recipe layouts, copy action, back/forward, mobile and invalid links.
- FAQ source and all game data except release label compared unchanged against v2.12.
- Tests use Chromium with inlined standalone HTML, simulated Web Storage and a clipboard fallback fixture. Local HTTP/file navigation was blocked by the environment; no live GitHub Pages or real clipboard permission test was performed.

## Previous release

# v2.12 verification

- 53 baseline math/catalog groups passed (including 120 deterministic randomized hauling simulations).
- 23 patch 0.10.3 math/catalog groups passed.
- 30 existing browser regression groups passed (all 28 navigation pages and mobile overflow).
- 23 patch browser groups passed.
- 10 new profitability/navigation browser groups passed, including fee arithmetic, ore sourcing, NPC ore at 50%, shared stock, recipe dependencies, persistence, sidebar and responsive layout.
- FAQ source compared byte-for-byte with v2.11; unchanged.
- Browser tests used the standalone build and a local-storage fixture, not a live deployment.

Limits: The earlier actual Preview 7 HTML was unavailable; the calculator was recreated from recovered requirements. Route selection uses sequential estimated cash costs and is not a globally optimal allocation of scarce owned stock. Owned-stock opportunity values are incomplete without Best Bid prices. No live market, order volume, logistics, crystal revenue, specialized printing or queue time is modeled. Existing game-data boundaries still apply.

## Previous release report

# Orefarer Tools 2.11 - Verification report

Effective game version: 0.10.3. Base client: supplied 0.10.2 JavaScript extraction.
Patch basis: supplied developer release notes dated December 30, 2026, 08:07:53.

## Results

| Check | Result |
| --- | --- |
| Math/catalog regression | 53 test groups passed |
| New 0.10.3 math/catalog tests | 23 test groups passed |
| Randomized hauling cases | 120 deterministic cases within regression suite passed |
| Browser regression | 30 checks passed |
| Patch-specific browser tests | 23 checks passed |
| Navigation | All 27 sections rendered without JavaScript errors |
| Mobile overflow | None at document level across all 27 sections at 390px; affected pages also retested |
| FAQ preservation | advice.js and pages.js byte-for-byte identical to FAQ-corrected 2.10 |
| Original extraction preservation | catalog-0.10.2.json byte-for-byte identical |
| Visual review | Desktop shipyard and mobile tuning/FAQ inspected |

## Patch coverage

Every specialization recipe is checked against family/tier crystal rules; mining laser-head quantities are checked for all matching variants. Tests distinguish flat deployable costs from per-tier costs, Ice/Engine Crystal mapping, alloy crystal types and constituent heads, Fuelless-only versus combined variants, unchanged Boomerang cartridge inputs, and specialized deployable eligibility for base-blueprint copying.

The tuning tests cover used Rare and Epic recharge, unchanged-rarity and higher-rarity refreshes, lower-rarity non-refreshes, lower requested targets, zero attempts, already-met unused targets, and expected attempts/probabilities. Browser tests exercise the actual input controls and displayed probabilities.

Upgrade tests cover mining, standard, material-specialized and Fuelless shuttles, combined carryover, dropping Fuelless, keeping material only, T4 without a next tier, and containers with irrelevant controls hidden. Cartridge-refund percentages and caps are verified. Whole-item refund rounding is deliberately NOT asserted.

The cart resolves crystals as externally supplied items rather than missing fabrication recipes. It displays owned crystal deductions correctly and uses 50 Liquid Hydrogen Cartridges for a T2 Fuelless Porter blueprint.

## Source and interpretation boundaries

No 0.10.3 executable client was provided or fetched. Changed quantities and mechanics are based on the supplied patch notes; all unchanged copy fees, construction recipes, durations, rarity probabilities and material/crystal identities retain the previous client values.

Material-only carryover charges the stated difference in crystals without adding new laser heads. The notes do not specify the exact blueprint variant for this case, so the UI asks the player to confirm it on the upgrade screen instead of assuming one. Standard-blueprint use for Fuelless upgrades is explicit in the notes. The planner does not model adding a different specialization during an upgrade.

The notes specify 30-75% cartridge recovery but not integer/partial-cartridge rounding. Both UI and calculations identify the displayed proportional return as an estimate.

Market UI, Pro analytics, stack transfers and refinery-delivery fixes are reference documentation, not a replica of live game functionality. No game credentials, server calls, account actions or deployment were used.

## Browser environment

Headless Chromium with Python Playwright. The standalone HTML was loaded inline and used a Web Storage fixture. These are not tests of a live GitHub Pages deployment, cross-origin settings sharing, server results, or every browser's file-URL storage policy. Existing 2.10 save schema is retained so current users are not migrated again solely for this data/rules patch.

## Reproduce

```sh
python tools/import_catalog.py
node build.mjs
node tests/math.test.cjs
node tests/patch-0103.test.cjs
python tests/browser.test.py
python tests/patch-0103-browser.test.py
```

Machine-readable results: math-results.json, patch-0103-results.json, browser-results.json, patch-0103-browser-results.json. The browser scripts require Python Playwright and Chromium.
