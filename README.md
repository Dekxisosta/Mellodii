# mellodii

Habit tracker PWA. Vite + vite-plugin-pwa; works offline.

```
npm install
npm run dev       # local dev server
npm run build     # outputs dist/
npm run preview   # serve dist/ to test the installed/offline behaviour
```

## Where things are

- `index.html`: the app markup and scripts (not split yet).
- `src/main.js`: module bridge. Bundles the npm libraries and exposes them on `window.MD` for the classic inline scripts.
- `src/search.js`: lunr wrapper behind `MD.search`. `index.html` (`SX`) indexes journal, notes, docs, habits and habit notes, and ORs lunr hits with the old substring test, so search never finds less than before.
- `src/app/main/*.js`: the app itself, split by feature (core, timers, themes-tasks, planner, sheets-sync, notes, notebook...). `npm run app` joins them in name order into one classic script, `public/app/main.js`. They must stay one script: function declarations hoist across it and start-up code in `02-core.js` calls functions from later files. Add new code to the file for its feature; keep the number prefix order.
- `src/app/inline/*.js`: the small scripts that sit at their own spots in `index.html` (strip presets data, mobile nav, service worker registration, ...). Copied one-to-one to `public/app/`.
- `public/app/` is generated and git-ignored. `predev` and `prebuild` run `npm run app`; while developing, run `npm run app -- --watch` in a second terminal so edits to `src/app` rebuild. Everything is precached by the service worker, so the app still works offline.
  `MD.ready` is false until it runs (after parsing, before DOMContentLoaded); parse-time code must not rely on it.
  Use `MD.whenReady(fn)` or the `md-ready` event on `document`.
- `src/dates.js`: date helper `D` (`D.days`, `D.weekStart`, `D.dim`) built on `date-fns`. `npm run dates` bundles it into `public/dates.js`
  (a classic script loaded before the app, git-ignored). It runs automatically before `dev` and `build`; if you run `vite` directly,
  run `npm run dates` first.
- `src/styles/`: all CSS, split by feature.
  - `head.css` and `late.css` only `@import` the files in `head/` and `late/`.
  - **Order is the cascade.** Later files win ties, so new rules usually go at the end of the matching file,
    and a new file goes at the end of the right list.
  - `head/` loads in `<head>`. `late/` loads in `<body>`, after the `<style>` tags the app injects at
    startup (themes, skins), which is where those blocks always were. Don't merge the two folders.
  - `head/04-fonts.css` is ~400 KB of base64 fonts. It never needs editing.
- `public/`: copied as-is (icons, `cleanup-legacy.js`; `dates.js` is generated).
- `vite.config.js`: build + PWA/manifest/offline setup. The service worker (`sw.js`) is **generated**;
  there is no version number to bump.

## Offline / updates

Every build precaches all files by content hash. A new version downloads in the background and is applied the next
time the app is opened or sent to the background.

## Deploying (Cloudflare Pages)

In the Cloudflare dashboard, Workers & Pages > the Pages project > Settings > Builds & deployments:

- Framework preset: None (or Vite)
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: empty (repo root)

Pushing to `main` then builds and deploys. Never leave the output directory empty or `/`: the browser cannot run the
raw `src/` files. `.node-version` pins Node 22 for the build; `wrangler.jsonc` must name the Pages project.

From your machine: `npm run deploy` (runs `wrangler login` the first time), or `npm run cf:preview` to run it locally
on Cloudflare's runtime. Cache headers live in `public/_headers`. `public/404.html` makes missing files real 404s
(without it, Pages answers every missing script with `index.html`).


## Tests

`npm run build`, then `npm run test:e2e` (`tests/e2e.mjs`, Playwright; run `npx playwright install chromium` once). It starts `vite preview` and checks: zero console errors on load, saved state and IDs survive a reload, notes/journal/docs/habit-note search, a GIF written by the old raw-IndexedDB code still loads, and a reload while offline.
