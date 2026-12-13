'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

type Step = { title: string; desc: string; slug: string };

const COPY: Record<'it' | 'en', { title: string; subtitle: string; guide: string; cta: string; steps: Step[] }> = {
  it: {
    title: 'Incolla il codice, ricevi la correzione spiegata',
    subtitle: "Dall'editor, da un file o da GitHub: il report ti dice la riga, la causa e il codice corretto.",
    guide: 'Leggi la guida',
    cta: 'Prova la demo',
    steps: [
      {
        title: 'Incolla o carica',
        desc: "Incolla uno snippet nell'editor o trascina i tuoi file. Da Starter importi un file da GitHub, con Pro carichi ZIP e fino a 5 file. Se hai uno stack trace aggiungilo: il linguaggio viene riconosciuto da solo.",
        slug: 'paste-or-upload',
      },
      {
        title: "Leggi l'analisi",
        desc: 'Il report elenca gli errori con la riga, spiega perché succedono e propone il codice corretto. Correzione sistema solo gli errori; Revisione guarda anche nomi, duplicazioni e sicurezza.',
        slug: 'analysis',
      },
      {
        title: 'Applica e continua',
        desc: 'Applica la correzione al file, salvala nel cassetto per ripassarla, esportala o condividila. Poi chiedi il perché o una variante nella stessa chat.',
        slug: 'apply-and-continue',
      },
    ],
  },
  en: {
    title: 'Paste your code, get the fix explained',
    subtitle: 'From the editor, a file or GitHub: the report gives you the line, the cause and the corrected code.',
    guide: 'Read the guide',
    cta: 'Try the demo',
    steps: [
      {
        title: 'Paste or upload',
        desc: 'Paste a snippet into the editor or drop your files. From Starter you can import a file from GitHub; Pro adds ZIP files and up to 5 files. Got a stack trace? Add it: the language is detected for you.',
        slug: 'paste-or-upload',
      },
      {
        title: 'Read the analysis',
        desc: 'The report lists each error with its line, explains why it happens and suggests the corrected code. Correction fixes errors only; Revision also checks naming, duplication and security.',
        slug: 'analysis',
      },
      {
        title: 'Apply and keep going',
        desc: 'Apply the fix to the file, save it to your drawer for review, export it or share it. Then ask why, or for a variant, in the same chat.',
        slug: 'apply-and-continue',
      },
    ],
  },
};

const HowItWorks = () => {
  const { language } = useLanguage();
  const t = COPY[language === 'en' ? 'en' : 'it'];

  return (
    <section id="come-funziona" className="scroll-mt-16 bg-page py-20 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl md:mb-16">
          <h2 className="mb-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink text-balance">
            {t.title}
          </h2>
          <p className="text-base leading-relaxed text-ink-2 sm:text-lg">{t.subtitle}</p>
        </div>

        {/* I tre passi sono una sequenza: numerati come righe di codice */}
        <ol className="grid grid-cols-1 border-t border-rule md:grid-cols-3">
          {t.steps.map((step, i) => (
            <li
              key={step.slug}
              className="flex flex-col border-b border-rule py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l"
            >
              <span className="mb-5 font-mono text-sm tabular-nums text-muted">{i + 1}</span>
              <h3 className="mb-3 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mb-5 text-[15px] leading-relaxed text-ink-2">{step.desc}</p>
              <Link
                href={`/guide/${step.slug}`}
                className="mt-auto self-start rounded text-sm font-medium text-brand-ink underline decoration-brand-rule underline-offset-4 hover:decoration-current transition-colors"
              >
                {t.guide}
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <a
            href="#demo"
            className="inline-flex h-11 items-center rounded-lg border border-rule-strong bg-surface px-5 text-sm font-medium text-ink hover:bg-raised transition-colors"
          >
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
