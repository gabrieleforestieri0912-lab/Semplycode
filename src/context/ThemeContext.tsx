'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

type Mode = 'dark' | 'light';

interface ThemeContextValue {
  /** Tema visibile adesso (può essere forzato da una pagina, vedi forceTheme). */
  theme: Mode;
  toggleTheme: () => void;
  /** Cambia la preferenza dell'utente e la salva. */
  setThemeMode: (mode: Mode) => void;
  /**
   * Forza un tema finché la pagina è aperta, senza toccare la preferenza
   * salvata (es. la chat, sempre scura). `null` torna alla preferenza.
   */
  forceTheme: (mode: Mode | null) => void;
}

/**
 * Chiave della preferenza scelta dall'utente. Non è più 'theme': quella
 * veniva scritta anche dalla chat quando forzava lo scuro, quindi non dice
 * cosa ha scelto davvero l'utente. Il default, senza preferenza, è chiaro.
 */
export const THEME_PREF_KEY = 'theme-pref';

function applyClass(mode: Mode) {
  document.documentElement.classList.toggle('dark', mode === 'dark');
  document.documentElement.classList.toggle('light', mode === 'light');
}

function readPref(): Mode | null {
  try {
    const v = localStorage.getItem(THEME_PREF_KEY);
    return v === 'dark' || v === 'light' ? v : null;
  } catch {
    return null;
  }
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
  setThemeMode: () => {},
  forceTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [pref, setPref] = useState<Mode>('light');
  const [forced, setForced] = useState<Mode | null>(null);
  const theme = forced ?? pref;

  // Legge la preferenza salvata dopo il mount (localStorage non esiste lato server).
  useEffect(() => {
    const saved = readPref();
    if (saved) setPref(saved); // eslint-disable-line react-hooks/set-state-in-effect
    try {
      localStorage.removeItem('theme'); // chiave vecchia, inaffidabile
    } catch {
      // storage non disponibile
    }
  }, []);

  useEffect(() => {
    applyClass(theme);
  }, [theme]);

  const setThemeMode = useCallback((mode: Mode) => {
    setPref(mode);
    try {
      localStorage.setItem(THEME_PREF_KEY, mode);
    } catch {
      // storage non disponibile
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode(pref === 'dark' ? 'light' : 'dark');
  }, [pref, setThemeMode]);

  const forceTheme = useCallback((mode: Mode | null) => setForced(mode), []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setThemeMode, forceTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
