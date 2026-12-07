# Orefarer Wiki · Release 0.8

Open **Orefarer_Wiki_Standalone_v1.01.html** in your browser to use the wiki offline. You only need that one file. If you have the full folder, you can also open **index.html**.

## Find a recipe or plan a build

Choose a catalogue section and use its search box to find a material, component, fitting or hull. Under **Ships**, choose a variant to see the matching blueprint and its requirements. Add items to the **Shopping Cart** for a breakdown of materials and processing time.

## Use your own skills

In the game, open your profile’s **Information** tab and select **Copy skills export**. Paste it into the wiki’s **Skills & Talents** page and select **Import skills and talents**. You can also enter levels or XP by hand and plan talent ranks with **+**, **−** and **Apply**. These settings personalize the wiki’s calculators.

## Stations and projects

**Stations & Projects** includes historical station observations and an example contribution. Check the in-game map and project board for current locations, facilities and rewards.

## Tools v2.0 preview
The new recipe browser uses the supplied 0.8 database without changing it. Upload index.html, styles.css, data.js, data.json, core.js, pages.js, calculators.js, cart.js, recipes.js and bootstrap.js together. Run node build.mjs to regenerate the standalone. Recipe display preferences are saved locally. XP estimates are fabrication-only; fee efficiency excludes ingredient costs. Equipment Upgrades lists equipment-input recipes, not a verified upgrade-only classification.

### Theme assets
Keep `overview-art.webp` and `space-background.webp` beside the source files. `node build.mjs` embeds both in the standalone HTML.
