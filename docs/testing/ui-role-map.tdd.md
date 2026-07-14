# UI Role, CRUD, and Map Smoke Evidence

## Source
User request in this Codex task: improve UI/styling, make buttons/actions work, support admin and regular user roles, and add OpenStreetMap locations for Cirebon culinary spots.

## User Journeys
- As an admin, I can log in and add, edit, or delete culinary data from Data Master.
- As a regular user, I can log in, browse data, open detail pages, and view routes without destructive controls.
- As any logged-in user, I can view Cirebon culinary locations on an OpenStreetMap-powered dashboard section.

## RED Evidence
Command: `node scripts/smoke-test.js`

Initial result: failed because `index.html` did not include login role hooks, `dashboard.html` did not include map/recommendation/about hooks, `data-master.html` did not include modal/form hooks, and `app.js` did not exist.

## GREEN Evidence
Command: `node scripts/smoke-test.js`

Result: `Static UI smoke checks passed`

Command: `node --check app.js`

Result: JavaScript syntax check passed.

## Guarantees
| # | What is guaranteed | Test file or command | Type | Result |
|---|--------------------|----------------------|------|--------|
| 1 | Login page exposes role-based login hooks and loads shared JS | `scripts/smoke-test.js` | Static smoke | PASS |
| 2 | Dashboard exposes OpenStreetMap container and content anchors | `scripts/smoke-test.js` | Static smoke | PASS |
| 3 | Data Master exposes create button, modal, form, and shared JS | `scripts/smoke-test.js` | Static smoke | PASS |
| 4 | Shared JS includes login, map, and Data Master render functions | `scripts/smoke-test.js` | Static smoke | PASS |
| 5 | `app.js` parses as valid JavaScript | `node --check app.js` | Syntax | PASS |

## Known Gaps
No browser automation was run in this environment, so map tile rendering depends on the browser having network access to Leaflet/OpenStreetMap CDN URLs.
