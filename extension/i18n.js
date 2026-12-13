// Semplycode Extension — lingua dell'interfaccia (italiano / inglese).
//
// I testi stanno in _locales/<lingua>/messages.json. chrome.i18n.getMessage
// usa sempre la lingua di Chrome, quindi per seguire la scelta fatta nella
// webapp (cookie `ui-lang`) o nel pannello carichiamo il file della lingua
// scelta e usiamo chrome.i18n.getMessage solo come ripiego.
//
// Ordine di scelta della lingua:
//   1. scelta fatta nel pannello (chrome.storage.local `language`);
//   2. cookie `ui-lang` della webapp (vale "it" o "en");
//   3. lingua di Chrome: italiano se è italiano, altrimenti inglese
//      (come fa la webapp alla prima visita).
//
// Usato da sidepanel.html (<script>) e da background.js (importScripts).

(function (g) {
  "use strict";

  const SUPPORTED = ["it", "en"];
  const KNOWN_SITES = ["https://semplycode.vercel.app", "http://localhost:3000"];

  const tables = {};
  let current = null;
  let table = null;

  function normalize(code) {
    const c = String(code || "").toLowerCase().split(/[-_]/)[0];
    return SUPPORTED.includes(c) ? c : null;
  }

  function browserLang() {
    const ui = chrome.i18n && chrome.i18n.getUILanguage ? chrome.i18n.getUILanguage() : "";
    return normalize(ui) === "it" ? "it" : "en";
  }

  /** Lingua scelta nella webapp, letta dal cookie `ui-lang` del sito configurato. */
  async function cookieLang(siteBase) {
    if (!chrome.cookies || !chrome.cookies.get) return null;
    const sites = [siteBase, ...KNOWN_SITES].filter((s, i, all) => s && all.indexOf(s) === i);
    for (const url of sites) {
      try {
        const cookie = await chrome.cookies.get({ url, name: "ui-lang" });
        const lang = normalize(cookie && cookie.value);
        if (lang) return lang;
      } catch (_) {
        // URL non coperto dai permessi host: si passa al successivo.
      }
    }
    return null;
  }

  async function resolveLang(siteBase) {
    try {
      const { language } = await chrome.storage.local.get("language");
      const chosen = normalize(language);
      if (chosen) return chosen;
    } catch (_) {}
    return (await cookieLang(siteBase)) || browserLang();
  }

  async function loadTable(lang) {
    if (tables[lang]) return tables[lang];
    try {
      const res = await fetch(chrome.runtime.getURL(`_locales/${lang}/messages.json`));
      tables[lang] = await res.json();
    } catch (e) {
      console.warn("[Semplycode] Impossibile caricare i testi per", lang, e);
      tables[lang] = null;
    }
    return tables[lang];
  }

  async function setLang(lang) {
    current = normalize(lang) || browserLang();
    table = await loadTable(current);
    return current;
  }

  /** Stesse regole di chrome.i18n: segnaposti $NOME$ e sostituzioni $1…$9. */
  function format(entry, subs) {
    const list = subs == null ? [] : Array.isArray(subs) ? subs : [subs];
    const placeholders = entry.placeholders || {};
    const expanded = entry.message.replace(/\$([A-Za-z0-9_@]+)\$/g, (whole, name) => {
      const ph = placeholders[name.toLowerCase()];
      return ph ? ph.content : whole;
    });
    return expanded.replace(/\$\$|\$(\d)/g, (whole, n) => {
      if (whole === "$$") return "$";
      const value = list[Number(n) - 1];
      return value == null ? "" : String(value);
    });
  }

  function t(key, subs) {
    const entry = table && table[key];
    if (entry && typeof entry.message === "string") return format(entry, subs);
    const fallback = chrome.i18n && chrome.i18n.getMessage ? chrome.i18n.getMessage(key, subs) : "";
    return fallback || key;
  }

  /** Riempie gli elementi con data-i18n (testo) e data-i18n-placeholder/-title/-aria-label. */
  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    const attrs = [
      ["i18nPlaceholder", "placeholder"],
      ["i18nTitle", "title"],
      ["i18nAriaLabel", "aria-label"],
    ];
    for (const [dataKey, attr] of attrs) {
      const selector = `[data-${dataKey.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}]`;
      scope.querySelectorAll(selector).forEach((el) => {
        el.setAttribute(attr, t(el.dataset[dataKey]));
      });
    }
  }

  g.SemplycodeI18n = {
    SUPPORTED,
    KNOWN_SITES,
    normalize,
    browserLang,
    cookieLang,
    resolveLang,
    setLang,
    t,
    apply,
    get lang() {
      return current;
    },
  };
})(typeof self !== "undefined" ? self : window);
