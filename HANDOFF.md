# olivernguyen.com handoff

## Workshop (set up 2026-11-19)
- Link (Tailscale, phone OK): http://100.69.165.32:13300/
- Dev server: Herdr workspace `olivernguyen` (w179), tab `└ workshop-dev` (pane w179:p1K): `./node_modules/.bin/vite --host 127.0.0.1 --port 3300 --strictPort` (hot reload). Stop: Ctrl-C in that pane.
- Exposure: `tailnet-expose 3300 13300 --bg`; stop with `tailnet-expose --stop 13300`.
- Survives only while that pane and the tailnet-expose process run; not proven across reboots.

## Current work
- 2026-11-19: terminal portfolio home (D-40). Code `src/portfolio/`, images `public/portfolio/`, facts `docs/portfolio-facts.md`. On Workshop only, NOT live. Live needs Oliver's explicit yes and a deploy from `main` (current branch `feat/component-library`).
- Open: BRAND.md still describes sakura; rewrite if the pink-clarity direction sticks. Synkra shown as prototype (its Supabase host does not resolve per facts file).
- 2026-11-20: Oliver prefers the old Sakura colors ("I like the old colors better except for the bar at the bottom"). Home `/` now defaults to `data-palette="sakura"` (`.pf[data-palette="sakura"]` in `src/portfolio/portfolio.css`); bottom bar restyled to a quiet tinted strip for Sakura. Oliver then said "Switch everything": D-42 applies Sakura sitewide (`src/styles/sakura.css`), comparison toggle removed. Workshop only, not live.

- 2026-12-03: LIVE. Oliver asked for the clarity teacher sitemap on /me, always up to date. main df0eefa6: /me/teacher-sitemap (owner-only, iframe of /api/verifier/sitemap-teacher, which reuses the verifier [action] function; api/_lib/sitemaps.mjs reads private Supabase bucket `sitemaps`, signs 1-hour image URLs). Data comes from because/scripts/teacher-sitemap/build.mjs run by launchd com.clarity.teacher-sitemap on the Mac every 10 min (rebuilds only when teacher files change and have been quiet 3 min; needs the clarity Workshop :62547 up). Verified at https://www.olivernguyen.com/me (card) and /me/teacher-sitemap signed in as owner on prod Clerk: 33 screens, 47/48 images (48th is the logo slot); signed-out API 401. Review: no blockers (open tab >1 h needs reload). Rollback: `git revert df0eefa6 && git push origin main`. Worktree ../olivernguyen-sitemap can be removed.
