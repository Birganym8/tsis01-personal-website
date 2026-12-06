# AGENTS.md — guidance for AI agents working on this repository

## Scope

This repository is a **fully static, trilingual personal portfolio website**
for Byrganym Kazhybay (KBTU student). It is deployed by uploading plain files to
a free shared host (InfinityFree) via its File Manager.

Hard constraints — do not violate them:

- **Plain static files only.** No React, no Vite, no npm packages, no build step,
  no server-side code. The site must work by simply opening `index.html`.
- No external JavaScript, no tracking, no cookies, no analytics.
- No photos of the owner. Decorations are inline SVG or CSS only.
- No invented content: achievements and projects must stay modest and truthful.

## File structure

- `index.html`, `education.html`, `projects.html`, `about.html`, `contact.html`,
  `404.html` — the six pages.
- `css/style.css` — the **single** stylesheet. Do not add another CSS file.
- `js/i18n.js` — **all** texts for every page in `window.I18N = { kk, ru, en }`.
- `js/main.js` — language switching, mobile menu, contact form validation,
  fade-in on scroll.
- `.htaccess` — `AddDefaultCharset UTF-8` and `ErrorDocument 404 /404.html`.

## Conventions

### Translations

1. Every visible text element carries `data-i18n="dotted.key"` matching a key in
   `js/i18n.js` (dotted paths, e.g. `education.sub1t`, `meta.home.title`).
2. English text must also be present **directly in the HTML** as the
   no-JavaScript fallback. When editing a text, update **both** the HTML fallback
   and all three dictionaries in `js/i18n.js`.
3. Page `<title>` and meta description are set per language under `meta.<page>`
   in `js/i18n.js`; the static HTML holds the English fallback.
4. Default language is Kazakh (`kk`); the choice persists in `localStorage`
   (always wrapped in try/catch) and `?lang=ru` style URL parameters are honored.
5. `<html lang="...">` must be updated whenever the language changes.

### Pages

- Each page: `<meta charset="UTF-8">`, viewport meta, Google Fonts "Inter"
  (supports Kazakh Cyrillic), `css/style.css`, `favicon.svg`,
  the shared header (brand, hamburger under 768px, nav, ҚАЗ/РУС/ENG switcher),
  `<main id="main">` with a single `<h1>`, shared footer.
- **When editing the header or footer, update all 6 HTML pages** — the markup
  is duplicated per page by design so content works without JavaScript.
- **Releasing a new version:** InfinityFree caches `.js`/`.css` for 30 days.
  After changing `css/style.css`, `js/i18n.js` or `js/main.js`, bump the
  `?v=` parameter on those references in all 6 HTML pages
  (currently `?v=8`). Run `node tests/check-site.js` to verify.
- Mark the current page's nav link with `aria-current="page"`.
- Keep `data-i18n="skip"` on the skip link and `data-i18n` on nav labels,
  menu toggle and footer.

### Style

- Light warm "paper" background, one green accent color (`--accent`), Inter font.
- Sketch-style accents are inline SVG with `aria-hidden="true"`.
- Animations must respect `prefers-reduced-motion` (see `.fade-in` rules).
- Mobile breakpoint at 768px: hamburger menu, single-column card grid.

### Contact form

- Client-side validation only (name ≥ 2 chars, valid email, message ≥ 10 chars).
- Validation messages come from the i18n dictionaries, never hardcoded.
- On success, build a `mailto:` link to `b.kazhybay@kbtu.kz` — never send data
  anywhere or store it.

## Acceptance criteria

An agent's changes are correct when:

1. Every page opens directly from disk and renders correctly with
   **JavaScript disabled** (English fallback content visible).
2. Switching languages works on every page, keeps the user on the same page,
   updates `<html lang>`, `<title>`, meta description, and persists across
   pages/reloads; `?lang=` overrides the stored choice.
3. All `data-i18n` keys on all pages exist in all three dictionaries (kk, ru, en)
   — no missing or leftover keys.
4. The site is usable on mobile widths (hamburger menu works, no horizontal
   overflow) and animations are disabled under `prefers-reduced-motion`.
5. The contact form validates in the active language and opens the mail app
   with a prefilled message; invalid input shows localized messages.
6. No new files are added to the hosting bundle except when truly necessary;
   no build step, dependencies, or server code is introduced.
