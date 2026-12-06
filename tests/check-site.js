#!/usr/bin/env node
/* Static site checks — plain Node.js, no dependencies, not deployed.
   Run: node tests/check-site.js  (exit 1 on any failure) */

"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PAGES = ["index.html", "education.html", "projects.html", "about.html", "contact.html", "404.html"];

let failed = 0;

function pass(id, msg) {
  console.log(`PASS ${id} ${msg}`);
}

function fail(id, msg) {
  console.log(`FAIL ${id} ${msg}`);
  failed++;
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

/* ---------- load i18n dictionary ---------- */

let I18N = null;
try {
  const ctx = { window: {} };
  vmrun(ctx);
  function vmrun(ctx) {
    const vm = require("vm");
    vm.createContext(ctx);
    vm.runInContext(read("js/i18n.js"), ctx);
  }
  I18N = ctx.window.I18N;
} catch (e) {
  I18N = null;
}

/* ---------- check 1: i18n keys ---------- */

(function check1() {
  const id = "01";
  if (!I18N) return fail(id, "js/i18n.js could not be evaluated");

  const used = new Set();
  for (const page of PAGES) {
    const html = read(page);
    for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) used.add(m[1]);
  }

  const getPath = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);

  const missing = [];
  for (const lang of ["kk", "ru", "en"]) {
    if (!I18N[lang]) { missing.push(`dictionary '${lang}' missing entirely`); continue; }
    for (const key of used) {
      if (typeof getPath(I18N[lang], key) !== "string") missing.push(`${lang}:${key}`);
    }
  }
  if (missing.length) {
    fail(id, `keys used in HTML but missing from dictionaries: ${missing.join(", ")}`);
  } else {
    pass(id, `all ${used.size} data-i18n keys used in pages exist in kk, ru, en`);
  }

  function keySet(obj, pre = "") {
    return Object.entries(obj).flatMap(([k, v]) =>
      v && typeof v === "object" ? keySet(v, pre + k + ".") : [pre + k]
    );
  }

  const sets = { kk: new Set(keySet(I18N.kk)), ru: new Set(keySet(I18N.ru)), en: new Set(keySet(I18N.en)) };
  let inconsistent = [];
  for (const a of ["kk", "ru", "en"]) {
    for (const b of ["kk", "ru", "en"]) {
      for (const k of sets[a]) if (!sets[b].has(k)) inconsistent.push(`${k} in ${a} but not in ${b}`);
    }
  }
  const empty = [];
  for (const lang of ["kk", "ru", "en"]) {
    for (const k of sets[lang]) {
      const v = getPath(I18N[lang], k);
      if (typeof v === "string" && v.trim() === "") empty.push(`${lang}:${k}`);
    }
  }
  if (inconsistent.length || empty.length) {
    fail(id, `dictionary issues: ${inconsistent.concat(empty).join("; ")}`);
  } else {
    pass(id, "kk/ru/en dictionaries have identical key sets and no empty strings");
  }
})();

/* ---------- check 2: page structure ---------- */

(function check2() {
  const id = "02";
  let problems = 0;
  for (const page of PAGES) {
    const html = read(page);
    const tag = (name, re) => re.test(html);

    if (!tag("charset", /<meta\s+charset="UTF-8"/i)) { fail("02", `${page}: missing <meta charset="UTF-8">`); problems++; }
    if (!tag("viewport", /<meta\s+name="viewport"/i)) { fail("02", `${page}: missing viewport meta`); problems++; }

    const h1 = html.match(/<h1\b/g) || [];
    if (h1.length !== 1) { fail("02", `${page}: expected exactly 1 <h1>, found ${h1.length}`); problems++; }

    if (!/<title>[^<]+<\/title>/i.test(html)) { fail("02", `${page}: missing <title>`); problems++; }
    if (!/<meta\s+name="description"\s+id="meta-description"/i.test(html)) { fail("02", `${page}: missing meta description with id`); problems++; }
    if (!/class="skip-link"/.test(html)) { fail("02", `${page}: missing skip link`); problems++; }

    for (const lang of ["kk", "ru", "en"]) {
      if (!html.includes(`data-lang="${lang}"`)) { fail("02", `${page}: missing language button ${lang}`); problems++; }
    }
    if (!/js\/i18n\.js/.test(html)) { fail("02", `${page}: does not load js/i18n.js`); problems++; }
    if (!/js\/main\.js/.test(html)) { fail("02", `${page}: does not load js/main.js`); problems++; }
  }
  if (problems === 0) pass("02", "all pages have charset, viewport, one h1, title, description, skip link, 3 lang buttons, both scripts");
})();

/* ---------- check 3: internal links exist ---------- */

(function check3() {
  const id = "03";
  let problems = 0;
  for (const page of PAGES) {
    const html = read(page);
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const ref = m[1];
      if (/^(https?:)?\/\//.test(ref) || ref.startsWith("mailto:") || ref.startsWith("#")) continue;
      const clean = ref.split("?")[0].split("#")[0];
      if (!clean) continue;
      const target = path.join(ROOT, clean);
      if (!fs.existsSync(target)) { fail("03", `${page}: '${ref}' does not exist`); problems++; }
    }
  }
  if (problems === 0) pass("03", "all internal href/src references resolve to existing files");
})();

/* ---------- check 4: img alt + label association ---------- */

(function check4() {
  const id = "04";
  let problems = 0;
  for (const page of PAGES) {
    const html = read(page);

    for (const m of html.matchAll(/<img\b[^>]*>/g)) {
      const tagText = m[0];
      const alt = tagText.match(/alt="([^"]*)"/);
      if (!alt) { fail("04", `${page}: <img> without alt attribute`); problems++; }
      else if (alt[1].trim() === "") { fail("04", `${page}: <img> with empty alt text`); problems++; }
    }

    const labelFors = new Set();
    for (const m of html.matchAll(/<label[^>]*for="([^"]+)"/g)) labelFors.add(m[1]);
    for (const m of html.matchAll(/<(?:input|textarea|select)\b[^>]*>/g)) {
      const tagText = m[0];
      const idMatch = tagText.match(/id="([^"]+)"/);
      if (!idMatch) { fail("04", `${page}: form control without id (cannot be labeled)`); problems++; continue; }
      const elId = idMatch[1];
      const labelOk = labelFors.has(elId) || /aria-label="/.test(tagText) || /aria-labelledby="/.test(tagText);
      if (!labelOk) { fail("04", `${page}: form control #${elId} has no associated <label>`); problems++; }
    }
  }
  if (problems === 0) pass("04", "all <img> have alt text and all form controls have labels");
})();

/* ---------- check 5: forbidden content ---------- */

(function check5() {
  const id = "05";
  const files = [...PAGES, "css/style.css", "js/i18n.js", "js/main.js", "dev-server.js", ".htaccess", "favicon.svg", "README.md", "AGENTS.md"];
  const forbidden = [
    { re: /lorem/i, label: '"lorem" placeholder text' },
    { re: /\bTODO\b/, label: '"TODO" comment' },
    { re: /bolt\.new\/static/, label: '"bolt.new/static" leftover URL' },
    { re: /innerHTML/, label: '"innerHTML" usage' },
    { re: /\+7\s?\(?\d{3}\)?\s?\d{3}[- ]?\d{2}[- ]?\d{2}|\b\d{3}[- ]\d{3}[- ]\d{4}\b/, label: "phone-number pattern" }
  ];
  let problems = 0;
  for (const f of files) {
    const content = read(f);
    for (const { re, label } of forbidden) {
      if (re.test(content)) { fail("05", `${f}: contains ${label}`); problems++; }
    }
  }
  if (problems === 0) pass("05", "no forbidden content (lorem, TODO, bolt.new/static, innerHTML, phone patterns)");
})();

/* ---------- check 6: .htaccess ---------- */

(function check6() {
  const id = "06";
  const ht = read(".htaccess");
  const required = [
    { re: /AddDefaultCharset\s+UTF-8/i, label: "AddDefaultCharset UTF-8" },
    { re: /ErrorDocument\s+404/i, label: "ErrorDocument 404" },
    { re: /RewriteEngine\s+On/i, label: "RewriteEngine On" },
    { re: /RewriteCond %\{HTTP:X-Forwarded-Proto\} !https/, label: "X-Forwarded-Proto rewrite condition" },
    { re: /RewriteCond %\{HTTPS\} off/, label: "HTTPS-off rewrite condition" }
  ];
  let problems = 0;
  for (const { re, label } of required) {
    if (!re.test(ht)) { fail("06", `.htaccess missing ${label}`); problems++; }
  }
  if (problems === 0) pass("06", ".htaccess has charset, 404 handler and proxy-safe HTTPS redirect");
})();

/* ---------- summary ---------- */

if (failed > 0) {
  console.log(`\n${failed} check(s) FAILED`);
  process.exit(1);
} else {
  console.log("\nAll checks passed.");
}
