# Portfolio Website — Бірғаным Қажыбай (Byrganym Kazhybay)

Personal, trilingual (Kazakh / Russian / English) portfolio website for Бірғаным Қажыбай (Byrganym Kazhybay),
a 3rd-year Computer Systems and Software student at KBTU (Almaty).

Built with **plain static files only**: semantic HTML5, one CSS file and vanilla
JavaScript. No frameworks, no build step, no npm packages, no server-side code.

## File structure

```
.
├── index.html        Home page
├── education.html    KBTU, major, completed subjects, previous school
├── projects.html     Course projects
├── about.html        Hobbies, extracurriculars, achievements, plans
├── contact.html      Email + client-side contact form (mailto)
├── 404.html          Friendly "page not found" page
├── css/
│   └── style.css     The single stylesheet
├── js/
│   ├── i18n.js       ALL site texts in kk / ru / en dictionaries
│   └── main.js       Language switching, mobile menu, form, animations
├── favicon.svg
├── .htaccess         UTF-8 charset + custom 404 page
├── AGENTS.md         Conventions for AI agents working on this repo
└── README.md
```

> `package.json` and `dev-server.js` exist ONLY to run a local preview
> (`npm run dev`, no dependencies). They are **not needed on InfinityFree** —
> just upload the plain files as described below.

## Languages

- Three languages: Kazakh (`kk`, default), Russian (`ru`), English (`en`).
- All texts live in `js/i18n.js`; elements are marked with `data-i18n="key"`.
- The chosen language is saved in `localStorage` and `?lang=kk` in the URL is honored.
- English text is also present directly in the HTML as a no-JavaScript fallback.

## Deploy to InfinityFree

1. Log in to the InfinityFree client area and open your account's **File Manager**
   (or connect with an FTP client such as FileZilla).
2. Navigate to the `htdocs` folder of the domain/subdomain you want to use.
3. Delete the default placeholder files inside `htdocs` (for example `default.php`).
4. Upload **all** files and folders from this project, keeping the directory
   structure (`css/`, `js/`, all `.html` files, `favicon.svg`, `.htaccess`).
   Files must go into the **root** of `htdocs` — the `ErrorDocument 404 /404.html`
   rule in `.htaccess` only resolves from the domain root.
5. Open your domain in a browser. The site should load in Kazakh by default;
   check `https://your-domain.tld/some-missing-page` to verify the custom 404 page.

No database, PHP script or extra configuration is needed — the site is fully static.

## Testing

A static check script lives at `tests/check-site.js` (plain Node.js, no dependencies,
not deployed — it is for development only).

Run it from the project root:

```
node tests/check-site.js
```

It prints PASS/FAIL per check and exits with code 1 if anything fails. It verifies:

1. Every `data-i18n` key used in the pages exists in kk, ru and en; the three
   dictionaries have identical key sets and no empty strings.
2. Every page has UTF-8 charset, viewport meta, exactly one `<h1>`, a title,
   a meta description with id, a skip link, the three language buttons, and
   loads `js/i18n.js` and `js/main.js`.
3. Every internal link/source reference points to a file that exists.
4. Every `<img>` has non-empty alt text; every form control has a label.
5. No forbidden content (placeholder text, unfinished-work markers,
   leftover platform URLs, DOM-injection sinks, phone-number patterns).
6. `.htaccess` contains the charset directive, the 404 handler and the
   proxy-safe HTTPS redirect.

## Releasing a new version

InfinityFree serves `.js` and `.css` files with a 30-day browser cache. Whenever
you change `css/style.css`, `js/i18n.js` or `js/main.js`, bump the cache-busting
version parameter (`?v=8`) on those references in **all 6 HTML pages**
(e.g. `css/style.css?v=9`) — otherwise visitors keep seeing the old cached file.


## Accessibility & quality notes

- Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`), one `h1` per page.
- Skip-to-content link, visible focus styles, keyboard-operable menu and language
  switcher (`aria-pressed` / `aria-current`).
- Light "paper" background with a single green accent, WCAG AA contrast.
- Subtle fade-in animations that respect `prefers-reduced-motion`.
- No tracking, no cookies, no external scripts (only Google Fonts).
