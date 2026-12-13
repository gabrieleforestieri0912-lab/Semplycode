"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

/**
 * I titoli della scheda vengono dai metadati (lato server, in italiano).
 * In inglese li sostituiamo qui. Le chiavi sono i titoli italiani esatti.
 */
const EN_TITLES: Record<string, string> = {
  "Semplycode | Correttore e Debug Codice AI in Italiano": "Semplycode | AI code checker that explains every error",
  "Guida d’uso | Semplycode": "User guide | Semplycode",
};

const IT_TITLES = Object.fromEntries(Object.entries(EN_TITLES).map(([it, en]) => [en, it]));

export default function DocumentTitle() {
  const { language } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const map = language === "en" ? EN_TITLES : IT_TITLES;
    const apply = () => {
      const next = map[document.title];
      if (next && next !== document.title) document.title = next;
    };
    apply();
    // Next aggiorna il <title> a ogni navigazione: lo ritraduciamo.
    const titleEl = document.querySelector("title");
    if (!titleEl) return;
    const observer = new MutationObserver(apply);
    observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, [language, pathname]);

  return null;
}
