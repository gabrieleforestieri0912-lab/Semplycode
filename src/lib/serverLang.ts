import type { NextRequest } from 'next/server';

export type UiLang = 'it' | 'en';

/**
 * Lingua dell'interfaccia per i messaggi delle API: il cookie `ui-lang`
 * scritto da LanguageContext, altrimenti la lingua del browser, altrimenti italiano.
 */
export function reqLang(req: NextRequest): UiLang {
  const cookie = req.cookies.get('ui-lang')?.value;
  if (cookie === 'en' || cookie === 'it') return cookie;
  const accept = (req.headers.get('accept-language') || '').toLowerCase();
  if (accept.startsWith('en')) return 'en';
  return 'it';
}

/** Sceglie il testo nella lingua della richiesta. */
export function tr(req: NextRequest, it: string, en: string): string {
  return reqLang(req) === 'en' ? en : it;
}
