"use client";

import { useEffect, useId, useRef, useState } from "react";
import useSWR from "swr";
import Link from "next/link";
import { TOKENS_PER_CREDIT } from "@/lib/tokenBudget";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Barra dei crediti della chat, disegnata come la minimappa di un editor:
 * ogni riga è un'analisi. Le righe accese sono quelle che restano.
 * Un clic apre il dettaglio (crediti, analisi rimaste, azzeramento, piano).
 */

type Stats = {
  authenticated: boolean;
  plan: "guest" | "free" | "starter" | "pro" | "enterprise" | string;
  tokensUsed: number;
  tokenLimit: number | null;
  remainingTokens: number | null;
};

const fetcher = (url: string) => fetch(url).then((r) => (r.ok ? r.json() : null));

/** Crediti per un'analisi tipica (codice + risposta), come nei prezzi. */
const CREDITS_PER_ANALYSIS = 5;
/** Righe massime della minimappa: oltre, ogni riga vale più analisi. */
const MAX_LINES = 8;
/** Larghezze delle righe, ripetute: sembrano righe di codice indentate. */
const LINE_WIDTHS = [14, 10, 16, 12, 8, 15, 11, 13];

const PLAN_LABEL: Record<string, { it: string; en: string }> = {
  guest: { it: "Ospite", en: "Guest" },
  free: { it: "Free", en: "Free" },
  starter: { it: "Starter", en: "Starter" },
  pro: { it: "Pro", en: "Pro" },
  enterprise: { it: "Team", en: "Team" },
};

const COPY = {
  it: {
    credits: "crediti",
    of: "di",
    aria: (n: number) => `Crediti rimasti: ${n}. Apri il dettaglio`,
    unlimited: "Crediti illimitati",
    analyses: (n: number) => (n === 1 ? "Circa 1 analisi rimasta" : `Circa ${n} analisi rimaste`),
    perAnalysis: `Un'analisi tipica usa circa ${CREDITS_PER_ANALYSIS} crediti.`,
    resetDaily: "Si azzerano ogni 24 ore.",
    resetMonthly: (d: string) => `Si azzerano il ${d}.`,
    empty: "Hai finito i crediti.",
    signup: "Crea un account gratuito",
    upgrade: "Vedi i piani",
    detail: "Dettaglio dei crediti",
  },
  en: {
    credits: "credits",
    of: "of",
    aria: (n: number) => `Credits left: ${n}. Open details`,
    unlimited: "Unlimited credits",
    analyses: (n: number) => (n === 1 ? "About 1 analysis left" : `About ${n} analyses left`),
    perAnalysis: `A typical analysis uses about ${CREDITS_PER_ANALYSIS} credits.`,
    resetDaily: "They reset every 24 hours.",
    resetMonthly: (d: string) => `They reset on ${d}.`,
    empty: "You've run out of credits.",
    signup: "Create a free account",
    upgrade: "See plans",
    detail: "Credit details",
  },
};

/** Primo giorno del mese prossimo (UTC), come il reset in lib/tokenBudget. */
function nextMonthlyReset(lang: "it" | "en") {
  const now = new Date();
  const next = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  return next.toLocaleDateString(lang === "en" ? "en-GB" : "it-IT", { day: "numeric", month: "long", timeZone: "UTC" });
}

interface QuotaBadgeProps {
  className?: string;
}

export default function QuotaBadge({ className = "" }: QuotaBadgeProps) {
  const { language } = useLanguage();
  const lang = language === "en" ? "en" : "it";
  const t = COPY[lang];
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const { data: stats, mutate } = useSWR<Stats | null>("/api/usage/stats", fetcher, {
    revalidateOnFocus: false,
    refreshInterval: 60000,
  });

  // La chat e la demo annunciano un'analisi conclusa: aggiorna subito.
  useEffect(() => {
    const refresh = () => mutate();
    window.addEventListener("semplycode:stats:refresh", refresh);
    return () => window.removeEventListener("semplycode:stats:refresh", refresh);
  }, [mutate]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!stats) {
    // Stessa larghezza della barra: niente salti quando arrivano i dati.
    return <div className={`h-7 w-[104px] rounded-md bg-white/[0.04] ${className}`} aria-hidden="true" />;
  }

  const unlimited = stats.tokenLimit == null || stats.remainingTokens == null;
  const total = unlimited ? 0 : Math.round((stats.tokenLimit as number) / TOKENS_PER_CREDIT);
  const left = unlimited ? 0 : Math.floor((stats.remainingTokens as number) / TOKENS_PER_CREDIT);
  const ratio = unlimited || total === 0 ? 1 : left / total;
  const analysesLeft = Math.floor(left / CREDITS_PER_ANALYSIS);
  const analysesTotal = Math.max(1, Math.floor(total / CREDITS_PER_ANALYSIS));

  // Una riga per analisi se ci stanno, altrimenti righe proporzionali.
  const lines = unlimited ? MAX_LINES : Math.min(MAX_LINES, analysesTotal);
  const lit = unlimited ? lines : Math.round(ratio * lines);

  const tone = unlimited || ratio > 0.2 ? "ok" : ratio > 0 ? "low" : "empty";
  const litColor = tone === "ok" ? "#34d399" : tone === "low" ? "#fbbf24" : "#f87171";
  const planLabel = (PLAN_LABEL[stats.plan] ?? PLAN_LABEL.free)[lang];
  const nf = new Intl.NumberFormat(lang === "en" ? "en-US" : "it-IT");

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={unlimited ? t.unlimited : t.aria(left)}
        className="flex h-7 items-center gap-2 rounded-md px-2 text-xs text-gray-300 hover:bg-white/[0.06] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
      >
        {/* Minimappa: righe come codice, accese quelle che restano */}
        <span
          role="meter"
          aria-valuemin={0}
          aria-valuemax={unlimited ? 1 : total}
          aria-valuenow={unlimited ? 1 : left}
          aria-label={t.credits}
          className="flex h-[22px] flex-col justify-center gap-[2px]"
        >
          {Array.from({ length: lines }, (_, i) => (
            <span
              key={i}
              className="block h-[2px] rounded-full transition-[background-color,opacity] duration-500"
              style={{
                width: LINE_WIDTHS[i % LINE_WIDTHS.length],
                background: i < lit ? litColor : "rgba(255,255,255,0.14)",
              }}
            />
          ))}
        </span>
        <span className="font-mono tabular-nums" style={tone === "ok" ? undefined : { color: litColor }}>
          {unlimited ? "∞" : nf.format(left)}
          <span className="ml-1 font-sans text-gray-500">{t.credits}</span>
        </span>
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={t.detail}
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg border border-white/10 bg-[#11161d] p-4 text-sm text-gray-300 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        >
          <div className="mb-3 flex items-baseline justify-between">
            <span className="font-medium text-gray-100">{planLabel}</span>
            {!unlimited && (
              <span className="font-mono text-xs tabular-nums text-gray-400">
                {nf.format(left)} {t.of} {nf.format(total)}
              </span>
            )}
          </div>

          {unlimited ? (
            <p>{t.unlimited}</p>
          ) : (
            <>
              <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-[width] duration-500"
                  style={{ width: `${Math.round(ratio * 100)}%`, background: litColor }}
                />
              </div>
              <p className="mb-1 text-gray-100">{left === 0 ? t.empty : t.analyses(analysesLeft)}</p>
              <p className="mb-1 text-gray-400">{t.perAnalysis}</p>
              <p className="text-gray-400">
                {stats.plan === "guest" ? t.resetDaily : t.resetMonthly(nextMonthlyReset(lang))}
              </p>
            </>
          )}

          {stats.plan === "guest" ? (
            <Link
              href="/register"
              className="mt-4 flex h-9 items-center justify-center rounded-md bg-emerald-400 text-sm font-medium text-[#04261a] hover:bg-emerald-300 transition-colors"
            >
              {t.signup}
            </Link>
          ) : (
            !unlimited &&
            stats.plan !== "pro" &&
            tone !== "ok" && (
              <Link
                href="/pricing"
                className="mt-4 flex h-9 items-center justify-center rounded-md bg-emerald-400 text-sm font-medium text-[#04261a] hover:bg-emerald-300 transition-colors"
              >
                {t.upgrade}
              </Link>
            )
          )}
        </div>
      )}
    </div>
  );
}
