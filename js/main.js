/* ============================================================
   main.js — language switching, mobile menu, contact form,
   fade-in on scroll. Plain JavaScript, no dependencies.
   ============================================================ */

(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "kk";
  var STORAGE_KEY = "site-lang";

  /* ---------- helpers ---------- */

  function getDict(lang) {
    return (window.I18N && window.I18N[lang]) ? window.I18N[lang] : null;
  }

  function getStoredLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return (saved && SUPPORTED.indexOf(saved) !== -1) ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private mode / storage disabled — the choice just won't persist */
    }
  }

  function langFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var lang = params.get("lang");
      return (lang && SUPPORTED.indexOf(lang.toLowerCase()) !== -1)
        ? lang.toLowerCase()
        : null;
    } catch (e) {
      return null;
    }
  }

  function pageName() {
    var path = window.location.pathname;
    var file = path.substring(path.lastIndexOf("/") + 1).replace(/\.html$/, "");
    if (file === "" || file === "/" || file === "index") return "home";
    return file;
  }

  function pageIdForMeta() {
    var name = pageName();
    return (name === "404") ? "notfound" : name;
  }

  function getByPath(obj, path) {
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || !Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        return null;
      }
      cur = cur[parts[i]];
    }
    return (typeof cur === "string") ? cur : null;
  }

  /* ---------- applying a language ---------- */

  function applyLang(lang) {
    var dict = getDict(lang);
    if (!dict) return;

    document.documentElement.setAttribute("lang", lang);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      var text = getByPath(dict, key);
      if (text === null) continue;

      var attr = el.getAttribute("data-i18n-attr");
      if (attr === "aria-label") {
        el.setAttribute("aria-label", text);
      } else {
        el.textContent = text;
      }
    }

    var metaEl = document.getElementById("meta-description");
    var metaText = getByPath(dict, "meta." + pageIdForMeta() + ".description");
    if (metaEl && metaText) metaEl.setAttribute("content", metaText);

    document.title = getByPath(dict, "meta." + pageIdForMeta() + ".title") ||
                     document.title;

    var btns = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < btns.length; j++) {
      var active = btns[j].getAttribute("data-lang") === lang;
      btns[j].setAttribute("aria-pressed", active ? "true" : "false");
    }

    /* keep the header/nav ARIA labels and the menu toggle label in sync */
    var nav = document.getElementById("site-nav");
    var navLabel = getByPath(dict, "aria.navLabel");
    if (nav && navLabel) nav.setAttribute("aria-label", navLabel);

    var langGroup = document.querySelector(".lang-switch");
    var langLabel = getByPath(dict, "aria.langLabel");
    if (langGroup && langLabel) langGroup.setAttribute("aria-label", langLabel);

    var toggle = document.querySelector(".nav-toggle");
    if (toggle) {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      var toggleLabel = getByPath(dict, isOpen ? "menuClose" : "menuOpen");
      if (toggleLabel) toggle.setAttribute("aria-label", toggleLabel);
    }

    /* keep the form's current language ready for the next submit */
    currentLang = lang;
  }

  var currentLang = DEFAULT_LANG;

  function initLangSwitcher() {
    var btns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-lang");
        storeLang(lang);
        applyLang(lang);
      });
    }
  }

  function initLanguage() {
    var urlLang = langFromUrl();
    var initial = urlLang || getStoredLang() || DEFAULT_LANG;
    if (urlLang) storeLang(urlLang);
    applyLang(initial);
    initLangSwitcher();
  }

  /* ---------- mobile menu ---------- */

  function initMobileMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var d = getDict(currentLang) || {};
      var label = (open ? d.menuClose : d.menuOpen) ||
                  (open ? "Close menu" : "Open menu");
      toggle.setAttribute("aria-label", label);
    }

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.contains("open");
      setOpen(!isOpen);
    });

    nav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- contact form (client-side only, opens mail app) ---------- */

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var TO = "b.kazhybay@kbtu.kz";
    var MAX_NAME = 100;
    var MAX_EMAIL = 254;
    var MAX_MESSAGE = 2000;

    function dict() { return getDict(currentLang) || getDict("en") || {}; }

    function setError(input, errorEl, message) {
      errorEl.textContent = message || "";
      if (message) {
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", errorEl.id);
      } else {
        input.removeAttribute("aria-invalid");
      }
    }

    function validate() {
      var d = dict();
      var name = document.getElementById("cf-name");
      var email = document.getElementById("cf-email");
      var message = document.getElementById("cf-message");
      var ok = true;

      if (name.value.trim().length < 2) {
        setError(name, document.getElementById("cf-name-error"), d.contact ? d.contact.errName : "");
        ok = false;
      } else if (name.value.trim().length > MAX_NAME) {
        setError(name, document.getElementById("cf-name-error"), d.contact ? d.contact.errNameLong : "");
        ok = false;
      } else {
        setError(name, document.getElementById("cf-name-error"), "");
      }

      if (!EMAIL_RE.test(email.value.trim())) {
        setError(email, document.getElementById("cf-email-error"), d.contact ? d.contact.errEmail : "");
        ok = false;
      } else if (email.value.trim().length > MAX_EMAIL) {
        setError(email, document.getElementById("cf-email-error"), d.contact ? d.contact.errEmailLong : "");
        ok = false;
      } else {
        setError(email, document.getElementById("cf-email-error"), "");
      }

      if (message.value.trim().length < 10) {
        setError(message, document.getElementById("cf-message-error"), d.contact ? d.contact.errMessage : "");
        ok = false;
      } else if (message.value.trim().length > MAX_MESSAGE) {
        setError(message, document.getElementById("cf-message-error"), d.contact ? d.contact.errMessageLong : "");
        ok = false;
      } else {
        setError(message, document.getElementById("cf-message-error"), "");
      }

      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      status.hidden = true;

      if (!validate()) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }

      var subject = "Portfolio site: " + document.getElementById("cf-name").value.trim();
      var body =
        document.getElementById("cf-message").value.trim() +
        "\n\n---\n" +
        document.getElementById("cf-name").value.trim() +
        "\n" +
        document.getElementById("cf-email").value.trim();

      window.location.href =
        "mailto:" + TO +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      status.hidden = false;
    });
  }

  /* ---------- fade-in on scroll ---------- */

  function initFadeIn() {
    var items = document.querySelectorAll(".fade-in");
    if (!items.length) return;

    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) {
        items[i].classList.add("visible");
      }
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    for (var j = 0; j < items.length; j++) {
      observer.observe(items[j]);
    }
  }

  /* ---------- boot ---------- */

  function init() {
    initLanguage();
    initMobileMenu();
    initContactForm();
    initFadeIn();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
