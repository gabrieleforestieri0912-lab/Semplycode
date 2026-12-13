"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSupabaseSession } from "@/lib/auth";
import { useLanguage } from "@/context/LanguageContext";
import { AlertTriangle } from "lucide-react";
import HeroCodeBackground from "./HeroCodeBackground";

const COPY = {
  it: {
    titleA: "Smetti di combattere con il codice.",
    titleB: "Inizia a capirlo.",
    subtitle:
      "Incolla il codice: Semplycode trova gli errori, ti dice in che riga sono e perché succedono, e propone la correzione. In italiano, in più di 20 linguaggi.",
    ctaPrimary: "Prova gratis",
    ctaSecondary: "Vedi come funziona",
    proof: "Piano gratuito con 30 crediti al mese, circa 6 analisi",
    file: "calcolaTotale.js",
    arr: "carrello",
    total: "totale",
    price: "prezzo",
    fn: "calcolaTotale",
    bugTitle: "Perché è un bug",
    bugTextA: "La condizione",
    bugTextB: "fa leggere",
    bugTextC: "che è",
    bugTextD: ". Alla riga 4",
    bugTextE: "genera un",
    bugTextF: "e il totale non viene calcolato",
    fixTitle: "Correzione",
    fixNoteA: "Sostituisci",
    fixNoteB: "con",
    fixNoteC: ": l'indice resta tra 0 e length - 1.",
    caption: "Esempio di analisi: errore con la riga, causa e correzione",
  },
  en: {
    titleA: "Stop fighting your code.",
    titleB: "Start understanding it.",
    subtitle:
      "Paste your code: Semplycode finds the errors, tells you which line they're on and why they happen, and suggests the fix. In plain language, across 20+ programming languages.",
    ctaPrimary: "Try it free",
    ctaSecondary: "See how it works",
    proof: "Free plan with 30 credits a month, about 6 analyses",
    file: "calculateTotal.js",
    arr: "cart",
    total: "total",
    price: "price",
    fn: "calculateTotal",
    bugTitle: "Why it's a bug",
    bugTextA: "The",
    bugTextB: "condition reads",
    bugTextC: "which is",
    bugTextD: ". At line 4,",
    bugTextE: "throws a",
    bugTextF: "and the total is never computed",
    fixTitle: "Fix",
    fixNoteA: "Replace",
    fixNoteB: "with",
    fixNoteC: ": the index stays between 0 and length - 1.",
    caption: "Analysis example: error with its line, cause and fix",
  },
};

const chip = "px-1.5 py-0.5 rounded border border-rule bg-surface font-mono text-[12px] text-ink";
const lineNo = "mr-3 inline-block w-6 select-none text-right text-slate-500";

const Hero = () => {
  const { status } = useSupabaseSession();
  const { language } = useLanguage();
  const t = COPY[language === "en" ? "en" : "it"];

  // Una sola entrata al caricamento: il contenuto sale di poco e appare.
  // Con "riduci movimento" attivo, MotionConfig (layout) toglie lo spostamento.
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const goToApp = () => {
    window.location.href = status === "authenticated" ? "/chat" : "/login";
  };

  return (
    <section className="relative overflow-hidden bg-page pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-28">
      {/* File di codice veri ai lati del titolo (decorativo, aria-hidden) */}
      <HeroCodeBackground />

      <div className="container relative z-10 mx-auto max-w-5xl 2xl:max-w-6xl">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-0">
          <motion.h1
            {...enter(0)}
            className="mb-6 text-[clamp(2.25rem,5.2vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink text-balance"
          >
            {t.titleA}
            <br />
            {t.titleB}
          </motion.h1>

          <motion.p
            {...enter(0.06)}
            className="mx-auto mb-10 max-w-[36rem] text-base leading-relaxed text-ink-2 sm:text-lg"
          >
            {t.subtitle}
          </motion.p>

          <motion.div {...enter(0.12)} className="flex flex-col items-center justify-center gap-3 xs:flex-row">
            <button
              type="button"
              onClick={goToApp}
              className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-brand px-6 text-base font-medium text-on-brand hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] xs:w-auto"
            >
              {t.ctaPrimary}
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById("come-funziona")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-rule-strong bg-surface px-6 text-base font-medium text-ink hover:bg-raised transition-colors xs:w-auto"
            >
              {t.ctaSecondary}
            </button>
          </motion.div>

          <motion.p {...enter(0.18)} className="mt-6 text-sm text-muted">
            {t.proof}
          </motion.p>
        </div>

        {/* Esempio reale: codice con bug, riga evidenziata, spiegazione, correzione */}
        <motion.figure {...enter(0.24)} className="mx-auto mt-14 max-w-[720px] px-4 sm:mt-16 sm:px-0">
          <div className="overflow-hidden rounded-2xl border border-rule bg-surface text-left shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between border-b border-rule bg-raised px-4 py-3 sm:px-5">
              <span className="font-mono text-xs text-ink-2">{t.file}</span>
              <span className="text-xs text-muted">JavaScript</span>
            </div>

            {/* Il codice resta scuro in entrambi i temi, come nella chat */}
            <div className="overflow-x-auto bg-[#0f172a]">
              <pre className="m-0 p-4 font-mono text-[12px] leading-[1.7] sm:p-5 sm:text-[13px]">
                <code>
                  <span className={lineNo}>1</span>
                  <span className="text-slate-300">function </span>
                  <span className="text-emerald-300">{t.fn}</span>
                  <span className="text-slate-300">({t.arr}) {"{"}</span>
                  {"\n"}
                  <span className={lineNo}>2</span>
                  <span className="text-slate-300">  let {t.total} = 0;</span>
                  {"\n"}
                  <span className="-mx-4 flex items-center border-l-[3px] border-red-500 bg-red-500/15 px-4 sm:-mx-5 sm:px-5">
                    <span className="mr-3 inline-block w-6 select-none text-right text-slate-400">3</span>
                    <span className="text-slate-100">  for (let i = 0; i </span>
                    <span className="rounded bg-red-500/30 px-1 text-red-200">&lt;= {t.arr}.length</span>
                    <span className="text-slate-100">; i++) {"{"}</span>
                    <span className="ml-auto flex items-center gap-1 pl-3 font-sans text-[11px] text-red-300">
                      <AlertTriangle size={12} strokeWidth={1.75} /> bug
                    </span>
                  </span>
                  {"\n"}
                  <span className={lineNo}>4</span>
                  <span className="text-slate-300">    {t.total} += {t.arr}[i].{t.price};</span>
                  {"\n"}
                  <span className={lineNo}>5</span>
                  <span className="text-slate-300">  {"}"}</span>
                  {"\n"}
                  <span className={lineNo}>6</span>
                  <span className="text-slate-300">  return {t.total};</span>
                  {"\n"}
                  <span className={lineNo}>7</span>
                  <span className="text-slate-300">{"}"}</span>
                </code>
              </pre>
            </div>

            <div className="border-b border-rule px-4 py-4 sm:px-5">
              <p className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink">
                <AlertTriangle size={15} strokeWidth={1.75} className="text-amber-500" /> {t.bugTitle}
              </p>
              <p className="text-sm leading-relaxed text-ink-2">
                {t.bugTextA} <code className={chip}>&lt;=</code> {t.bugTextB}{" "}
                <code className={chip}>
                  {t.arr}[{t.arr}.length]
                </code>{" "}
                {t.bugTextC} <code className={chip}>undefined</code>
                {t.bugTextD} <code className={chip}>undefined.{t.price}</code> {t.bugTextE}{" "}
                <code className={chip}>TypeError</code> {t.bugTextF}.
              </p>
            </div>

            <div className="bg-raised px-4 py-4 sm:px-5">
              <p className="mb-2 text-sm font-medium text-ink">{t.fixTitle}</p>
              <pre className="overflow-hidden rounded-lg bg-[#0f172a] font-mono text-[12px] leading-[1.7] sm:text-[13px]">
                <code>
                  <span className="block border-l-[3px] border-red-400 bg-red-500/10 px-3 py-1 text-red-200 sm:px-4">
                    <span className="mr-2 select-none text-red-400">−</span>for (let i = 0; i &lt;= {t.arr}.length; i++) {"{"}
                  </span>
                  <span className="block border-l-[3px] border-emerald-400 bg-emerald-500/10 px-3 py-1 text-emerald-200 sm:px-4">
                    <span className="mr-2 select-none text-emerald-400">+</span>for (let i = 0; i &lt; {t.arr}.length; i++) {"{"}
                  </span>
                </code>
              </pre>
              <p className="mt-2.5 text-sm text-ink-2">
                {t.fixNoteA} <span className="font-mono">&lt;=</span> {t.fixNoteB} <span className="font-mono">&lt;</span>
                {t.fixNoteC}
              </p>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted">{t.caption}</figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

export default Hero;
