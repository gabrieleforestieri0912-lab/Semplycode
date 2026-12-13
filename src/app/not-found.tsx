"use client";

import Link from "next/link";
import Navbar from "./components/Navbar";
import { useLanguage } from "@/context/LanguageContext";

const COPY = {
  it: {
    title: "Pagina non trovata",
    body: "La pagina che cerchi non esiste o è stata spostata.",
    home: "Torna alla home",
    docs: "Apri la guida",
  },
  en: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved.",
    home: "Back to home",
    docs: "Open the guide",
  },
};

export default function NotFound() {
  const { language } = useLanguage();
  const t = COPY[language === "en" ? "en" : "it"];

  return (
    <div className="flex min-h-screen flex-col bg-page font-sans text-ink">
      <Navbar />
      <main className="flex grow items-center justify-center px-4 pt-16">
        <div className="max-w-md text-center">
          <p className="mb-3 font-mono text-sm text-muted">404</p>
          <h1 className="mb-3 text-3xl font-semibold tracking-[-0.02em] text-ink">{t.title}</h1>
          <p className="mb-8 text-ink-2">{t.body}</p>
          <div className="flex flex-col justify-center gap-3 xs:flex-row">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-medium text-on-brand hover:opacity-90 transition-opacity"
            >
              {t.home}
            </Link>
            <Link
              href="/docs"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-rule-strong bg-surface px-5 text-sm font-medium text-ink hover:bg-raised transition-colors"
            >
              {t.docs}
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
