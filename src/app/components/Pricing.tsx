/* eslint-disable @next/next/no-location-assign-relative-destination */
"use client";

import React, { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { loadStripe } from "@stripe/stripe-js";
import { useSupabaseSession } from "@/lib/auth";
import Toast, { useToast } from "./Toast";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface PlanPrice {
  /** Prezzo al mese con fatturazione mensile, in euro */
  monthly: number;
  /** Prezzo al mese con fatturazione annuale, in euro */
  annual: number;
  /** Totale fatturato all'anno, in euro */
  annualBilled: number;
}

interface Plan {
  id: "free" | "starter" | "pro" | "enterprise";
  name: string;
  /** null = su richiesta (Team, lista d'attesa) */
  price: PlanPrice | null;
  tagline: string;
  priceId?: string;
  features: string[];
  recommended?: boolean;
  isWaitlist?: boolean;
}

interface SectionTranslation {
  title: string;
  subtitle: string;
  monthlyToggle: string;
  annualToggle: string;
  annualDiscount: string;
  perMonth: string;
  billedMonthly: string;
  billedAnnually: (total: string) => string;
  freeNote: string;
  getStarted: string;
  startFree: string;
  recommended: string;
  secure: string;
  waitlistCta: string;
  waitlistPrice: string;
  waitlistSub: string;
  creditsTitle: string;
  creditsText: string;
  checkoutError: string;
  plans: Plan[];
}

// Prezzi allineati a /api/checkout (PLANS) e limiti a src/lib/planLimits.ts.
const PRICES: Record<"starter" | "pro", PlanPrice> = {
  starter: { monthly: 4.99, annual: 3.99, annualBilled: 47.88 },
  pro: { monthly: 7.99, annual: 6.39, annualBilled: 76.68 },
};
const FREE: PlanPrice = { monthly: 0, annual: 0, annualBilled: 0 };

const T: Record<"it" | "en", SectionTranslation> = {
  it: {
    title: "Prezzi",
    subtitle: "Paghi in crediti: un'analisi tipica ne usa circa 5. Il piano gratuito non chiede la carta.",
    monthlyToggle: "Mensile",
    annualToggle: "Annuale",
    annualDiscount: "−20%",
    perMonth: "/mese",
    billedMonthly: "Fatturato ogni mese",
    billedAnnually: (total) => `${total} fatturati una volta all'anno`,
    freeNote: "Per sempre, senza carta",
    getStarted: "Scegli",
    startFree: "Inizia gratis",
    recommended: "Consigliato",
    secure: "Pagamenti con Stripe. Puoi disdire quando vuoi.",
    waitlistCta: "Mettiti in lista",
    waitlistPrice: "Su richiesta",
    waitlistSub: "Lista d'attesa, nessun addebito",
    creditsTitle: "Come funzionano i crediti",
    creditsText:
      "1 credito vale 1.000 token, circa 4.000 caratteri tra codice e risposta. Un'analisi tipica ne usa circa 5, ma dipende dalla lunghezza. I crediti si azzerano all'inizio di ogni mese.",
    checkoutError: "Il pagamento non è partito. Riprova tra poco.",
    plans: [
      {
        id: "free",
        name: "Free",
        price: FREE,
        tagline: "Per provare",
        features: [
          "30 crediti al mese, circa 6 analisi",
          "Correzione e Revisione",
          "1 file per richiesta, fino a 10.000 caratteri",
          "10 chat salvate e 20 note nel cassetto",
        ],
      },
      {
        id: "starter",
        name: "Starter",
        price: PRICES.starter,
        tagline: "Per chi programma ogni settimana",
        priceId: "price_1Rx1kF9ddZe187yvStarterPlan123",
        features: [
          "1.500 crediti al mese, circa 300 analisi",
          "Fino a 3 file per richiesta e import da GitHub",
          "Esportazione in Markdown e link di condivisione",
          "50 chat salvate e 100 note",
          "Supporto via email: rispondiamo all'indirizzo del tuo account",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        price: PRICES.pro,
        tagline: "Per chi lavora su più file",
        priceId: "price_1Rx1kF9ddZe187yvProPlan123",
        recommended: true,
        features: [
          "3.000 crediti al mese, circa 600 analisi",
          "Tutte le modalità, compresa Creazione",
          "Fino a 5 file, ZIP e import da GitHub",
          "200 chat salvate e 500 note",
          "Supporto prioritario: le tue richieste si leggono per prime",
        ],
      },
      {
        id: "enterprise",
        name: "Team",
        price: null,
        tagline: "Per gruppi e classi",
        isWaitlist: true,
        features: [
          "Più posti con una sola fattura",
          "Crediti condivisi su volumi concordati",
          "Fino a 20 file per richiesta",
          "Tutte le modalità",
        ],
      },
    ],
  },
  en: {
    title: "Pricing",
    subtitle: "You pay in credits: a typical analysis uses about 5. The free plan needs no card.",
    monthlyToggle: "Monthly",
    annualToggle: "Yearly",
    annualDiscount: "−20%",
    perMonth: "/mo",
    billedMonthly: "Billed every month",
    billedAnnually: (total) => `${total} billed once a year`,
    freeNote: "Forever, no card",
    getStarted: "Choose",
    startFree: "Start free",
    recommended: "Recommended",
    secure: "Payments through Stripe. Cancel any time.",
    waitlistCta: "Join the waitlist",
    waitlistPrice: "On request",
    waitlistSub: "Waitlist, no charge",
    creditsTitle: "How credits work",
    creditsText:
      "1 credit is 1,000 tokens, about 4,000 characters of code and answer. A typical analysis uses about 5, depending on length. Credits reset at the start of each month.",
    checkoutError: "Payment didn't start. Try again shortly.",
    plans: [
      {
        id: "free",
        name: "Free",
        price: FREE,
        tagline: "To try it out",
        features: [
          "30 credits a month, about 6 analyses",
          "Correction and Revision",
          "1 file per request, up to 10,000 characters",
          "10 saved chats and 20 drawer notes",
        ],
      },
      {
        id: "starter",
        name: "Starter",
        price: PRICES.starter,
        tagline: "For people who code every week",
        priceId: "price_1Rx1kF9ddZe187yvStarterPlan123",
        features: [
          "1,500 credits a month, about 300 analyses",
          "Up to 3 files per request and GitHub import",
          "Markdown export and share links",
          "50 saved chats and 100 notes",
          "Email support: we reply to your account address",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        price: PRICES.pro,
        tagline: "For work across several files",
        priceId: "price_1Rx1kF9ddZe187yvProPlan123",
        recommended: true,
        features: [
          "3,000 credits a month, about 600 analyses",
          "Every mode, including Creation",
          "Up to 5 files, ZIP and GitHub import",
          "200 saved chats and 500 notes",
          "Priority support: your requests are read first",
        ],
      },
      {
        id: "enterprise",
        name: "Team",
        price: null,
        tagline: "For groups and classes",
        isWaitlist: true,
        features: [
          "Several seats on one invoice",
          "Shared credits by agreed volume",
          "Up to 20 files per request",
          "Every mode",
        ],
      },
    ],
  },
};

const Pricing = () => {
  const { language } = useLanguage();
  const lang = language === "en" ? "en" : "it";
  const current = T[lang];
  const [loading, setLoading] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const { user: sessionUser } = useSupabaseSession();
  const { toast, showToast } = useToast();

  const eur = (n: number, decimals = true) =>
    new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-IE", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: decimals ? 2 : 0,
      maximumFractionDigits: 2,
    }).format(n);

  const handleCheckout = async (plan: Plan) => {
    if (plan.isWaitlist) {
      window.location.href = "/feedback?topic=team-waitlist";
      return;
    }
    if (plan.price?.monthly === 0) {
      window.location.href = "/register";
      return;
    }
    if (!sessionUser?.email) {
      window.location.href = `/login?callbackUrl=${encodeURIComponent("/pricing")}`;
      return;
    }
    try {
      setLoading(plan.id);
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: plan.priceId,
          planId: plan.id,
          interval: billingCycle === "annual" ? "year" : "month",
        }),
      });
      const { sessionId, url, error } = await response.json();
      if (error) throw new Error(error);
      if (url) {
        window.location.href = url;
      } else if (sessionId) {
        const stripe = await stripePromise;

        const { error: stripeError } = await (stripe as any).redirectToCheckout({ sessionId });
        if (stripeError) throw new Error(stripeError.message);
      }
    } catch (err) {
      console.error("Checkout failed:", err);
      showToast(current.checkoutError, "error");
    } finally {
      setLoading(null);
    }
  };

  return (
    <section id="prezzi" className="scroll-mt-16 bg-raised py-20 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="mb-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              {current.title}
            </h2>
            <p className="text-base leading-relaxed text-ink-2 sm:text-lg">{current.subtitle}</p>
          </div>

          <div role="group" aria-label={current.title} className="inline-flex shrink-0 self-start rounded-lg border border-rule bg-page p-1 text-sm md:self-auto">
            {(["monthly", "annual"] as const).map((cycle) => (
              <button
                key={cycle}
                type="button"
                onClick={() => setBillingCycle(cycle)}
                aria-pressed={billingCycle === cycle}
                className={`inline-flex h-9 items-center gap-2 rounded-md px-4 transition-colors ${
                  billingCycle === cycle
                    ? "bg-surface font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                {cycle === "monthly" ? current.monthlyToggle : current.annualToggle}
                {cycle === "annual" && <span className="font-mono text-xs text-brand-ink">{current.annualDiscount}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {current.plans.map((plan) => {
            const isLoading = loading === plan.id;
            const isFree = plan.price?.monthly === 0;
            const price = plan.price;
            const shown = price ? (billingCycle === "annual" ? price.annual : price.monthly) : null;

            return (
              <div
                key={plan.id}
                className={`flex flex-col rounded-xl border bg-surface p-6 ${
                  plan.recommended ? "border-brand shadow-[0_0_0_1px_var(--brand)]" : "border-rule"
                }`}
              >
                <div className="mb-5 flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
                  {plan.recommended && <span className="text-xs font-medium text-brand-ink">{current.recommended}</span>}
                </div>
                <p className="-mt-4 mb-5 text-sm text-muted">{plan.tagline}</p>

                <div className="mb-6 min-h-[64px]">
                  {shown === null ? (
                    <>
                      <p className="text-2xl font-semibold leading-none text-ink">{current.waitlistPrice}</p>
                      <p className="mt-2 text-sm text-muted">{current.waitlistSub}</p>
                    </>
                  ) : (
                    <>
                      <p className="flex items-baseline gap-1">
                        <span className="text-4xl font-semibold leading-none tracking-[-0.02em] tabular-nums text-ink">
                          {eur(shown, !isFree)}
                        </span>
                        {!isFree && <span className="text-sm text-muted">{current.perMonth}</span>}
                      </p>
                      <p className="mt-2 text-sm text-muted">
                        {isFree
                          ? current.freeNote
                          : billingCycle === "annual"
                            ? current.billedAnnually(eur(price!.annualBilled))
                            : current.billedMonthly}
                      </p>
                    </>
                  )}
                </div>

                <ul className="mb-6 grow space-y-2.5 border-t border-rule pt-5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug text-ink-2">
                      <Check size={16} strokeWidth={1.75} className="mt-px shrink-0 text-brand-ink" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleCheckout(plan)}
                  disabled={loading !== null}
                  className={`inline-flex h-11 w-full items-center justify-center rounded-lg text-sm font-medium transition-[opacity,background-color] disabled:cursor-not-allowed disabled:opacity-40 ${
                    plan.recommended
                      ? "bg-brand text-on-brand hover:opacity-90"
                      : "border border-rule-strong bg-surface text-ink hover:bg-raised"
                  }`}
                >
                  {isLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : plan.isWaitlist ? (
                    current.waitlistCta
                  ) : isFree ? (
                    current.startFree
                  ) : (
                    `${current.getStarted} ${plan.name}`
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 border-t border-rule pt-8 md:grid-cols-[1fr_auto] md:items-start">
          <div className="max-w-2xl">
            <h3 className="mb-1.5 text-sm font-medium text-ink">{current.creditsTitle}</h3>
            <p className="text-sm leading-relaxed text-ink-2">{current.creditsText}</p>
          </div>
          <p className="text-sm text-muted">{current.secure}</p>
        </div>
      </div>
      <Toast toast={toast} />
    </section>
  );
};

export default Pricing;
