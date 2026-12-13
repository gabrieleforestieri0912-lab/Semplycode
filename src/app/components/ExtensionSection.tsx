"use client";

import React from "react";
import Link from "next/link";
import { MousePointerClick, PanelRight, Bookmark, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const COPY = {
  it: {
    title: "Analizza il codice dove lo trovi",
    subtitle:
      "Con l'estensione per Chrome selezioni il codice su GitHub, nella documentazione o su Stack Overflow e lo analizzi nel pannello laterale, senza copiarlo altrove.",
    perks: [
      { icon: MousePointerClick, title: "Seleziona e analizza", desc: "Tasto destro sul codice selezionato: il pannello si apre con il codice già dentro." },
      { icon: PanelRight, title: "Nel pannello laterale", desc: "Stesse modalità della webapp, accanto alla pagina che stai leggendo." },
      { icon: Bookmark, title: "Stesso cassetto", desc: "Le note salvate dall'estensione compaiono anche nella webapp." },
    ],
    status: "In arrivo sul Chrome Web Store",
    manual: "Puoi già provarla caricandola a mano:",
    manualLink: "ecco come",
    panelTitle: "Semplycode",
    panelSelected: "Codice selezionato",
    panelMode: "Correzione",
    panelAnswer: "Riga 2: manca la chiusura della parentesi. Aggiungi ) prima di ;",
  },
  en: {
    title: "Analyze code where you find it",
    subtitle:
      "With the Chrome extension you select code on GitHub, in docs or on Stack Overflow and analyze it in the side panel, without copying it anywhere.",
    perks: [
      { icon: MousePointerClick, title: "Select and analyze", desc: "Right-click the selected code: the panel opens with the code already in it." },
      { icon: PanelRight, title: "In the side panel", desc: "Same modes as the web app, next to the page you're reading." },
      { icon: Bookmark, title: "Same drawer", desc: "Notes saved from the extension also show up in the web app." },
    ],
    status: "Coming to the Chrome Web Store",
    manual: "You can already try it by loading it manually:",
    manualLink: "here's how",
    panelTitle: "Semplycode",
    panelSelected: "Selected code",
    panelMode: "Correction",
    panelAnswer: "Line 2: the closing parenthesis is missing. Add ) before ;",
  },
};

export default function ExtensionSection() {
  const { language } = useLanguage();
  const t = COPY[language === "en" ? "en" : "it"];

  return (
    <section id="estensione" className="scroll-mt-16 bg-page py-20 md:py-28">
      <div className="container mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-sm text-muted">
            <Clock size={15} strokeWidth={1.5} /> {t.status}
          </p>
          <h2 className="mb-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            {t.title}
          </h2>
          <p className="mb-8 text-base leading-relaxed text-ink-2 sm:text-lg">{t.subtitle}</p>

          <ul className="mb-8 space-y-5">
            {t.perks.map((p) => (
              <li key={p.title} className="flex gap-3">
                <p.icon size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-muted" />
                <div>
                  <p className="font-medium text-ink">{p.title}</p>
                  <p className="text-[15px] leading-relaxed text-ink-2">{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="text-sm text-ink-2">
            {t.manual}{" "}
            <Link href="/docs#estensione" className="text-brand-ink underline decoration-brand-rule underline-offset-4 hover:decoration-current">
              {t.manualLink}
            </Link>
          </p>
        </div>

        {/* Anteprima: pagina con codice selezionato e pannello laterale */}
        <div aria-hidden="true" className="overflow-hidden rounded-xl border border-rule bg-surface shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-2 border-b border-rule bg-raised px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rule-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-rule-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-rule-strong" />
            <span className="ml-3 truncate rounded-md bg-page px-3 py-1 font-mono text-xs text-muted">stackoverflow.com/questions/…</span>
          </div>
          <div className="grid grid-cols-[1fr_44%] text-sm">
            <div className="space-y-3 p-4">
              <div className="h-2.5 w-3/4 rounded bg-rule" />
              <div className="h-2.5 w-1/2 rounded bg-rule" />
              <pre className="overflow-hidden rounded-lg bg-[#0f172a] p-3 font-mono text-[11px] leading-[1.7] text-slate-300">
                <span className="block">const total = items</span>
                <span className="block rounded-sm bg-emerald-400/25 text-slate-100">{"  .reduce((a, b) => a + b, 0;"}</span>
                <span className="block">console.log(total);</span>
              </pre>
              <div className="h-2.5 w-2/3 rounded bg-rule" />
            </div>
            <div className="flex flex-col gap-3 border-l border-rule bg-raised p-3">
              <p className="text-xs font-medium text-ink">{t.panelTitle}</p>
              <div className="rounded-md border border-rule bg-surface p-2">
                <p className="mb-1 text-[11px] text-muted">{t.panelSelected}</p>
                <p className="truncate font-mono text-[11px] text-ink">.reduce((a, b) =&gt; a + b, 0;</p>
              </div>
              <span className="self-start rounded-md border border-rule bg-surface px-2 py-1 text-[11px] text-ink-2">{t.panelMode}</span>
              <p className="text-[12px] leading-relaxed text-ink-2">{t.panelAnswer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
