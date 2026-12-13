/**
 * Lingua dell'interfaccia letta da <html lang>, che LanguageContext tiene
 * aggiornato. Per le funzioni di libreria che girano nel browser e non hanno
 * accesso al context React. Lato server (o prima del mount) vale 'it'.
 */
export function uiLang(): 'it' | 'en' {
  if (typeof document === 'undefined') return 'it';
  return document.documentElement.lang === 'en' ? 'en' : 'it';
}

/** Sceglie il testo nella lingua dell'interfaccia. */
export function ui(it: string, en: string): string {
  return uiLang() === 'en' ? en : it;
}
