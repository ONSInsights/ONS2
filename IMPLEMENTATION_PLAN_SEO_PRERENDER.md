# SEO Prerender Implementation Plan — onsinsights.com

> **STATUS: AWAITING OWNER APPROVAL — no work started.** This is a decision document. Approve, edit, or decline. No code changes ship until approved.

## 1. Summary

Google is indexing and showing the old version of the site because every live URL currently serves an identical empty JavaScript shell with no crawlable content, no sitemap, no robots.txt, and soft-404s on every path. The recommended fix is **build-time prerendering**: keep the existing Vite + React SPA exactly as-is for users, but at build time render all 19 real routes to static HTML (story-lens content per URL, with per-route title/meta/canonical/OG stamped in) so crawlers and raw-HTML fetches see full content. This document specifies the full task breakdown with multi-agent swarm ownership, acceptance tests, deployment sequence, and risks.

---

## 2. Problem Statement — Why Google Shows the Old Site

Live audit evidence (18 Dec 2026):

| Check | Result |
|---|---|
| Every URL incl. fake routes (`/`, `/my-story`, `/journal/x`, `/this-does-not-exist-xyz`) | Identical **1,693-byte SPA shell**: 0 headings, generic `<title>`, generic meta, no canonical, no `og:image` |
| Canonical host | `www` is canonical — apex + `http://` redirect to `https://www.onsinsights.com` (301s observed) |
| `/robots.txt` | Serves HTML shell (not a real file, wrong content-type) |
| `/sitemap.xml` | Serves HTML shell (not a real file) |
| `vercel.json` | Catch-all rewrite `/(.*) → /index.html` → **soft-404s**: fake routes return 200 with shell instead of 404 |
| Real live files | `/icons.svg` (orphan legacy sprite) and `/work/meshtab-demo.png` return real content — rewrite is filesystem-aware for files, but route paths all fall through |
| Newer local assets (`/brand/favicon.png`, `/story/*`) | Shell-fallback in prod (exist locally, **not deployed** — prod is behind local) |
| Hashed build assets (`/assets/*`) | Lack `immutable` cache headers |
| GitHub Pages | 404 (nothing there). Only Vercel serves. No workflows, no CNAME, no other hosts |
| Repo visibility | Private — remote branches unenumerable unauthenticated (credentialed `git ls-remote --heads origin` is a verification task) |
| Production commit | `130e47e`; `onsinsights.vercel.app` is an identical deployment |

Repo findings:

- No `sitemap*` / `robots*` anywhere in the repo.
- Orphan `public/icons.svg` + duplicate `public/projects/weave-clock.jpg` (unreferenced — all refs use `screens/weave-clock.jpg`).
- Untracked `logo-samples/` (4 files) + `product-mode-sample/` (23 files) **NOT** in `.gitignore` — accidental-commit risk (they don't affect the Vercel build).
- `README.md` still describes old consulting positioning (docs-only remnant).
- Old `#241A2E` palette fully purged. `dist/` ignored (correct).

**Net effect:** Googlebot fetches any URL, gets an empty shell with no content and no signals pointing to real pages, so it falls back to whatever it knew before (the old site) and cannot discover or rank current content.

---

## 3. Goals / Non-Goals

**Goals:**

- Every real route serves complete, crawlable raw HTML (title, H1, body copy) with zero JavaScript required.
- Per-route unique `<title>`, meta description, canonical, `og:url`, `og:image`.
- Real `/robots.txt` (text/plain, with `Sitemap:` line) and `/sitemap.xml` (all 19 URLs).
- Real 404 status for unknown paths (no more soft-404s).
- Correct cache headers (immutable hashed assets; sensible image caching).
- Canonical host standardised on `https://www.onsinsights.com`.
- Zero change to what human visitors see or how the site behaves.

**Non-goals (explicitly out of scope):**

- ❌ No Next.js / framework migration.
- ❌ No visual or design changes.
- ❌ No content / copy changes.
- ❌ No new routes, no route renames, no lens-behaviour changes for users.

---

## 4. Recommended Approach

**Build-time prerendering via `renderToString` + hydration** (headless-snapshot/chromium alternative explicitly rejected: heavier infra, runtime artefacts, ongoing cost).

How it works:

1. At build time, a Node script (`scripts/prerender.mjs`) renders each of the 19 routes with React's `renderToString` and injects the HTML into the built `index.html` `#root`, stamping per-route head tags from shared constants.
2. Output is `dist/<route>/index.html` (+ `dist/404.html`) — real static files Vercel serves directly, filesystem-first ahead of any rewrite.
3. Client JS hydrates on top (`hydrateRoot` when `#root` already has children, else `createRoot`) — users get the identical SPA experience, including the pictures-lens toggle.
4. **Story-lens HTML per URL** (pictures lens hydrates client-side). Rationale: story lens is the text-rich, SEO-valuable variant; pictures-lens flip on load is an accepted, invisible-to-crawlers hydration detail.
5. Canonical host: **`https://www.onsinsights.com`** (confirmed by live redirect evidence — apex + http → www).

**Feasibility basis (verified in-repo):**

- Entry chain: `index.html → src/main.jsx` (`createRoot`) `→ src/App.jsx`. Initial route is read from `window` at `src/App.jsx:65-73` guarded for server — **blocker #1**: server always renders `/` unless an `initialRoute` prop is added.
- Title/meta/OG are set in a client effect (`src/App.jsx:85-125`) from constants `TITLES` / `DESCRIPTIONS` / `CASE_OG_IMAGES` (`src/App.jsx:26-63`) — **reused server-side** (export/share them; optionally new `src/seo.js`).
- All browser APIs in hooks are effect-only (SSR-safe). Only runtime `fetch` is the contact form (client-only, unaffected).
- All content data is fully static (`cases.js`, `essays.js`) — no CMS/API needed at build.
- 19 concrete routes: 6 chapters (`/`, `/my-story`, `/how-i-think`, `/selected-work`, `/journal`, `/connect`) + 4 cases (`/selected-work/{weave,deepclear,meshtab,museware}`) + 9 essays (`/journal/{prd-is-dead,last-mile,no-such-thing-as-a-mistake,the-trust-i-never-had-to-earn-twice,stable-not-solved,a-page-before-the-writing,honest-and-unfinished,somewhere-along-the-way,the-quiet-workaround}`).
- `react-dom/server` already available — **no new dependencies**.

---

## 5. Task Breakdown — 3 Waves with Swarm Ownership

### Swarm ownership table

| Agent | Scope | Files owned (exclusive — no other agent touches these) |
|---|---|---|
| **Agent A** — Core SSR refactor | Make the app renderable on the server | `src/App.jsx`, `src/entry-server.jsx` (new), `src/main.jsx`, optionally `src/seo.js` (new) |
| **Agent B** — Static SEO + hosting | robots, sitemap approach, Vercel routing/headers, template canonical/OG defaults | `public/robots.txt` (new), `vercel.json`, `index.html` (template tags only) |
| **Agent C** — Cleanup (worker) | Delete orphans, gitignore, README | Deletes `public/icons.svg` + `public/projects/weave-clock.jpg` (after re-verifying zero refs), `.gitignore`, `README.md` |
| **Wave 2 Lead** — Integration | Prerender script, build wiring, no-JS + hydration fixes | `scripts/prerender.mjs` (new), `package.json`, `index.html` (`<noscript>` block), `src/*` hydration fixes only |
| **Wave 3 Reviewer** — Verification | Read-only checks + report (no code changes) | No files — verification report only |

> Collision rule: each file has exactly one writer per wave. Shared-constant changes in Wave 1 (`TITLES`/`DESCRIPTIONS`/`CASE_OG_IMAGES` location) are announced by Agent A before Wave 2 consumes them.

### WAVE 1 — Parallel (A + B + C, no dependencies between them)

**Agent A — Core SSR refactor**

- [ ] `src/App.jsx`: accept `initialRoute` prop; when provided, use it instead of reading `window` (keep `App.jsx:65-73` window logic as the client fallback). Server renders the requested route; client behaviour unchanged.
- [ ] Export/share head-data constants (`TITLES`, `DESCRIPTIONS`, `CASE_OG_IMAGES`, currently `App.jsx:26-63`) for server use — either exported from `App.jsx` or moved to new `src/seo.js` imported by both.
- [ ] New `src/entry-server.jsx`: export `render(route)` → `{ html, head }` using `renderToString`, story lens forced, per-route head computed from shared constants.
- [ ] `src/main.jsx`: if `#root` has children → `hydrateRoot`, else `createRoot` (fresh client nav / dev). No behaviour change for users.
- [ ] Exclude `<Analytics/>` from the server render (client-only component; must not run in Node).
- [ ] Done when: `node -e "import('./src/entry-server.jsx').then(m => console.log(m.render('/my-story')))"` (or equivalent harness) returns HTML containing the route's H1 without touching `window`/`document`.

**Agent B — Static SEO + hosting**

- [ ] `public/robots.txt` (new, real file): allow-all + `Sitemap: https://www.onsinsights.com/sitemap.xml`.
- [ ] Sitemap generation approach: **generated by the prerender script in Wave 2, NOT hand-maintained** — Wave 1 defines the contract only (19 canonical `https://www.` URLs, `<lastmod>` = build date, `dist/sitemap.xml` output path).
- [ ] `vercel.json` rework: filesystem-first so prerendered route files win; SPA/404 fallback returns **real 404 status** for unknown paths (remove/replace the `/(.*) → /index.html` catch-all that causes soft-404s); cache headers — `/assets/*` immutable long-cache, images sensible caching.
- [ ] `index.html` template: canonical + `og:url` / `og:image` defaults (per-route values stamped by Wave 2 script; template holds the fallback for `/`).
- [ ] Done when: config review shows no route that can soft-404, and `robots.txt` content is final.

**Agent C — Cleanup (worker)**

- [ ] Re-verify zero refs (`grep` for `icons.svg`, `projects/weave-clock`) then delete `public/icons.svg` + `public/projects/weave-clock.jpg`.
- [ ] Add `logo-samples/` + `product-mode-sample/` to `.gitignore` (accidental-commit risk; no build impact).
- [ ] Update `README.md` positioning: current editorial/personal site (chapters, cases, essays) — replace old consulting copy. Docs-only.
- [ ] Done when: `git status` clean of orphans, `grep -r "icons.svg" src public index.html` empty, README reviewed.

### WAVE 2 — Integration (lead agent, after Wave 1)

- [ ] `scripts/prerender.mjs` (new): `vite build` + `vite build --ssr`, loop **19 routes + 404**, inject rendered HTML into `#root`, stamp per-route `<title>` / meta description / canonical / OG from shared constants, write `dist/<route>/index.html` + `dist/404.html`, generate `dist/sitemap.xml` (19 `https://www.` URLs).
- [ ] `package.json` build wiring: `build` runs Vite client build → SSR build → prerender script (single command Vercel runs).
- [ ] `<noscript>` reveal-visibility override in `index.html`: fix `.reveal { opacity: 0 }` blanking content for no-JS/crawlers (CSS override inside `<noscript>`).
- [ ] Resolve hydration mismatches: pictures-lens flip on load is acceptable; fix real mismatches (e.g. footer year — use deterministic value or suppress).
- [ ] Done when: local `npm run build && npx serve dist` shows raw HTML per route with unique titles and `dist/sitemap.xml` lists 19 URLs.

### WAVE 3 — Verification (reviewer agent, read-only)

- [ ] Raw-HTML checks per route via `curl` (no JS): unique `<title>`, H1 text present, paragraphs present — all 19 routes.
- [ ] `/robots.txt` returns `text/plain` with `Sitemap:` line; `/sitemap.xml` returns XML with 19 URLs.
- [ ] 404 status test: fake route returns real 404 (not 200-shell).
- [ ] Hydration browser sweep: both lenses, no console errors, lens toggle works, contact form still submits.
- [ ] Credentialed `git ls-remote --heads origin` branch check (repo is private; unauthenticated enumeration fails — needs owner credentials).
- [ ] Vercel dashboard checks as **owner checklist**: domains, 301 redirect confirmation (apex + http → `https://www.`), preview deployments.
- [ ] Done when: verification report with pass/fail per check is delivered; any failure goes back to the owning agent, not fixed by the reviewer.

---

## 6. Deployment Sequence

1. **Commit scoping:** Wave 1–2 changes ship as scoped commit(s) — **exclude pre-existing unrelated working-tree changes**. Verify with `git status` / `git diff --stat` before committing.
2. **Push `main`.** (Vercel production deploys from `main`; confirm in dashboard.)
3. **Vercel build:** confirm the build log runs client build → SSR build → prerender script with no errors; confirm 19 route outputs + `404.html` + `sitemap.xml` in build output.
4. **Production raw-HTML verification** (before touching Google): `curl` spot-checks on `https://www.onsinsights.com/` + 2–3 deep routes (title/H1/paragraphs), `/robots.txt`, `/sitemap.xml`, fake-route 404. All must pass §7 criteria.
5. **THEN owner actions in Google Search Console:**
   - Verify property if needed (`https://www.onsinsights.com`).
   - Submit sitemap: `https://www.onsinsights.com/sitemap.xml`.
   - **Request Indexing** for `/`, `/my-story`, `/selected-work`, `/journal` + 2–3 key essays.
6. **Expectations:** re-crawl and index refresh take **days–weeks**, not minutes. Do not re-request repeatedly; monitor Coverage/Pages report.

---

## 7. Acceptance Criteria

- [ ] `curl -s https://www.onsinsights.com/my-story | grep -c "<h1"` ≥ 1 **and** response contains `Every version of me`.
- [ ] Each of the 19 routes returns raw HTML (JS disabled) with its **unique `<title>`** — no two routes share a title.
- [ ] Each route's raw HTML contains its H1 and at least one body paragraph.
- [ ] `curl -sI https://www.onsinsights.com/robots.txt` → `content-type: text/plain`; body contains `Sitemap: https://www.onsinsights.com/sitemap.xml`.
- [ ] `curl -s https://www.onsinsights.com/sitemap.xml` lists **19 URLs**, all on `https://www.onsinsights.com`.
- [ ] Fake route (e.g. `/this-does-not-exist-xyz`) returns **HTTP 404** (not 200) — verified with `curl -so /dev/null -w "%{http_code}"`.
- [ ] No-JS check: with JavaScript disabled (or raw `curl` HTML), page content is visible (no `.reveal opacity:0` blank page).
- [ ] Hydration sweep: both lenses render, lens toggle works, zero console errors, contact form still submits.
- [ ] Lighthouse (production deep route): no SEO-category failures attributable to empty HTML/meta.
- [ ] Apex + http → `https://www.` 301s still intact after `vercel.json` rework.

---

## 8. Risks & Mitigations

| Risk | Likelihood / Impact | Mitigation |
|---|---|---|
| Hydration mismatch (server HTML ≠ first client render) → console errors / re-render flash | Medium / Medium | Deterministic server render (story lens forced, fixed footer year or suppression); Wave 3 browser sweep gates release; pictures-lens flip explicitly accepted |
| `vercel.json` rewrite precedence re-breaks routing (prerendered files bypassed, soft-404s return) | Medium / High | Filesystem-first ordering; explicit 404 route with real 404 status; Wave 3 `curl` status-code tests on real + fake routes before GSC submission |
| Reveal-blank with no-JS (`.reveal { opacity: 0 }` hides all content from crawlers) | High / High | `<noscript>` CSS override forces visible; verified by raw-HTML/`curl` checks, not just browser tests |
| Pictures-lens flash on load (prerender is story-lens only) | High / Low | Accepted by design — content identical for crawlers; client hydrates to stored lens; no layout-shift fix required unless Wave 3 flags it |
| Build time / memory on Vercel (SSR build + 19 renders) | Low / Medium | No new deps (`react-dom/server` already present); static data only, no network at build; if slow, reduce to single-pass render or raise build resources |
| Stale local assets (prod behind local: `/brand/*`, `/story/*` shell-fallback today) | Medium / Low | Prerender deploy ships current tree — verify missing assets resolve post-deploy; add to Wave 3 checklist |
| Accidental commit of `logo-samples/` / `product-mode-sample/` bloats repo | Low / Low | `.gitignore` in Wave 1 (Agent C) before any other commits land |
| Rollback complexity if prerender breaks prod | Low / Medium | **Rollback = revert single commit** (scoped commits per §6); Vercel instant-rollback to previous deployment as backup |

---

## 9. What Is NOT Changed

- Design, layout, styling, fonts, imagery — pixel-identical for users.
- All copy (chapters, cases, essays) — byte-identical unless the owner separately requests edits.
- All 19 routes and URL shapes — no renames, no redirects added (canonical `www` already enforced by existing redirects).
- Lens behaviour for users — story/pictures toggle works exactly as today; prerender only changes the first-paint HTML crawlers see.
- Contact form — still client-side `fetch`, still works post-hydration.
- Hosting — still Vercel from `main`; no GitHub Pages, no new hosts.

---

## 10. Decisions Needed from Owner

1. **Approve / edit / decline** this plan — no implementation work starts until you approve (status line at top).
2. **Canonical host `www`**: evidence (apex + http → `https://www.`) confirms `https://www.onsinsights.com` as canonical — reply only if you want apex instead (not recommended; requires redirect + canonical flip).
3. **Story-lens-only prerender**: recommended (§4) — pictures lens still fully works client-side, crawlers get the text-rich story HTML. Reply only if you want both lenses prerendered (doubles output, no SEO benefit).
4. Provide (or confirm who runs) the credentialed `git ls-remote --heads origin` branch check and the Vercel dashboard confirmations in Wave 3, plus the Search Console steps in §6.

---

## 11. Effort Estimate per Wave

| Wave | Scope | Estimate |
|---|---|---|
| Wave 1 — Agent A (SSR refactor) | `App.jsx` prop, `entry-server.jsx`, `main.jsx` hydration, Analytics exclusion | ~0.5 day |
| Wave 1 — Agent B (SEO + hosting) | `robots.txt`, sitemap contract, `vercel.json`, template tags | ~0.25 day |
| Wave 1 — Agent C (cleanup) | 2 deletions, `.gitignore`, README | ~0.25 day |
| Wave 2 — Integration (lead) | `prerender.mjs`, build wiring, `<noscript>`, hydration fixes | ~0.5–1 day |
| Wave 3 — Verification (reviewer) | curl matrix, headers, 404, browser sweep, report | ~0.25–0.5 day |
| **Total** | | **~2–2.5 days elapsed** (Wave 1 agents run in parallel; Waves 2→3 sequential) |

*Estimates assume the feasibility findings hold (effect-only browser APIs, static data, `react-dom/server` present, no new deps). Unknown-unknowns buffer is in the Wave 2 range.*
