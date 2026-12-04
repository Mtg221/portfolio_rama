# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A beautiful one-page French portfolio for Ramatoulaye Sow, built from her CV and portfolio PDF, in the deck's colors.

**Architecture:** Static site: one `index.html`, one stylesheet, one classic (non-module) script so it works when opened via `file://`. Images are extracted from the portfolio PDF by a reproducible Python script into `assets/img/`. A dependency-free Node test (`node --test`) checks the HTML for content, links, images and accessibility basics.

**Tech Stack:** HTML5, CSS (custom properties, grid, `clamp()`), vanilla JS, Google Fonts (Fredoka, Nunito), Python 3 + pypdf + Pillow (already installed) for asset extraction, Node 24 built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-04-portfolio-website-design.md`

## Global Constraints
- No framework, no npm dependencies, no build step. `index.html` must work by double-click (`file://`) → no ES modules, no `fetch` of local files.
- Colors exactly: `--cream #FAF8F1`, `--blush #FAC9C9`, `--rose #F2ADC0`, `--coral #DB5C5C`, `--brown #6B3E3E`.
- Fonts: Fredoka (headings), Nunito (body).
- Language: French (`<html lang="fr">`). Content only from the two PDFs — no invented facts.
- Figures verbatim: 209 634 vues, 35 345 spectateurs uniques, 6 260 interactions, 2 500 visites de profil, +403 abonnés, 3 297 abonnés; TikTok 1 763 abonnés / 13,1 K j'aime; Snapchat 1 774 abonnés; Instagram Enactus 719 abonnés / 6,3 K vues sur 30 jours; Aquatus 2e prix avril 2025.
- Contact: rsow3005@gmail.com, +221 77 207 16 02; accounts: Instagram @enact.us_polytech, TikTok @enactus.esp, Snapchat enactus_esp.
- Every image ≤ 300 KB, with meaningful `alt`. Respect `prefers-reduced-motion`.
- Git: the enclosing repo (several folders up) has unrelated staged files. Run `git init` inside `portfolio_rama/` so commits stay local to this project. Never push.

## Review Focus
- Opening with JavaScript disabled or before JS runs: all content (including `.reveal` elements and counters' final numbers) must be visible → reveal hidden-state only applied under a `.js` class set by script; counters render final value in HTML.
- Narrow phone (320–375 px): no horizontal scroll; nav collapses to a toggle button with `aria-expanded`.
- Keyboard user: gallery items are `<button>`s; lightbox opens on Enter, closes on Escape, returns focus to the opener.
- Filter shows zero items never happens; "Tout" filter restores all items.
- Opened from `file://`: no console errors, no blocked resources other than Google Fonts when offline (falls back to system rounded/sans fonts).

---

### Task 1: Project setup, assets and test harness

**Files:**
- Create: `scripts/extract_assets.py`, `assets/img/*`, `assets/CV_Ramatoulaye_Sow.pdf`, `tests/site.test.mjs`, `.gitignore`

**Interfaces:**
- Produces: image files used by Task 2 (exact names below); `npm`-free test command `node --test tests/`.

- [ ] **Step 1:** `git init` in `portfolio_rama/`; `.gitignore` with `.DS_Store`.
- [ ] **Step 2: Write `scripts/extract_assets.py`** — reads `Portfolio Ramatoulaye Sow .pdf` with pypdf, saves images (merging soft-mask alpha when present so the portraits stay cut-out PNGs), resizes to max 1000 px on the long side, saves WebP (quality 80; PNG-with-alpha → WebP with alpha). Output names by source page:
  - p2 → `portrait-main.webp` (X6), `portrait-phone.webp` (X11)
  - p4 → `alumni-instagram-1..3.webp` (crop `alumni-instagram-1` to the profile header, removing the "Contacts à découvrir" strip of third-party profiles)
  - p6 → `enactus-instagram-1..2.webp`
  - p7 → `canva-1..3.webp`; p8 → `story-1..3.webp`; p9 → `tiktok-1..2.webp`; p10 → `snapchat-1.webp`
  - p3 X12 → `logo-raesp.webp`, p5 X18 → `logo-esp.webp`
  - Skips social-network logos on p11 (icons are inline SVG in Task 2).
- [ ] **Step 3:** Run `python3 scripts/extract_assets.py`; copy CV to `assets/CV_Ramatoulaye_Sow.pdf`. Expected: 20 files in `assets/img/`, each ≤ 300 KB (`ls -lh assets/img`). Visually check the crop and portrait transparency.
- [ ] **Step 4: Write failing tests `tests/site.test.mjs`** (reads `index.html` as text, regex/simple parsing, no deps):
  - `index.html exists and has lang="fr"`
  - `every <img src> and href="assets/…" resolves to an existing file`
  - `every <img> has a non-empty alt`
  - `every href="#id" matches an element id`
  - `contains verbatim figures` (each string from Global Constraints figures list)
  - `contains contact links` → `href="mailto:rsow3005@gmail.com"`, `href="tel:+221772071602"`
  - `has sections` with ids `presentation, chiffres, experiences, realisations, competences, parcours, contact`
  - `css defines palette` → `css/styles.css` contains all five hex values
- [ ] **Step 5:** Run `node --test tests/` → FAIL (no index.html).
- [ ] **Step 6:** Commit `chore: project setup, extracted assets and site tests`.

### Task 2: HTML content and structure

**Files:** Create `index.html`

**Interfaces:**
- Consumes: Task 1 image names.
- Produces for CSS/JS: classes/attributes — `.js` on `<html>` (set by script), `.reveal`, `[data-count="209634"]` on counters, `.filters button[data-filter="all|instagram|tiktok|snapchat|canva"]`, `.gallery .work[data-cat="…"] > button.work-btn > img`, `#lightbox` (`<dialog>`), `.nav-toggle[aria-expanded]`, `#nav-menu`.

- [ ] **Step 1:** Write `index.html` per spec page structure: head (meta description, Open Graph using `assets/img/portrait-main.webp`, Google Fonts preconnect + Fredoka 500/600/700 & Nunito 400/600/700, `css/styles.css`, `<script src="js/script.js" defer>`), header/nav, sections with the ids from the test, footer. Inline SVG decorations (blobs, paperclips, sparkles) and social icons (Instagram, TikTok, Snapchat, LinkedIn, WhatsApp, X). Counters contain the final French-formatted value as text. CV download link `assets/CV_Ramatoulaye_Sow.pdf` with `download`.
- [ ] **Step 2:** `node --test tests/` → all pass except `css defines palette`.
- [ ] **Step 3:** Commit `feat: portfolio page content and structure`.

### Task 3: Styling

**Files:** Create `css/styles.css`

- [ ] **Step 1:** Styles: palette custom properties; Fredoka headings in `--brown`; name on a blush brush-stroke band (SVG/`border-radius` shape); hero two-column (text | portrait in blob) → stacked under 860 px; stats cards; experience timeline with coral line; gallery grid with phone-frame cards (rounded 28 px, brown border) for screenshots, plain rounded cards for Canva/story visuals; skill chips; contact block on blush background; `.js .reveal` hidden/translated → `.is-visible`; sticky blurred-cream header; mobile nav panel; visible focus rings (coral); `@media (prefers-reduced-motion: reduce)` disables transitions/animations.
- [ ] **Step 2:** `node --test tests/` → all PASS.
- [ ] **Step 3:** Commit `feat: styles in the portfolio palette`.

### Task 4: Interactions

**Files:** Create `js/script.js`; Test: `tests/script.test.mjs`

**Interfaces:**
- Produces: `window.Portfolio = { formatFr(n: number): string, filterWorks(items: {cat:string}[], filter: string): {cat:string}[] }`; DOM wiring only runs when `document` exists.

- [ ] **Step 1: Failing tests** in `tests/script.test.mjs` loading the script with `node:vm` into a context `{ window: {} }` (no `document`):
  - `formatFr(209634)` → `"209 634"` after normalizing narrow/no-break spaces to a plain space; `formatFr(403)` → `"403"`
  - `filterWorks(items, "all")` returns all; `filterWorks(items, "tiktok")` returns only `cat === "tiktok"`
- [ ] **Step 2:** Run `node --test tests/` → FAIL.
- [ ] **Step 3:** Implement: add `.js` class; nav toggle (aria-expanded, close on link click/Escape); IntersectionObserver reveal; counters animate 0 → `data-count` once visible using `formatFr` (skipped under reduced motion); filter buttons (`aria-pressed`) toggle `hidden` on `.work`; lightbox with `<dialog>.showModal()`, prev/next buttons and arrow keys, Escape close, focus returned to opener; footer year.
- [ ] **Step 4:** `node --test tests/` → all PASS.
- [ ] **Step 5:** Commit `feat: navigation, counters, gallery filters and lightbox`.

### Task 5: Browser verification and polish

- [ ] **Step 1:** Serve with `python3 -m http.server 8000` and open in the browser at 1440 px, 768 px and 375 px; also open `index.html` via `file://`. Check: no console errors, no horizontal scroll, hero looks like the deck, filters, lightbox (keyboard: Tab/Enter/Escape/arrows), counters, mobile nav.
- [ ] **Step 2:** Fix issues found; re-run `node --test tests/` → PASS.
- [ ] **Step 3:** Add short `README.md` (how to edit text, add a gallery image, deploy to GitHub Pages/Netlify). Commit `docs: readme and polish`.
