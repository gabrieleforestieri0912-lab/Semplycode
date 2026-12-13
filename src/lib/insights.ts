/**
 * Analisi delle sessioni di chat per la dashboard.
 *
 * Funzione pura (niente import): legge le chat salvate e ricava cosa analizza
 * l'utente, che errori fa, quando lavora e se sta migliorando. I dati vengono
 * dai messaggi così come li salva la chat:
 * - richiesta di analisi: "Analizza questo codice <lang> (<n> righe):" oppure
 *   "Analyze this <lang> code (<n> lines):";
 * - report dell'AI: sezioni "## Errori Trovati" / "## Errori Corretti" (o le
 *   versioni inglesi) con voci marcate [Critico] / [Importante] / [Minore].
 */

export type InsightMessage = { role: string; content: string; timestamp?: string };
export type InsightChat = {
  id: string;
  title?: string | null;
  language?: string | null;
  created_at: string;
  updated_at?: string | null;
  messages?: InsightMessage[] | null;
};

export type ThemeId =
  | 'bounds'
  | 'nullish'
  | 'types'
  | 'async'
  | 'security'
  | 'errors'
  | 'logic'
  | 'syntax'
  | 'performance'
  | 'resources'
  | 'style'
  | 'other';

export type Mode = 'correction' | 'revision' | 'creation';

export type Insights = {
  totals: {
    chats: number;
    analyses: number;
    followUps: number;
    linesAnalyzed: number;
    activeDays: number;
    currentStreak: number;
    longestStreak: number;
  };
  errors: {
    total: number;
    critical: number;
    major: number;
    minor: number;
    cleanAnalyses: number;
    /** Errori per analisi nel mese corrente e in quello prima (null = nessuna analisi). */
    perAnalysisThisMonth: number | null;
    perAnalysisLastMonth: number | null;
  };
  themes: { id: ThemeId; count: number }[];
  languages: { language: string; analyses: number; errors: number; lines: number }[];
  modes: Record<Mode, number>;
  /** Analisi per giorno, dal più vecchio a oggi (fuso dell'utente). */
  activity: { date: string; count: number }[];
  /** Analisi per ora del giorno (0–23, fuso dell'utente). */
  hours: number[];
  /** Analisi per giorno della settimana, lunedì = 0. */
  weekdays: number[];
  recent: { id: string; title: string; language: string; updatedAt: string; analyses: number; errors: number }[];
};

// ─── Riconoscimento ─────────────────────────────────────────────

const ANALYSIS_IT = /^Analizza questo codice\s+([^\s(]+)\s+\((\d+)\s+righe\)/i;
const ANALYSIS_EN = /^Analyze this\s+([^\s(]+)\s+code\s+\((\d+)\s+lines\)/i;

const ERROR_HEADINGS = /^#{1,4}\s*(errori\s+(trovati|corretti)|errors?\s+(found|fixed|corrected)|bugs?\s+found)\b/i;
const NO_ERRORS = /nessun errore trovato|no errors? found/i;
const SEVERITY = {
  critical: /\[(critico|critical)\]/i,
  major: /\[(importante|important|major)\]/i,
  minor: /\[(minore|minor)\]/i,
};
const CREATION = /^#{1,4}\s*(panoramica progetto|project overview)/im;
const REVISION = /^#{1,4}\s*(miglioramenti applicati|codice revisionato|improvements applied|revised (and optimized )?code)/im;

/** Temi in ordine di priorità: vince il primo che corrisponde. */
const THEMES: [ThemeId, RegExp][] = [
  ['security', /injection|\bxss\b|csrf|sanitiz|vulnerab|sicurezza|security|secret|password in chiaro|hardcoded|esposto/i],
  ['bounds', /off[- ]by[- ]one|fuori (dai |dal )?(limiti|range|intervallo)|out of (bounds|range)|<=\s*[\w.]+\.(length|size)|indice|index/i],
  ['nullish', /\bnull\b|undefined|nonetype|\bnil\b|nullpointer|null reference|può essere vuot|could be empty|empty list|lista vuota/i],
  ['async', /\basync\b|\bawait\b|promise|race condition|callback|concorren|concurren|goroutine|thread|deadlock/i],
  ['types', /typeerror|\btipo\b|\btype\b|cast|conversion|conversione|parseint|parsefloat|\bnan\b/i],
  ['errors', /\btry\b|catch|except|eccezion|exception|error handling|gestione (degli )?error|unhandled|non gestit/i],
  ['resources', /leak|non (viene )?chius|not closed|close\(|resource|risors|connession|connection|file handle/i],
  ['performance', /o\(n|performance|prestazion|lent[oa]|\bslow\b|annidat|nested loop|allocaz|allocation|memoria|memory/i],
  ['syntax', /sintassi|syntax|parentes|bracket|semicolon|punto e virgola|indent|refuso|\btypo\b/i],
  ['logic', /condizion|condition|logic|logica|operatore|operator|confronto|comparison|ciclo infinito|infinite loop/i],
  ['style', /naming|nome della|leggibil|readab|\bdry\b|duplica|duplicat|stile|style|convenzion|convention/i],
];

function classify(text: string): ThemeId {
  for (const [id, re] of THEMES) if (re.test(text)) return id;
  return 'other';
}

type ParsedReport = {
  mode: Mode;
  errors: number;
  critical: number;
  major: number;
  minor: number;
  clean: boolean;
  themes: ThemeId[];
};

/** Legge un report dell'AI: modalità, errori con gravità e temi. */
export function parseReport(content: string): ParsedReport {
  const mode: Mode = CREATION.test(content) ? 'creation' : REVISION.test(content) ? 'revision' : 'correction';
  const lines = content.split('\n');
  let inErrors = false;
  const items: string[] = [];
  let clean = false;
  for (const raw of lines) {
    const line = raw.trim();
    if (/^#{1,4}\s/.test(line)) {
      inErrors = ERROR_HEADINGS.test(line);
      continue;
    }
    if (!inErrors || !line) continue;
    if (NO_ERRORS.test(line)) {
      clean = true;
      continue;
    }
    // Voci di elenco: "- …", "* …", "1. …"
    if (/^([-*•]|\d+[.)])\s+/.test(line)) items.push(line);
  }
  let critical = 0;
  let major = 0;
  let minor = 0;
  for (const it of items) {
    if (SEVERITY.critical.test(it)) critical++;
    else if (SEVERITY.major.test(it)) major++;
    else if (SEVERITY.minor.test(it)) minor++;
  }
  return {
    mode,
    errors: items.length,
    critical,
    major,
    minor,
    clean: clean && items.length === 0,
    themes: items.map(classify),
  };
}

// ─── Date nel fuso dell'utente ──────────────────────────────────

function partsIn(date: Date, timeZone: string) {
  const f = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
    weekday: 'short',
  });
  const p = Object.fromEntries(f.formatToParts(date).map((x) => [x.type, x.value]));
  const wd = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday);
  return { day: `${p.year}-${p.month}-${p.day}`, month: `${p.year}-${p.month}`, hour: Number(p.hour) % 24, weekday: wd < 0 ? 0 : wd };
}

function addDays(day: string, n: number): string {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function safeTimeZone(tz?: string | null): string {
  try {
    if (tz) {
      new Intl.DateTimeFormat('en', { timeZone: tz });
      return tz;
    }
  } catch {
    /* fuso non valido */
  }
  return 'Europe/Rome';
}

// ─── Calcolo ────────────────────────────────────────────────────

export function computeInsights(
  chats: InsightChat[],
  opts: { now?: Date; timeZone?: string | null; activityDays?: number } = {},
): Insights {
  const now = opts.now ?? new Date();
  const tz = safeTimeZone(opts.timeZone);
  const activityDays = opts.activityDays ?? 364; // 52 settimane
  const today = partsIn(now, tz);
  const thisMonth = today.month;
  const lastMonthDate = new Date(now);
  lastMonthDate.setUTCDate(1);
  lastMonthDate.setUTCMonth(lastMonthDate.getUTCMonth() - 1);
  const lastMonth = partsIn(lastMonthDate, tz).month;

  const totals = { chats: chats.length, analyses: 0, followUps: 0, linesAnalyzed: 0, activeDays: 0, currentStreak: 0, longestStreak: 0 };
  const errors = { total: 0, critical: 0, major: 0, minor: 0, cleanAnalyses: 0 };
  const themeCount = new Map<ThemeId, number>();
  const langMap = new Map<string, { analyses: number; errors: number; lines: number }>();
  const modes: Record<Mode, number> = { correction: 0, revision: 0, creation: 0 };
  const perDay = new Map<string, number>();
  const hours = Array<number>(24).fill(0);
  const weekdays = Array<number>(7).fill(0);
  const monthly = new Map<string, { analyses: number; errors: number }>();
  const recent: Insights['recent'] = [];

  for (const chat of chats) {
    const msgs = Array.isArray(chat.messages) ? chat.messages : [];
    const fallbackTime = chat.created_at;
    let chatAnalyses = 0;
    let chatErrors = 0;

    for (let i = 0; i < msgs.length; i++) {
      const m = msgs[i];
      if (m?.role !== 'user' || typeof m.content !== 'string') continue;
      const match = m.content.match(ANALYSIS_IT) ?? m.content.match(ANALYSIS_EN);
      if (!match) {
        totals.followUps++;
        continue;
      }

      totals.analyses++;
      chatAnalyses++;
      const lang = (match[1] || chat.language || 'unknown').toLowerCase();
      const lines = Number(match[2]) || 0;
      totals.linesAnalyzed += lines;

      const when = new Date(m.timestamp || fallbackTime);
      const p = partsIn(Number.isNaN(when.getTime()) ? new Date(fallbackTime) : when, tz);
      perDay.set(p.day, (perDay.get(p.day) ?? 0) + 1);
      hours[p.hour]++;
      weekdays[p.weekday]++;

      // Il report è la prima risposta dell'AI dopo la richiesta.
      const reply = msgs.slice(i + 1).find((x) => x?.role === 'assistant' && typeof x.content === 'string');
      const report = reply ? parseReport(reply.content) : null;
      const found = report?.errors ?? 0;

      if (report) {
        modes[report.mode]++;
        errors.total += found;
        errors.critical += report.critical;
        errors.major += report.major;
        errors.minor += report.minor;
        if (report.clean) errors.cleanAnalyses++;
        for (const th of report.themes) themeCount.set(th, (themeCount.get(th) ?? 0) + 1);
      }
      chatErrors += found;

      const l = langMap.get(lang) ?? { analyses: 0, errors: 0, lines: 0 };
      l.analyses++;
      l.errors += found;
      l.lines += lines;
      langMap.set(lang, l);

      const mo = monthly.get(p.month) ?? { analyses: 0, errors: 0 };
      mo.analyses++;
      mo.errors += found;
      monthly.set(p.month, mo);
    }

    recent.push({
      id: chat.id,
      title: chat.title || '',
      language: (chat.language || '').toLowerCase(),
      updatedAt: chat.updated_at || chat.created_at,
      analyses: chatAnalyses,
      errors: chatErrors,
    });
  }

  // Giorni attivi e serie consecutive (una serie è viva se include oggi o ieri).
  const days = [...perDay.keys()].sort();
  totals.activeDays = days.length;
  let run = 0;
  let prev: string | null = null;
  for (const d of days) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    totals.longestStreak = Math.max(totals.longestStreak, run);
    prev = d;
  }
  let streak = 0;
  let cursor = perDay.has(today.day) ? today.day : addDays(today.day, -1);
  while (perDay.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  totals.currentStreak = streak;

  const activity: Insights['activity'] = [];
  for (let k = activityDays - 1; k >= 0; k--) {
    const d = addDays(today.day, -k);
    activity.push({ date: d, count: perDay.get(d) ?? 0 });
  }

  const ratio = (m?: { analyses: number; errors: number }) =>
    m && m.analyses > 0 ? Math.round((m.errors / m.analyses) * 10) / 10 : null;

  return {
    totals,
    errors: {
      ...errors,
      perAnalysisThisMonth: ratio(monthly.get(thisMonth)),
      perAnalysisLastMonth: ratio(monthly.get(lastMonth)),
    },
    themes: [...themeCount.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count),
    languages: [...langMap.entries()]
      .map(([language, v]) => ({ language, ...v }))
      .sort((a, b) => b.analyses - a.analyses),
    modes,
    activity,
    hours,
    weekdays,
    recent: recent.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)).slice(0, 6),
  };
}
