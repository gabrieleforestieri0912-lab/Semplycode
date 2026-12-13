"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";
import { Inline } from "./docs/Inline";
import { useLanguage } from "@/context/LanguageContext";

/** Testo con **grassetto**, `codice` e [link](href), come nella guida. */
export type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
};

export type LegalDoc = {
  title: string;
  updated: string;
  intro?: string;
  sections: LegalSection[];
};

const p = "mb-4 leading-relaxed text-ink-2 [&_strong]:font-semibold [&_strong]:text-ink";
const ul = "mb-4 list-disc space-y-2 pl-6 leading-relaxed text-ink-2 marker:text-muted [&_strong]:font-semibold [&_strong]:text-ink";

/** Pagina legale (privacy, termini) in italiano e inglese. */
export default function LegalPage({ copy }: { copy: Record<"it" | "en", LegalDoc> }) {
  const { language } = useLanguage();
  const doc = copy[language === "en" ? "en" : "it"];

  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <Navbar />
      <main className="container mx-auto max-w-3xl pb-24 pt-28 sm:pt-32">
        <h1 className="mb-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">{doc.title}</h1>
        <p className="mb-10 text-sm text-muted">{doc.updated}</p>
        {doc.intro && (
          <p className={p}>
            <Inline text={doc.intro} />
          </p>
        )}
        {doc.sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-4 mt-12 text-xl font-semibold text-ink">{section.title}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className={p}>
                <Inline text={text} />
              </p>
            ))}
            {section.list && (
              <ul className={ul}>
                {section.list.map((item) => (
                  <li key={item}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            )}
            {section.after?.map((text) => (
              <p key={text} className={p}>
                <Inline text={text} />
              </p>
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
