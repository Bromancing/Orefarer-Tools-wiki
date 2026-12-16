# Orefarer Tools v2.09
Game reference: 0.8.10. Deployment refresh of v2.08; no gameplay or calculator changes.

## GitHub Pages
Extract the ZIP. Open the existing repository and the branch/folder configured in Settings > Pages. Upload all extracted files directly into that folder, replacing matching files. Do not upload the ZIP or enclosing folder. Commit the changes, wait for the Pages deployment to succeed in Actions, then refresh the live site (Ctrl+F5).

Keep all JS, CSS and WebP assets together with index.html. No build step is required for GitHub Pages. For offline use, run `node build.mjs` or use the separately supplied standalone HTML.

Calculator estimates are not independently verified against the live game. Browser interaction testing has not been performed for this deployment refresh.
