---
name: oop-study-hub
description: >
  Project primer for the Java OOP Study Hub — a personal webpage at d:\Versity\OOP\web\
  (entry: web\index.html) that lets the user browse their Java OOP course materials. Invoke
  this skill at the start of any session that touches the study hub: adding lectures, wiring
  up Theory / Edge Cases / Common Mistakes pages, adding or modifying themes, extending dark
  mode, bookmarks / command palette / per-page navigation, or anything involving the course
  content (14 lectures, 14 labs, problem bank, PYQ / term-test papers). Use it whenever the
  user says things like "work on the study hub", "add a theory page", "wire up the lecture
  buttons", "add a new theme", or otherwise references this project's UI or content.
---

# OOP Study Hub — Project Primer

## What this project is

A static, zero-build personal study dashboard for the user's **Java OOP** university course.
It lives in the same directory as the raw course materials so lecture PDFs, lab code, and
problem-bank content can all be linked from one place.

The goal is a single place the user can open before studying to:

- Scan every lecture at a glance.
- Drill into **Theory** — in-depth notes / explanations.
- Check **Edge Cases** — surprising behaviors, subtle gotchas.
- Review **Common Mistakes** — classic exam traps to avoid.

Themes and dark mode are a deliberate feature so the page feels personal and is comfortable
to look at for long study sessions.

## Current state (front page only)

As of the initial build, only the **landing page** is implemented:

- `index.html` — top bar (brand + theme picker + dark toggle), hero, lecture grid, footer.
- `styles.css` — 10 theme palettes (light), per-theme dark-mode overrides, responsive card grid.
- `app.js` — lecture data (`LECTURES`), theme list (`THEMES`), render + persistence logic.

Each lecture card has a single **"Study chapter →"** button (full-width CTA). It is
intentionally disabled with a "coming soon" tooltip. In the next phase it will link to a
dedicated per-chapter lecture page that stacks *Theory*, *Edge Cases*, and *Common Mistakes*
as sections on one scrollable page (with a sticky side-nav to jump between sections).

**Design rationale for the single-button / single-page approach:** the three topics are
deeply linked — an edge case only makes sense alongside the theory that causes it, and a
common mistake only lands next to the correct pattern. Tabs or accordions hide that context
and force mental context-switching; a single scrollable page keeps the whole model visible
and leaves room for Examples / Practice Questions / Flashcards later. **Do not re-split the
card button into tabs or three separate pills** unless the user explicitly asks.

PDFs are **not linked** from the front page yet. That was an explicit decision.

## File layout

All web files live under `web/`. Course materials (lecture-slide PDFs, textbook,
labs, problem bank) sit at project root.

```
d:\Versity\OOP\
├── web/                        ← EVERY HTML / CSS / JS lives here
│   ├── index.html              ← front page (entry point)
│   ├── styles.css              ← global theming + components
│   ├── app.js                  ← front-page renderer
│   ├── catalog.js              ← shared data (LECTURES, PYQs, TTs, THEMES, hrefFor)
│   ├── bookmarks.js            ← localStorage store (key "oop-hub.bookmarks")
│   ├── bookmarks-ui.js / .css  ← star button + popover (note, 1d/3d/7d revisit)
│   ├── palette.js / palette.css← Ctrl+K / `/` command palette
│   ├── topbar.js               ← Jump-to dropdown + overdue-revisit badge
│   ├── shortcuts.js            ← global keys: `/`, Ctrl+K, `b`
│   ├── dashboard.js            ← home starred-bookmarks dashboard
│   ├── lectures/
│   │   ├── lecture.html        ← per-chapter shell (?n=1…15)
│   │   ├── lecture.css / .js
│   │   └── content/ch01.js … ch15.js   ← lecture data. pdfPath uses "../../L*.pdf"
│   └── PYQ/
│       ├── pyq.html            ← per-paper shell (?y=22 / ?y=tt22-1)
│       ├── pyq.css / .js
│       ├── content/y*.js, tt*.js
│       └── 22.pdf, 19.pdf, 20/, 21/, TT/, 17.jpeg   ← original paper scans
├── L01_CH01_…pdf … L15_CH15_…pdf   ← lecture slide PDFs (referenced by ../../L… from lecture.js pdfPath)
├── Java The Complete Reference, 12E Schildt, Herbert.pdf
├── LAB Codes/                  ← 14 lab folders (Lab02–Lab15), Java source
├── PB/                         ← problem bank: Class + TT scans
├── PYN/                        ← auxiliary past-year notes
└── .claude/
    └── skills/
        ├── theme-factory/      ← upstream themes (source of truth for palettes)
        │   └── themes/*.md
        └── oop-study-hub/      ← this primer
```

**Entry point:** `d:\Versity\OOP\web\index.html`. Open this directly in a browser or
serve `web/` as the docroot. Every subpage HTML sets `window.OOP_BASE = "../"` so
that `catalog.js`'s `hrefFor()` builds correct relative URLs.

## Theme system

- Source of truth for palettes: `.claude/skills/theme-factory/themes/*.md`.
- Each theme is encoded in `styles.css` as a `[data-theme="<slug>"]` block setting CSS
  variables (`--color-primary`, `--color-secondary`, `--color-accent`, `--color-bg`,
  `--color-surface`, `--color-text`, `--color-text-light`, `--font-header`, `--font-body`).
- Dark mode is **orthogonal** to theme choice. A separate `[data-theme="<slug>"][data-mode="dark"]`
  block overrides bg/surface/text (and, for themes where it matters, primary too) while
  keeping each theme's identity intact. Result: **10 themes × 2 modes = 20 combinations**.
- `data-theme` and `data-mode` are set on `<html>`; both persist via `localStorage` under
  keys `oop-hub.theme` and `oop-hub.mode`.

### Known quirks

- `theme-factory/themes/desert-rose.md` in the source actually contains Botanical Garden's
  palette (duplicate content). To avoid two identical themes in the UI, the study hub
  defines its **own** Desert Rose palette (dusty rose + sand + terracotta on warm beige,
  Cormorant Garamond / Lato). If the upstream file is ever fixed, sync `styles.css`.
- `midnight-galaxy` and `tech-innovation` are "naturally dark" themes. In this project
  they've been given a **light-mode variant** (inverted bg/text with the same accent hues)
  so the dark toggle works uniformly across all themes. Their native dark palettes are
  used for the dark-mode variant.

## Lecture data

`LECTURES` array in `app.js` is the single source for the grid. Each entry:
`{ n: <chapter#>, title: <string>, desc: <string> }`.

## Adding a feature — quick guide

- **New theme**: add a `[data-theme="<slug>"]` block and dark override in `styles.css`,
  include required Google Fonts in `index.html`'s `<link>`, and add `{slug, label}` to
  `THEMES` in `app.js`.
- **Wire up the Study button**: enable the `.study-btn` by removing `disabled` and either
  wrapping it in an `<a>` or attaching a click handler that navigates to
  `lectures/ch{n}.html`. That page should have stacked sections (`#theory`, `#edge-cases`,
  `#common-mistakes`) and a sticky side-nav that scroll-spies between them — not tabs.
- **Link PDFs**: add a primary action to each card (e.g., "Open Slides") wired to
  `L{nn}_CH{nn}_<...>.pdf` in the project root.
- **New lecture**: append to `LECTURES` in `app.js`; no CSS changes needed.

## Verification

Open `d:\Versity\OOP\web\index.html` directly in any modern browser. Confirm:

1. Theme dropdown switches palette + fonts instantly.
2. Dark toggle flips bg/text on every theme without losing accent identity.
3. Choices survive a refresh.
4. Grid reflows from 3 → 2 → 1 columns as viewport narrows.
5. `Ctrl K` / `/` opens the command palette; results link to all lectures + papers.
6. Starring any card, section, or block saves to localStorage; the home dashboard
   surfaces bookmarks + overdue reminders.
7. Opening any lecture's "Open slides PDF" link resolves to the matching
   `L**_CH**_*.pdf` at project root via `../../` from `web/lectures/`.
