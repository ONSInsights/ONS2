# ONSInsights · Website Specification & Content Digest (`website.md`)

> **Note for AI Assistant:** This document is the complete "eyes" and ground truth for the **ONSInsights** web application — structure, design tokens, verbatim copy, verified CV facts, and links. It is kept in sync with the codebase on every change.

---

## 1. Executive Summary & Deployment Metadata

| Attribute | Details |
|---|---|
| **Site Name** | ONSInsights |
| **Canonical Host** | `https://www.onsinsights.com` |
| **Positioning** | A personal publication by Osasumwen Ngozi Scott (Product Management) |
| **Founder** | Osasumwen Ngozi Scott |
| **Framework & Build** | React 19 + Vite + static prerender (`scripts/prerender.mjs`) |
| **Routing** | Lightweight in-house router (History API `pushState`, no dependency) |
| **Primary Routes** | `/`, `/my-story`, `/how-i-think`, `/selected-work`, `/journal`, `/connect` |
| **Case Study Routes (5)** | `/selected-work/deepclear`, `/selected-work/meshtab`, `/selected-work/safesignal`, `/selected-work/museware`, `/selected-work/weave` |
| **Essay Routes (9)** | `/journal/{prd-is-dead|last-mile|no-such-thing-as-a-mistake|the-trust-i-never-had-to-earn-twice|stable-not-solved|a-page-before-the-writing|honest-and-unfinished|somewhere-along-the-way|the-quiet-workaround}` |
| **Analytics** | Vercel Web Analytics (`@vercel/analytics`) |
| **Direct Contact Email** | `hello@onsinsights.com` |
| **CV PDF** | `/Osasumwen-Ngozi-Scott-CV.pdf` |

Identity strip on the homepage cover (Story + Pictures) and the footer carry the LinkedIn link (`https://linkedin.com/in/osasumwen-scott`, external, new tab); all public mailto links use `mailto:hello@onsinsights.com`.

---

## 2. Visual Identity & Design System

### 2.1 Aesthetic Archetype: Dual-Mode Editorial Publication
- **In Pictures Mode (default landing mode):** Tactile visual edition — warm paper hero with a composed **2×2 equal-scale taped photo grid** (`4:3` uniform aspect ratio, single-line gallery captions, subtle organic tilt), Fraunces display type, Caveat handwritten annotations, immediate interactive 5-product showcase, horizontal "My Journey at a Glance" timeline, and live before/after & disguise/shield visual toggles. Uses tightly cropped full-color logo (`/brand/ons-logo-color.png`) in header and footer.
- **Story Mode (opt-in deep editorial reading):** Quiet print-editorial personal publication — fine 1px rules, editorial numbering, mono eyebrow labels, generous whitespace, Instrument Serif display type, and subtle CSS paper grain. Uses monochrome graphite logo (`/brand/ons-logo-graphite.png`) in header and footer.
- **Dark Graphite Bands (both modes):** Use white + teal/coral transparent wordmark (`/brand/ons-logo-dark.png`) on closing/finale bands where appropriate; duplicate logos stacked directly above the footer are removed.

### 2.2 Color Tokens (`src/index.css`)
- `--graphite: #191A19` — primary ink / dark section canvas
- `--paper: #F1EDE4` — primary light canvas
- `--paper-deep: #E8E2D4` — subtle tinted surfaces
- `--brass: #A58F70` — secondary editorial accents (hovers, arrows, dark-section numbers, timeline periods)
- `--stone: #77766F` — decorative/secondary only (eyebrows, index numbers, colophon meta)
- `--body-2: #4a4b47` — AA-compliant secondary body descriptions on paper
- `.section-dark .reading-col .sec-body` explicitly inherits `--paper-soft` so dark case studies (DeepClear Studios, SafeSignal) preserve full AA contrast.

### 2.3 Typography (Google Fonts, `index.html`)
- **Story Display:** `Instrument Serif` (400 normal + italic)
- **Pictures Display:** `Fraunces` (opsz + wght 400;600, italics)
- **Hand Accent:** `Caveat` (500;600) — Pictures Mode eyebrows and collage annotation (`Engineer. Maker. Explorer.`)
- **Round Accent:** `Patrick Hand` (400) — sparing utility
- **Body/UI:** `Manrope` (400, 500, 600, 700)
- **Labels/Metadata:** `IBM Plex Mono` (400, 500)

### 2.4 Brand & Product Assets
- `public/brand/ons-logo-graphite.png` — Story Mode header & footer
- `public/brand/ons-logo-color.png` — In Pictures Mode header & footer (tightly trimmed)
- `public/brand/ons-logo-dark.png` — Dark graphite closing bands (Connect, PicturesConnect)
- `public/brand/og-default.png` — Persistent 1200×630 Open Graph & Twitter share card
- `public/brand/favicon.png` — Slashed-O monochrome icon
- `public/projects/` — `deepclear-logo.png`, `meshtab-logo.svg`, `safesignal-logo.svg` (crisp square emerald shield mark), `museware-logo.svg`, `weave-logo.png`, `screens/safesignal-disguise.jpg` (cleanly cropped calculator disguise without Android status/URL bar)
- `public/work/` — OG share cards including `deepclear-studio.png`, `meshtab-landing.png`, `safesignal-og.png`, `museware-start.png`, `weave-og.png`
- Real photography & live product screenshots live in `public/assets/aistudio/` and `public/story/`. Multi-photo plates (`plate-2`, `plate-3`) enforce uniform `4:3` aspect ratio alignment.

---

## 3. Routing, Lens State, SEO & Prerender

- `src/router.js`: `CASE_SLUGS = ['deepclear', 'meshtab', 'safesignal', 'museware', 'weave']`; `ESSAY_SLUGS` (all 9 published essays); `normalizePath`, `navigate`, `isKnownRoute`, `parseCaseSlug`, `parseEssaySlug`.
- `src/lens.jsx`: Hydrates deterministically as `'pictures'` (`useState('pictures')` — visual-first default) and syncs persisted `localStorage` (`ons-lens`) inside `useEffect` (preventing React `#418` hydration mismatch) while setting `document.documentElement.dataset.lens`.
- `src/seo.js` & `scripts/prerender.mjs`: Unified `headForRoute(route)` setting `title`, `description`, `canonical`, persistent `og:image` (`DEFAULT_OG_IMAGE` fallback + per-case `CASE_OG_IMAGES`), `twitter:card` (`summary_large_image`), and `twitter:image` across all 20 prerendered routes.
- Unknown paths render `NotFound` (`Page Not Found — ONSInsights`) without altering the URL.

---

## 4. Header & Navigation (`src/components/Navbar.jsx`, `src/components/PageNavControls.jsx`, `src/components/Footer.jsx`)

- Dynamic logo switching: `/brand/ons-logo-color.png` in In Pictures Mode (default), `/brand/ons-logo-graphite.png` in Story Mode.
- Single-row desktop header (`Home`, `My Story`, `How I Think`, `Selected Work`, `Journal`, `Connect`) + compact `IN PICTURES / STORY` lens switcher + full-screen accessible mobile menu.
- **Context-Aware Back Bar (`BackBar`):** Shown at the top of every non-Home page, seamlessly matching the page's light parchment or dark graphite top surface. Uses an in-app navigation stack to return visitors to their previous page without A↔B loops, falling back to the logical parent section (`Selected Work`, `Journal`, or `Home`) on direct visits.
- **Floating Back-to-Top Indicator (`BackToTop`):** Appears smoothly on every page after scrolling past `320px`, featuring an antique-brass reading progress edge (`↑ Top`), accessible touch target, and reduced-motion support, complemented by an inline `Back to top ↑` control in the footer.
- Colophon footer includes mode-matched logo, 6 nav links, `hello@onsinsights.com`, `LinkedIn ↗`, `CV (PDF) ↗`, and `Back to top ↑`.

---

## 5. Homepage — In Pictures Mode (`src/pages/PicturesHome.jsx`, Default) & Story Mode (`src/pages/Home.jsx`)

### 5.1 In Pictures Mode (`PicturesHome.jsx` — Default Landing Experience)
- **Cover + Editorial Masthead + Composed 2×2 Uniform Photo Collage:** Full-width masthead (`ONSINSIGHTS` | `OSASUMWEN NGOZI SCOTT · PRODUCT MANAGER · UTC +1`), handwritten eyebrow `In pictures — let me show you.`, H1 + PM philosophy + unmistakable plain-English introduction (*"I'm Osasumwen Ngozi Scott — an Agricultural Engineer turned Product Manager focused on product discovery, AI-enabled products, systems thinking and product strategy."*) + `LinkedIn · Email · CV` links + `Explore five products ↓` CTA (all above the fold on desktop), paired with a disciplined 2×2 equal-scale `4:3` taped photo grid (`Osasumwen Ngozi Scott`, `Incubator Build`, `UNIBEN Engineering`, `Perspective`) and `Engineer. Maker. Explorer.` annotation.
- **01 Interactive 5-Product Selected Work Showcase (Dark — Immediately Below Hero):** Accessible `tablist` for all 5 products (`DeepClear Studios`, `MeshTab`, `SafeSignal`, `Museware`, `WEAVE`) with square product logo chips; uniform `LaptopFrame` stage with highlight evidence, role/stage metadata, live demo URL, and case study CTA.
- **02 My Journey at a Glance:** 6-step horizontal milestone timeline (`2019–2020 Maritime Studies & ICT` → `2020–2024 Agricultural Engineering (2:1)` → `2020–2024 NAIPES · Work Study · NIFOR` → `2025 Kiddies Books Emporium` → `2025–2026 NYSC & NIAE` → `2026 Product Management · TSAcademy`).
- **03 Featured Essays:** Curated 3 homepage essays (`last-mile`, `the-quiet-workaround`, `prd-is-dead`) in a 3-column editorial grid.
- **Closing (Dark):** Clean `Still becoming. Still curious.` and `Switch to STORY` button (footer owns the sign-off logo).

### 5.2 Story Mode (`Home.jsx`)
- **01 Cover:** Masthead + Identity Strip (`PRODUCT MANAGEMENT`, `PRODUCT MANAGER · UTC +1`, `LinkedIn ↗ · Email ↗ · CV (PDF) ↗`), H1 `There's more than one way to be a person.`, sharpened PM statement, `Explore selected work →` CTA (redundant 5-item `Contents` list removed), B&W portrait.
- **02 Selected Work — Things I've Been Building (Immediately Below Cover):** All **5 products** in locked order (`01 DeepClear Studios` → `05 WEAVE`), each row deep-linking directly to `/selected-work/${slug}` with uniform `LaptopFrame` previews.
- **03 How I See Things (Dark):** `Systems thinking, grounded in reality.` + `But what if…?` + sightlines SVG → `/how-i-think`.
- **04 A Little Introduction & The Rewind:** Concise personal intro (duplicate B&W headshot removed) + 4 chapter rows with SVG motifs → `/my-story`.
- **05 Outside All of That:** `Outside the Work`.
- **06 The Journal (Curated 3 Featured Essays):** `FEATURED_HOMEPAGE_ESSAYS = ['last-mile', 'the-quiet-workaround', 'prd-is-dead']` → `/journal`.
- **07 The Closing (Dark):** `Still becoming. Still curious.` + 4-link closing trail.

---

## 6. Non-Home Routes

### 6.1 My Story (`Story.jsx` & `PicturesStory.jsx`)
- Verified CV milestones integrated across Chapters 03–05: Maritime Studies & ICT → Agricultural Engineering (2:1, UNIBEN — tractor practice, MEE 221 drawing, solar-powered egg incubator build/wire/defense) → NAIPES VP, Work Study, NIFOR machinery fabrication & testing → **Kiddies Books Emporium (2025 — 10,000+ books catalog taxonomy & WhatsApp fulfilment)** → NYSC Tractor Hiring Agency & NIAE Delta State Chapter + secondary-school outreach → TSAcademy (Jan–Jul 2026) & all 5 products (including **SafeSignal**).
- Uses `"my engineering partner"` throughout.
- `PicturesStory.jsx` Chapter 06 (*Beyond the Work*) features her blue-jacket portrait paired with her golden sunset photograph (*"Perspective — looking closer changes what you see."*).

### 6.2 How I Think (`Thinking.jsx` & `PicturesThinking.jsx`)
- Eyebrow `sec-no` corrected to `02`. All mojibake fixed to clean em-dashes (`—`).
- Principle 03 (*Reality Is Part of the Design*) `In practice` note links to **SafeSignal** (`/selected-work/safesignal`), honoring coerced/low-visibility real-world constraints.

### 6.3 Selected Work & Case Studies (`Work.jsx`, `PicturesWork.jsx`, `CaseStudy.jsx`, `src/data/cases.js`)
- **Professional Evidence Band (Dark — on both `Work.jsx` and `PicturesWork.jsx`):**
  - Role Focus: `Product Manager · Associate Product Manager` (`UTC +1`)
  - Methods: Product discovery and user research · Problem definition and validation · Product strategy and prioritisation · PRDs and product requirements · Interactive prototyping and workflow design · Cross-functional collaboration · AI-enabled product design
  - Tools (100% CV-verified): `Notion · Jira · Trello · Slack · Claude · ChatGPT · Gemini · Lovable · Replit · Google AI Studio · Figma · Canva · Excel · PowerPoint · Google Workspace`
  - CV: `Download CV (PDF) ↗`
- **Index Cards (`Work.jsx`):** Streamlined single `Brief` table per project (redundant second `Meta` table removed) paired with sticky visuals on desktop.
- **5 Products in Locked Order (`CASE_ORDER`):**
  1. **DeepClear Studios (`deepclear`)** — Dark case theme. 5-agent clearance swarm, fail-closed Clearance Gate holding distribution until human remediation drops exposure `$650K → $0` Safe Harbor, Form E&O-2026 Evidence Binder & Clearance Passport. Live demo: `https://deepclear-studio.vercel.app/`.
  2. **MeshTab (`meshtab`)** — Light case theme. USD-locked multi-currency group expense netting collapsing 8 un-netted transfers into 3 direct AUSD settlements (`~1.28s` median across 10 runs on Monad Testnet; unaudited, no real funds). Agora Treasury Solutions representative follow-up preserved. `PicturesWork` includes interactive Before/After netting slider with real screenshots. Live testnet demo: `https://mesh-tab.vercel.app/`.
  3. **SafeSignal (`safesignal`)** — Dark case theme. TSAcademy individual product management assignment built solo from lived robbery experience. 12 lived-experience discovery interviews, calculator-style screen disguise (`hold 5s to return`), 2-second stealth hold alert, anonymous reporting by default, auto-captured GPS, 10-minute check-in timer; 8-participant usability study (`8/8` < 60s reporting, `8/8` rated calculator disguise essential, `7/8` preferred anonymous reporting). `PicturesWork` includes an interactive **Calculator Disguise ↔ Active Check-In Shield** toggle. Portrait screenshots framed via `.case-figure-portrait`. Live prototype: `https://safesignalbyossy.lovable.app/`.
  4. **Museware (`museware`)** — Light case theme. Plan-before-execution AI app builder (`Blueprint → Approve → Verified build`), editable visual canvas (Layers + Props/Style/Events), Glasshouse vs. Prism design tokens, and `One batch, one undo` transactional ops. Live demo: `https://museware.vercel.app/`.
  5. **WEAVE (`weave`)** — Light case theme. Zero placeholders; uses real Lagos Coffee Co. manager dashboard, ₦102,500 earnings breakdown, 3-month timeline, invite-code modal, and mobile time-tracking screens. Verified CV facts only: `50+` Google Forms & follow-up interviews, `10-person` cross-functional team (4 PMs, 2 designers, 2 frontend, 2 backend), `28-second` shift-claim flow. Live prototype: `https://weavetogether.lovable.app/`.

### 6.4 Journal & Essays (`Journal.jsx`, `PicturesJournal.jsx`, `Essay.jsx`, `src/data/essays.js`)
- All 9 published essays with full bodies, dates, and LinkedIn discussion links.
- Essay 03 typo fixed (`"but in the moment"`).
- `Essay.jsx` fixes `history.replaceState(null, '', ...)` and restores reachable Next Essay trail alongside `Back to the Journal` and `Selected Work`.

### 6.5 Connect (`Connect.jsx` & `PicturesConnect.jsx`)
- Warm paper intro + portrait (`IMG_2174_db1dc0f6.JPG`) + 4 conversation themes + `hello@onsinsights.com` + `View CV (PDF) ↗` + accessible `ContactForm` + dark graphite finale band featuring `/brand/ons-logo-dark.png`.

---

## 7. Automated Tests (`src/site-logic.test.mjs`)

Pure logic tests (`node:test`) verify route normalization, all 5 case study routes and locked ordering, all 9 journal essay routes, 3 curated homepage essays, absence of unverified metrics or `"my developer"`, and `headForRoute` SEO + persistent OG image output.
