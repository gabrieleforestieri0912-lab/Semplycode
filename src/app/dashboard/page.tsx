'use client';

import Link from 'next/link';
import useSWR from 'swr';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import type { Insights, Mode, ThemeId } from '@/lib/insights';

type DashboardData = Insights & {
  truncated: boolean;
  notes: { total: number; due: number; byBox: number[] };
  credits: { plan: string; used: number; limit: number | null };
  user: { firstName: string; email: string };
};

const fetcher = async (url: string) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
};

// ─── Testi ─────────────────────────────────────────────────────

const THEMES: Record<ThemeId, { it: [string, string]; en: [string, string] }> = {
  bounds: { it: ['Indici e limiti', 'Nei cicli usa < length, non <=.'], en: ['Indexes and bounds', 'In loops use < length, not <=.'] },
  nullish: { it: ['Valori null o vuoti', 'Controlla null, undefined e liste vuote prima di usarli.'], en: ['Null or empty values', 'Check for null, undefined and empty lists before using them.'] },
  types: { it: ['Tipi e conversioni', 'Converti input e stringhe in modo esplicito prima dei calcoli.'], en: ['Types and conversions', 'Convert inputs and strings explicitly before doing math.'] },
  async: { it: ['Codice asincrono', 'Ogni promise va attesa con await o gestita.'], en: ['Async code', 'Every promise needs an await or a handler.'] },
  security: { it: ['Sicurezza', "Non inserire mai l'input dell'utente in query o HTML senza parametri."], en: ['Security', 'Never put user input into queries or HTML without parameters.'] },
  errors: { it: ['Gestione degli errori', 'Gestisci gli errori dove possono succedere.'], en: ['Error handling', 'Handle errors where they can happen.'] },
  logic: { it: ['Condizioni e logica', 'Rileggi i confronti: == e ===, && e ||, condizioni invertite.'], en: ['Conditions and logic', 'Reread comparisons: == vs ===, && vs ||, inverted conditions.'] },
  syntax: { it: ['Sintassi', "Un linter nell'editor li trova prima dell'analisi."], en: ['Syntax', 'A linter in your editor catches these before the analysis.'] },
  performance: { it: ['Prestazioni', 'Evita cicli annidati e copie inutili di liste.'], en: ['Performance', 'Avoid nested loops and needless list copies.'] },
  resources: { it: ['Risorse non chiuse', 'Chiudi file e connessioni anche in caso di errore.'], en: ['Unclosed resources', 'Close files and connections even when an error happens.'] },
  style: { it: ['Leggibilità e nomi', 'Nomi descrittivi e niente codice duplicato.'], en: ['Readability and naming', 'Descriptive names and no duplicated code.'] },
  other: { it: ['Altro', ''], en: ['Other', ''] },
};

const MODES: Record<Mode, { it: string; en: string }> = {
  correction: { it: 'Correzione', en: 'Correction' },
  revision: { it: 'Revisione', en: 'Revision' },
  creation: { it: 'Creazione', en: 'Creation' },
};

const COPY = {
  it: {
    title: 'Dashboard',
    basedOn: (n: number) => `Dati da ${n} ${n === 1 ? 'chat' : 'chat'}`,
    truncated: ' (le 500 più recenti)',
    newAnalysis: 'Nuova analisi',
    analyses: 'Analisi',
    inChats: (n: number) => `in ${n} chat`,
    errorsPer: 'Errori per analisi',
    thisMonth: 'questo mese',
    vsLast: (d: string) => `${d} rispetto al mese scorso`,
    noCompare: 'nessun dato del mese scorso',
    lines: 'Righe analizzate',
    followUps: (n: number) => `${n} domande di approfondimento`,
    streak: 'Giorni di fila',
    record: (n: number) => `record ${n} ${n === 1 ? 'giorno' : 'giorni'}`,
    activity: 'Attività',
    activitySub: "Analisi al giorno nell'ultimo anno",
    less: 'Meno',
    more: 'Più',
    peak: (a: string, b: string) => `Lavori di più tra le ${a} e le ${b}`,
    busiestDay: (d: string) => `Il giorno con più analisi è il ${d}`,
    themes: 'Gli errori che fai più spesso',
    themesEmpty: 'Nessun errore trovato finora.',
    severity: 'Gravità',
    critical: 'Critici',
    major: 'Importanti',
    minor: 'Minori',
    clean: (n: number, p: number) => `${n} analisi senza errori (${p}%)`,
    languages: 'Linguaggi',
    perAnalysis: 'errori per analisi',
    modes: 'Modalità',
    hours: 'Orari',
    drawer: 'Cassetto',
    notes: (n: number) => `${n} note salvate`,
    due: (n: number) => (n === 1 ? '1 da ripassare oggi' : `${n} da ripassare oggi`),
    mastered: (n: number) => `${n} nello scomparto più alto`,
    review: 'Ripassa',
    openDrawer: 'Apri il cassetto',
    credits: 'Crediti del mese',
    unlimited: 'Illimitati',
    seePlans: 'Vedi i piani',
    recent: 'Chat recenti',
    errorsFound: (n: number) => (n === 1 ? '1 errore' : `${n} errori`),
    openChat: 'Apri la chat',
    emptyTitle: 'Ancora nessuna analisi',
    emptyBody: 'Incolla del codice nella chat: qui vedrai che errori fai più spesso, in quali linguaggi e se stai migliorando.',
    emptyCta: 'Fai la prima analisi',
    error: 'Non è stato possibile caricare la dashboard. Riprova tra poco.',
    weekdays: ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'],
    weekdayShort: ['L', 'M', 'M', 'G', 'V', 'S', 'D'],
  },
  en: {
    title: 'Dashboard',
    basedOn: (n: number) => `Data from ${n} ${n === 1 ? 'chat' : 'chats'}`,
    truncated: ' (the latest 500)',
    newAnalysis: 'New analysis',
    analyses: 'Analyses',
    inChats: (n: number) => `in ${n} ${n === 1 ? 'chat' : 'chats'}`,
    errorsPer: 'Errors per analysis',
    thisMonth: 'this month',
    vsLast: (d: string) => `${d} vs last month`,
    noCompare: 'no data from last month',
    lines: 'Lines analyzed',
    followUps: (n: number) => `${n} follow-up questions`,
    streak: 'Day streak',
    record: (n: number) => `best ${n} ${n === 1 ? 'day' : 'days'}`,
    activity: 'Activity',
    activitySub: 'Analyses per day over the last year',
    less: 'Less',
    more: 'More',
    peak: (a: string, b: string) => `You work most between ${a} and ${b}`,
    busiestDay: (d: string) => `Your busiest day is ${d}`,
    themes: 'Your most common errors',
    themesEmpty: 'No errors found so far.',
    severity: 'Severity',
    critical: 'Critical',
    major: 'Major',
    minor: 'Minor',
    clean: (n: number, p: number) => `${n} analyses with no errors (${p}%)`,
    languages: 'Languages',
    perAnalysis: 'errors per analysis',
    modes: 'Modes',
    hours: 'Hours',
    drawer: 'Drawer',
    notes: (n: number) => `${n} saved notes`,
    due: (n: number) => `${n} due for review today`,
    mastered: (n: number) => `${n} in the top box`,
    review: 'Review',
    openDrawer: 'Open the drawer',
    credits: 'Credits this month',
    unlimited: 'Unlimited',
    seePlans: 'See plans',
    recent: 'Recent chats',
    errorsFound: (n: number) => (n === 1 ? '1 error' : `${n} errors`),
    openChat: 'Open the chat',
    emptyTitle: 'No analyses yet',
    emptyBody: "Paste some code in the chat: you'll see which errors you make most often, in which languages, and whether you're improving.",
    emptyCta: 'Run your first analysis',
    error: "The dashboard couldn't be loaded. Try again shortly.",
    weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    weekdayShort: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  },
};

const LANG_LABEL: Record<string, string> = {
  javascript: 'JavaScript', typescript: 'TypeScript', python: 'Python', java: 'Java', go: 'Go', rust: 'Rust',
  php: 'PHP', sql: 'SQL', css: 'CSS', html: 'HTML', markup: 'HTML', json: 'JSON', cpp: 'C++', c: 'C',
  csharp: 'C#', kotlin: 'Kotlin', swift: 'Swift', ruby: 'Ruby', shell: 'Shell', bash: 'Bash', jsx: 'JSX', tsx: 'TSX',
};
const langLabel = (l: string) => LANG_LABEL[l] ?? (l ? l[0].toUpperCase() + l.slice(1) : '—');

// ─── Pezzi ─────────────────────────────────────────────────────

const card = 'rounded-xl border border-rule bg-surface p-5';
const h2 = 'text-sm font-medium text-ink';

function Stat({ label, value, sub, subTone }: { label: string; value: string; sub: string; subTone?: 'good' | 'bad' }) {
  const tone = subTone === 'good' ? 'text-brand-ink' : subTone === 'bad' ? 'text-red-600 dark:text-red-400' : 'text-muted';
  return (
    <div className={card}>
      <p className="mb-2 text-sm text-ink-2">{label}</p>
      <p className="text-3xl font-semibold leading-none tracking-[-0.02em] tabular-nums text-ink">{value}</p>
      <p className={`mt-2 text-sm ${tone}`}>{sub}</p>
    </div>
  );
}

function Bar({ value, max, tone = 'brand' }: { value: number; max: number; tone?: 'brand' | 'muted' }) {
  const pct = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-raised">
      <div className={`h-full rounded-full ${tone === 'brand' ? 'bg-brand' : 'bg-rule-strong'}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Calendario dell'attività: colonne = settimane, righe = giorni (lunedì in alto). */
function Heatmap({ days, lang }: { days: { date: string; count: number }[]; lang: 'it' | 'en' }) {
  const t = COPY[lang];
  const max = Math.max(1, ...days.map((d) => d.count));
  // Allinea la prima colonna al lunedì.
  const first = new Date(`${days[0]?.date ?? '2026-01-05'}T12:00:00Z`);
  const lead = (first.getUTCDay() + 6) % 7;
  const cells: ({ date: string; count: number } | null)[] = [...Array(lead).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);
  const level = (c: number) => (c === 0 ? 0 : Math.min(4, Math.ceil((c / max) * 4)));
  const fill = ['bg-raised', 'bg-brand/25', 'bg-brand/50', 'bg-brand/75', 'bg-brand'];
  const fmt = (d: string, opts: Intl.DateTimeFormatOptions) =>
    new Date(`${d}T12:00:00Z`).toLocaleDateString(lang === 'en' ? 'en-GB' : 'it-IT', { ...opts, timeZone: 'UTC' });

  // Etichetta del mese sopra la prima settimana in cui il mese cambia.
  const months: { col: number; label: string }[] = [];
  let lastMonth = '';
  for (let w = 0; w < weeks; w++) {
    const cell = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!cell) continue;
    const m = cell.date.slice(0, 7);
    if (m !== lastMonth) {
      months.push({ col: w, label: fmt(cell.date, { month: 'short' }) });
      lastMonth = m;
    }
  }

  return (
    <div>
      <div className="overflow-x-auto pb-1">
        <div className="grid min-w-[640px] gap-x-2" style={{ gridTemplateColumns: 'auto 1fr' }}>
          <span />
          <div className="relative mb-1 h-4 text-[11px] text-muted">
            {months.map((m) => (
              <span key={m.col} className="absolute" style={{ left: `${(m.col / weeks) * 100}%` }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="grid grid-rows-7 gap-[3px] text-[10px] text-muted">
            {t.weekdayShort.map((d, i) => (
              <span key={i} className={`flex items-center ${i % 2 ? '' : 'invisible'}`}>{d}</span>
            ))}
          </div>
          <div
            className="grid grid-flow-col grid-rows-7 gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          >
            {cells.map((cell, i) =>
              cell ? (
                <span
                  key={cell.date}
                  title={`${fmt(cell.date, { day: 'numeric', month: 'short' })}: ${cell.count}`}
                  className={`aspect-square w-full max-w-[18px] rounded-[3px] ${fill[level(cell.count)]}`}
                />
              ) : (
                <span key={`e${i}`} className="aspect-square w-full max-w-[18px]" />
              ),
            )}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-muted">
        {t.less}
        {fill.map((f) => (
          <span key={f} className={`h-[11px] w-[11px] rounded-[3px] ${f}`} />
        ))}
        {t.more}
      </div>
    </div>
  );
}

function peakWindow(hours: number[]): [number, number] | null {
  if (!hours.some((h) => h > 0)) return null;
  let best = 0;
  let start = 0;
  for (let i = 0; i < 24; i++) {
    const sum = hours[i] + hours[(i + 1) % 24] + hours[(i + 2) % 24];
    if (sum > best) {
      best = sum;
      start = i;
    }
  }
  return [start, (start + 3) % 24];
}

// ─── Pagina ────────────────────────────────────────────────────

export default function DashboardPage() {
  const { language } = useLanguage();
  const lang = language === 'en' ? 'en' : 'it';
  const t = COPY[lang];
  const tz = typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '';
  const { data, error, isLoading } = useSWR<DashboardData>(`/api/dashboard/insights?tz=${encodeURIComponent(tz)}`, fetcher, {
    revalidateOnFocus: false,
  });
  const nf = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'it-IT', { maximumFractionDigits: 1 });
  const month = new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : 'it-IT', { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-[-0.02em] text-ink">{t.title}</h1>
            <p className="mt-1 text-sm text-ink-2">
              <span className="capitalize">{month}</span>
              {data && (
                <>
                  {' — '}
                  {t.basedOn(data.totals.chats)}
                  {data.truncated && t.truncated}
                </>
              )}
            </p>
          </div>
          <Link
            href="/chat"
            className="inline-flex h-10 items-center justify-center self-start rounded-lg bg-brand px-4 text-sm font-medium text-on-brand hover:opacity-90 transition-opacity sm:self-auto"
          >
            {t.newAnalysis}
          </Link>
        </header>

        {error && <p className="rounded-xl border border-rule bg-surface p-5 text-ink-2">{t.error}</p>}

        {isLoading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="h-[116px] rounded-xl border border-rule bg-raised" />
            ))}
            <div className="h-[220px] rounded-xl border border-rule bg-raised sm:col-span-2 lg:col-span-4" />
          </div>
        )}

        {data && data.totals.analyses === 0 && (
          <div className="rounded-xl border border-rule bg-surface p-8 text-center sm:p-12">
            <h2 className="mb-2 text-xl font-semibold text-ink">{t.emptyTitle}</h2>
            <p className="mx-auto mb-6 max-w-md text-ink-2">{t.emptyBody}</p>
            <Link
              href="/chat"
              className="inline-flex h-11 items-center rounded-lg bg-brand px-5 text-sm font-medium text-on-brand hover:opacity-90 transition-opacity"
            >
              {t.emptyCta}
            </Link>
          </div>
        )}

        {data && data.totals.analyses > 0 && <Dashboard data={data} lang={lang} nf={nf} />}
      </main>
      <Footer />
    </div>
  );
}

function Dashboard({ data, lang, nf }: { data: DashboardData; lang: 'it' | 'en'; nf: Intl.NumberFormat }) {
  const t = COPY[lang];
  const { totals, errors } = data;

  // Errori per analisi: meno è meglio.
  const thisM = errors.perAnalysisThisMonth;
  const lastM = errors.perAnalysisLastMonth;
  let errSub = t.noCompare;
  let errTone: 'good' | 'bad' | undefined;
  if (thisM !== null && lastM !== null) {
    const d = Math.round((thisM - lastM) * 10) / 10;
    errSub = t.vsLast(`${d > 0 ? '+' : d < 0 ? '−' : '±'}${nf.format(Math.abs(d))}`);
    errTone = d < 0 ? 'good' : d > 0 ? 'bad' : undefined;
  }

  const peak = peakWindow(data.hours);
  const busiest = data.weekdays.some((w) => w > 0) ? data.weekdays.indexOf(Math.max(...data.weekdays)) : -1;
  const themes = data.themes.filter((x) => x.id !== 'other').slice(0, 5);
  const maxTheme = Math.max(1, ...themes.map((x) => x.count));
  const sevTotal = errors.critical + errors.major + errors.minor;
  const cleanPct = totals.analyses ? Math.round((errors.cleanAnalyses / totals.analyses) * 100) : 0;
  const maxLang = Math.max(1, ...data.languages.map((l) => l.analyses));
  const modeTotal = data.modes.correction + data.modes.revision + data.modes.creation;
  const maxHour = Math.max(1, ...data.hours);
  const pad = (h: number) => `${String(h).padStart(2, '0')}:00`;
  const dateFmt = (d: string) =>
    new Date(d).toLocaleDateString(lang === 'en' ? 'en-GB' : 'it-IT', { day: 'numeric', month: 'short' });

  return (
    <div className="space-y-4">
      {/* Numeri chiave */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={t.analyses} value={nf.format(totals.analyses)} sub={t.inChats(totals.chats)} />
        <Stat
          label={`${t.errorsPer}, ${t.thisMonth}`}
          value={thisM === null ? '—' : nf.format(thisM)}
          sub={errSub}
          subTone={errTone}
        />
        <Stat label={t.lines} value={nf.format(totals.linesAnalyzed)} sub={t.followUps(totals.followUps)} />
        <Stat label={t.streak} value={nf.format(totals.currentStreak)} sub={t.record(totals.longestStreak)} />
      </div>

      {/* Grafico principale: attività */}
      <section className={card}>
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className={h2}>{t.activity}</h2>
            <p className="text-sm text-muted">{t.activitySub}</p>
          </div>
          <p className="text-sm text-ink-2">
            {peak && t.peak(pad(peak[0]), pad(peak[1]))}
            {peak && busiest >= 0 && '. '}
            {busiest >= 0 && t.busiestDay(t.weekdays[busiest])}
          </p>
        </div>
        <Heatmap days={data.activity} lang={lang} />
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Errori più frequenti: la parte più utile, più larga */}
        <section className={`${card} lg:col-span-2`}>
          <h2 className={`${h2} mb-4`}>{t.themes}</h2>
          {themes.length === 0 ? (
            <p className="text-sm text-ink-2">{t.themesEmpty}</p>
          ) : (
            <ol className="space-y-4">
              {themes.map((th) => {
                const [label, tip] = THEMES[th.id][lang];
                return (
                  <li key={th.id}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-4">
                      <span className="font-medium text-ink">{label}</span>
                      <span className="font-mono text-sm tabular-nums text-ink-2">{th.count}</span>
                    </div>
                    <Bar value={th.count} max={maxTheme} />
                    {tip && <p className="mt-1.5 text-sm text-muted">{tip}</p>}
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        {/* Gravità */}
        <section className={card}>
          <h2 className={`${h2} mb-4`}>{t.severity}</h2>
          {sevTotal > 0 && (
            <div className="mb-4 flex h-2.5 overflow-hidden rounded-full bg-raised">
              <span className="bg-red-500" style={{ width: `${(errors.critical / sevTotal) * 100}%` }} />
              <span className="bg-amber-500" style={{ width: `${(errors.major / sevTotal) * 100}%` }} />
              <span className="bg-rule-strong" style={{ width: `${(errors.minor / sevTotal) * 100}%` }} />
            </div>
          )}
          <dl className="space-y-2 text-sm">
            {[
              [t.critical, errors.critical, 'bg-red-500'],
              [t.major, errors.major, 'bg-amber-500'],
              [t.minor, errors.minor, 'bg-rule-strong'],
            ].map(([label, n, dot]) => (
              <div key={label as string} className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-ink-2">
                  <span className={`h-2 w-2 rounded-full ${dot}`} />
                  {label}
                </dt>
                <dd className="font-mono tabular-nums text-ink">{n as number}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 border-t border-rule pt-3 text-sm text-ink-2">{t.clean(errors.cleanAnalyses, cleanPct)}</p>
        </section>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Linguaggi */}
        <section className={card}>
          <h2 className={`${h2} mb-4`}>{t.languages}</h2>
          <ul className="space-y-3">
            {data.languages.slice(0, 6).map((l) => (
              <li key={l.language}>
                <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-ink">{langLabel(l.language)}</span>
                  <span className="text-muted">
                    <span className="font-mono tabular-nums text-ink-2">{l.analyses}</span>,{' '}
                    <span className="font-mono tabular-nums">{nf.format(l.errors / Math.max(1, l.analyses))}</span> {t.perAnalysis}
                  </span>
                </div>
                <Bar value={l.analyses} max={maxLang} tone="muted" />
              </li>
            ))}
          </ul>
        </section>

        {/* Modalità e orari */}
        <section className={card}>
          <h2 className={`${h2} mb-4`}>{t.modes}</h2>
          <dl className="mb-6 space-y-2 text-sm">
            {(Object.keys(MODES) as Mode[]).map((m) => (
              <div key={m} className="flex items-center justify-between">
                <dt className="text-ink-2">{MODES[m][lang]}</dt>
                <dd className="font-mono tabular-nums text-ink">
                  {data.modes[m]}
                  <span className="ml-2 text-muted">{modeTotal ? Math.round((data.modes[m] / modeTotal) * 100) : 0}%</span>
                </dd>
              </div>
            ))}
          </dl>
          <h2 className={`${h2} mb-3`}>{t.hours}</h2>
          <div className="flex h-12 items-end gap-[2px]" aria-hidden="true">
            {data.hours.map((h, i) => (
              <span
                key={i}
                title={`${pad(i)}: ${h}`}
                className={`flex-1 rounded-[2px] ${peak && ((i - peak[0] + 24) % 24) < 3 ? 'bg-brand' : 'bg-rule-strong'}`}
                style={{ height: `${Math.max(4, (h / maxHour) * 100)}%` }}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
            <span>00</span>
            <span>06</span>
            <span>12</span>
            <span>18</span>
            <span>23</span>
          </div>
        </section>

        {/* Cassetto e crediti */}
        <section className={`${card} md:col-span-2 lg:col-span-1`}>
          <h2 className={`${h2} mb-2`}>{t.drawer}</h2>
          <p className="text-sm text-ink-2">{t.notes(data.notes.total)}</p>
          {data.notes.total > 0 && (
            <>
              <p className={`text-sm ${data.notes.due > 0 ? 'font-medium text-ink' : 'text-muted'}`}>{t.due(data.notes.due)}</p>
              <p className="text-sm text-muted">{t.mastered(data.notes.byBox[4] ?? 0)}</p>
            </>
          )}
          <Link
            href="/notes"
            className="mt-3 inline-flex h-9 items-center rounded-lg border border-rule-strong px-3 text-sm font-medium text-ink hover:bg-raised transition-colors"
          >
            {data.notes.due > 0 ? t.review : t.openDrawer}
          </Link>

          <div className="mt-6 border-t border-rule pt-4">
            <h2 className={`${h2} mb-2`}>{t.credits}</h2>
            {data.credits.limit === null ? (
              <p className="text-sm text-ink-2">{t.unlimited}</p>
            ) : (
              <>
                <p className="mb-2 font-mono text-sm tabular-nums text-ink">
                  {nf.format(data.credits.used)} / {nf.format(data.credits.limit)}
                </p>
                <Bar value={data.credits.used} max={data.credits.limit} />
                <Link href="/pricing" className="mt-2 inline-block text-sm text-brand-ink underline decoration-brand-rule underline-offset-4 hover:decoration-current">
                  {t.seePlans}
                </Link>
              </>
            )}
          </div>
        </section>
      </div>

      {/* Chat recenti */}
      <section className={card}>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className={h2}>{t.recent}</h2>
          <Link href="/chat" className="text-sm text-brand-ink hover:underline underline-offset-4">
            {t.openChat}
          </Link>
        </div>
        <ul className="divide-y divide-rule">
          {data.recent.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="min-w-0 truncate text-ink">{c.title || '—'}</span>
              <span className="flex shrink-0 items-center gap-4 text-muted">
                {c.language && <span>{langLabel(c.language)}</span>}
                {c.analyses > 0 && <span className="tabular-nums">{t.errorsFound(c.errors)}</span>}
                <span className="w-16 text-right tabular-nums">{dateFmt(c.updatedAt)}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
