# Structure, Role Access, and Map Smoke Evidence

## Source
User requests in this Codex task series: improve UI/styling, make buttons/actions work, support admin and regular user roles, add OpenStreetMap locations, then tidy project structure, enlarge login branding, auto-detect role on login, remove Data Master access for regular users, and improve the About footer.

Follow-up request: implement all suggested improvements except suggestion #4, so this pass adds JSON data source, dynamic detail rendering, search/filter catalog controls, richer map interactions, a short cultural story section, shared chrome rendering, and CRUD validation/confirmation behavior while leaving the "Jelajah Rasa" random suggestion idea paused.

## User Journeys
- As an admin, I can log in and add, edit, or delete culinary data from Data Master.
- As a regular user, I can log in, browse data, open detail pages, and view routes without Data Master navigation or access.
- As any logged-in user, I can view Cirebon culinary locations on an OpenStreetMap-powered dashboard section.
- As a maintainer, I can find CSS, JS, images, detail pages, and markdown docs in predictable folders.
- As any logged-in user, I can search/filter the catalog and open one reusable detail page powered by `data/culinary.json`.

## RED Evidence
Command: `node scripts/smoke-test.js`

Initial result for the latest refactor: failed because `index.html` still used the old role selector and quick role buttons, asset references still pointed to root files, `dashboard.html` had no `site-footer`, and `assets/js/app.js` did not exist yet.

## GREEN Evidence
Command: `node scripts/smoke-test.js`

Result: `Static UI smoke checks passed`

Command: `node --check assets/js/app.js`

Result: JavaScript syntax check passed.

Command: `node -e "const fs=require('fs'); const data=JSON.parse(fs.readFileSync('data/culinary.json','utf8')); console.log(data.length);"`

Result: `6`

## Guarantees
| # | What is guaranteed | Test file or command | Type | Result |
|---|--------------------|----------------------|------|--------|
| 1 | Login page auto-detects role without a role selector and loads shared JS from `assets/js` | `scripts/smoke-test.js` | Static smoke | PASS |
| 2 | Dashboard exposes OpenStreetMap container and content anchors | `scripts/smoke-test.js` | Static smoke | PASS |
| 3 | Data Master exposes create button, modal, form, and shared JS | `scripts/smoke-test.js` | Static smoke | PASS |
| 4 | Shared JS includes auto role detection, user navigation restriction, map, and Data Master render functions | `scripts/smoke-test.js` | Static smoke | PASS |
| 5 | Styles and scripts live under `assets/css` and `assets/js` | `scripts/smoke-test.js` | Static smoke | PASS |
| 6 | `assets/js/app.js` parses as valid JavaScript | `node --check assets/js/app.js` | Syntax | PASS |
| 7 | Catalog data exists in `data/culinary.json` and includes map/culture fields | `scripts/smoke-test.js` + JSON parse command | Static smoke | PASS |
| 8 | `detail.html` uses the shared dynamic detail renderer | `scripts/smoke-test.js` | Static smoke | PASS |
| 9 | Dashboard includes search, category filter, dynamic catalog target, map list, and culture section | `scripts/smoke-test.js` | Static smoke | PASS |

## Known Gaps
No browser automation was run in this environment, so map tile rendering depends on the browser having network access to Leaflet/OpenStreetMap CDN URLs.
