'use client';

import React from 'react';
import { AlertTriangle, Bookmark, Copy, FileCode, Share2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

// Limiti reali: src/lib/planLimits.ts. Se cambiano là, aggiorna qui.
const COPY = {
  it: {
    title: 'Cosa fa per te',
    subtitle: 'Trova gli errori, te li spiega e ti lascia il codice pronto da usare.',
    b1Title: 'Un report che segui riga per riga',
    b1Text:
      "Ogni analisi ha tre parti: gli errori con la riga, la spiegazione di causa ed effetto, il codice corretto. Se aggiungi lo stack trace, l'errore viene collegato alle tue righe.",
    b1File: 'report.md',
    b1Errors: 'Errori trovati',
    b1ErrorLine: 'riga 3',
    b1ErrorText: 'il ciclo legge un elemento oltre la fine dell’array',
    b1Why: 'Spiegazione',
    b1WhyText: 'Gli indici vanno da 0 a length - 1: all’ultimo giro il valore è undefined.',
    b1Fix: 'Codice corretto',
    b2Title: 'Incolla, trascina o importa',
    b2Text: 'Funziona con un frammento incollato, con i tuoi file o con un file da GitHub. Il linguaggio viene riconosciuto da solo.',
    b2Plans: [
      ['Free', '1 file, fino a 10.000 caratteri'],
      ['Starter', '3 file e import da GitHub'],
      ['Pro', '5 file, ZIP, fino a 80.000 caratteri per file'],
    ],
    b2Drop: 'Trascina qui i file',
    b3Title: 'Scegli quanto deve intervenire',
    b3Text:
      'Correzione sistema solo gli errori e lascia il resto com’è. Revisione guarda anche nomi, duplicazioni, prestazioni e sicurezza. Creazione scrive codice nuovo dalla tua richiesta.',
    b3Modes: ['Correzione', 'Revisione', 'Creazione'],
    b3ModesLabel: 'Modalità',
    b3Actions: 'Poi copi il codice, lo condividi con un link o lo salvi nel cassetto per ripassarlo.',
    copy: 'Copia',
    share: 'Condividi',
    save: 'Salva',
  },
  en: {
    title: 'What it does for you',
    subtitle: 'It finds the errors, explains them and leaves you code ready to use.',
    b1Title: 'A report you can follow line by line',
    b1Text:
      'Every analysis has three parts: the errors with their line, the cause-and-effect explanation, the corrected code. Add a stack trace and the error is mapped to your lines.',
    b1File: 'report.md',
    b1Errors: 'Errors found',
    b1ErrorLine: 'line 3',
    b1ErrorText: 'the loop reads one element past the end of the array',
    b1Why: 'Explanation',
    b1WhyText: 'Indexes go from 0 to length - 1: on the last pass the value is undefined.',
    b1Fix: 'Corrected code',
    b2Title: 'Paste, drop or import',
    b2Text: 'It works with a pasted snippet, your own files or a file from GitHub. The language is detected for you.',
    b2Plans: [
      ['Free', '1 file, up to 10,000 characters'],
      ['Starter', '3 files and GitHub import'],
      ['Pro', '5 files, ZIP, up to 80,000 characters per file'],
    ],
    b2Drop: 'Drop your files here',
    b3Title: 'Choose how much it should change',
    b3Text:
      'Correction fixes errors only and leaves the rest as it is. Revision also checks naming, duplication, performance and security. Creation writes new code from your request.',
    b3Modes: ['Correction', 'Revision', 'Creation'],
    b3ModesLabel: 'Mode',
    b3Actions: 'Then copy the code, share it with a link or save it to your drawer to review later.',
    copy: 'Copy',
    share: 'Share',
    save: 'Save',
  },
};

const row = 'grid items-center gap-8 border-t border-rule py-12 md:py-16 lg:grid-cols-2 lg:gap-16';
const h3 = 'mb-3 text-xl font-semibold text-ink sm:text-2xl';
const body = 'text-[15px] leading-relaxed text-ink-2 sm:text-base';
const panel = 'overflow-hidden rounded-xl border border-rule bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.05)]';

const Features = () => {
  const { language } = useLanguage();
  const t = COPY[language === 'en' ? 'en' : 'it'];

  return (
    <section id="funzionalita" className="scroll-mt-16 bg-raised py-20 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-4 max-w-2xl md:mb-8">
          <h2 className="mb-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            {t.title}
          </h2>
          <p className="text-base leading-relaxed text-ink-2 sm:text-lg">{t.subtitle}</p>
        </div>

        {/* 1. Report */}
        <div className={row}>
          <div>
            <h3 className={h3}>{t.b1Title}</h3>
            <p className={body}>{t.b1Text}</p>
          </div>
          <div className={panel}>
            <div className="border-b border-rule bg-raised px-4 py-2.5 font-mono text-xs text-ink-2">{t.b1File}</div>
            <div className="space-y-4 p-4 text-sm">
              <div className="border-l-2 border-red-500 pl-3">
                <p className="mb-1 flex items-center gap-1.5 font-medium text-ink">
                  <AlertTriangle size={14} strokeWidth={1.75} className="text-red-500" /> {t.b1Errors}
                </p>
                <p className="text-ink-2">
                  <span className="mr-1.5 rounded bg-red-500/10 px-1.5 py-0.5 font-mono text-xs text-red-600 dark:text-red-400">
                    {t.b1ErrorLine}
                  </span>
                  {t.b1ErrorText}
                </p>
              </div>
              <div className="border-l-2 border-amber-500 pl-3">
                <p className="mb-1 font-medium text-ink">{t.b1Why}</p>
                <p className="text-ink-2">{t.b1WhyText}</p>
              </div>
              <div>
                <p className="mb-1.5 font-medium text-ink">{t.b1Fix}</p>
                <pre className="overflow-hidden rounded-lg bg-[#0f172a] font-mono text-xs leading-[1.7]">
                  <span className="block border-l-[3px] border-red-400 bg-red-500/10 px-3 py-1 text-red-200">
                    <span className="mr-2 select-none text-red-400">−</span>for (i = 0; i &lt;= len; i++)
                  </span>
                  <span className="block border-l-[3px] border-emerald-400 bg-emerald-500/10 px-3 py-1 text-emerald-200">
                    <span className="mr-2 select-none text-emerald-400">+</span>for (i = 0; i &lt; len; i++)
                  </span>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Caricamento */}
        <div className={row}>
          <div className="lg:order-2">
            <h3 className={h3}>{t.b2Title}</h3>
            <p className={`${body} mb-6`}>{t.b2Text}</p>
            <dl className="divide-y divide-rule border-y border-rule text-sm">
              {t.b2Plans.map(([plan, limit]) => (
                <div key={plan} className="flex gap-4 py-2.5">
                  <dt className="w-16 shrink-0 font-medium text-ink">{plan}</dt>
                  <dd className="text-ink-2">{limit}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={`${panel} lg:order-1`}>
            <div className="m-4 rounded-lg border border-dashed border-rule-strong px-4 py-6 text-center text-sm text-muted">
              {t.b2Drop}
            </div>
            <ul className="divide-y divide-rule border-t border-rule">
              {[
                ['app.ts', 'TypeScript'],
                ['utils.py', 'Python'],
                ['query.sql', 'SQL'],
              ].map(([name, lang]) => (
                <li key={name} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                  <FileCode size={16} strokeWidth={1.5} className="text-muted" />
                  <span className="font-mono text-ink">{name}</span>
                  <span className="ml-auto text-xs text-muted">{lang}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Modalità e azioni */}
        <div className={row}>
          <div>
            <h3 className={h3}>{t.b3Title}</h3>
            <p className={`${body} mb-4`}>{t.b3Text}</p>
            <p className={body}>{t.b3Actions}</p>
          </div>
          <div className={`${panel} p-4`}>
            <p className="mb-2 text-xs text-muted">{t.b3ModesLabel}</p>
            <div className="mb-5 inline-flex rounded-lg border border-rule bg-raised p-1 text-sm">
              {t.b3Modes.map((m, i) => (
                <span
                  key={m}
                  className={`rounded-md px-3 py-1.5 ${i === 0 ? 'bg-surface font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]' : 'text-ink-2'}`}
                >
                  {m}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                [Copy, t.copy],
                [Share2, t.share],
                [Bookmark, t.save],
              ].map(([Icon, label]) => {
                const I = Icon as typeof Copy;
                return (
                  <span
                    key={label as string}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rule px-3 text-sm text-ink"
                  >
                    <I size={15} strokeWidth={1.5} className="text-muted" /> {label as string}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
