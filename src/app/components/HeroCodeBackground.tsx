"use client";

import type { CSSProperties } from "react";
import { HERO_SNIPPETS, type HeroLang, type HeroSnippet } from "@/lib/heroSnippets";
import s from "./HeroCodeBackground.module.css";

type Kind = "kw" | "str" | "num" | "com" | "fn" | "type" | "plain";
type Token = { text: string; kind: Kind; bug?: boolean };

const KEYWORDS: Record<HeroLang, ReadonlySet<string>> = {
  ts: new Set(["export", "function", "const", "let", "return", "async", "await", "new", "typeof", "if", "else", "for", "of", "type", "import", "from", "true", "false", "null"]),
  py: new Set(["from", "import", "def", "return", "for", "in", "if", "else", "not", "and", "or", "None", "True", "False", "with", "as"]),
  go: new Set(["func", "for", "range", "return", "var", "go", "defer", "make", "len", "if", "else", "type", "struct"]),
  rust: new Set(["fn", "let", "if", "return", "Some", "None", "mut", "as", "match", "impl", "pub", "use"]),
  sql: new Set(["SELECT", "FROM", "LEFT", "JOIN", "ON", "WHERE", "GROUP", "BY", "ORDER", "DESC", "LIMIT", "AS", "AND"]),
  java: new Set(["record", "double", "return", "new", "public", "static", "void", "int"]),
  php: new Set(["function", "string", "return", "if", "else", "foreach", "as", "new"]),
  cs: new Set(["async", "await", "for", "var", "try", "catch", "when", "return", "new"]),
};

// commento | stringa | numero | parola ($ per PHP) | spazi | altro
const TOKEN_RE = /(\/\/.*|--.*|#.*)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|(\$?[A-Za-z_][\w]*)|(\s+)|(.)/g;

function tokenize(line: string, lang: HeroLang): Token[] {
  const out: Token[] = [];
  for (const m of line.matchAll(TOKEN_RE)) {
    const [full, com, str, num, word] = m;
    if (com && !(lang === "php" && full.startsWith("#"))) out.push({ text: full, kind: "com" });
    else if (str) out.push({ text: full, kind: "str" });
    else if (num) out.push({ text: full, kind: "num" });
    else if (word) {
      const after = line.slice((m.index ?? 0) + full.length);
      if (KEYWORDS[lang].has(word)) out.push({ text: full, kind: "kw" });
      else if (/^\s*[(<]/.test(after) && !/^[A-Z]/.test(word)) out.push({ text: full, kind: "fn" });
      else if (/^[A-Z][a-z]/.test(word) && lang !== "sql") out.push({ text: full, kind: "type" });
      else out.push({ text: full, kind: "plain" });
    } else out.push({ text: full, kind: "plain" });
  }
  return out;
}

/** Spezza i token sul tratto [start, end) e lo marca come errore (ondina). */
function markBug(tokens: Token[], start: number, end: number): Token[] {
  const out: Token[] = [];
  let pos = 0;
  for (const t of tokens) {
    const a = pos;
    const b = pos + t.text.length;
    pos = b;
    if (b <= start || a >= end) {
      out.push(t);
      continue;
    }
    const cut1 = Math.max(start, a) - a;
    const cut2 = Math.min(end, b) - a;
    if (cut1 > 0) out.push({ ...t, text: t.text.slice(0, cut1) });
    out.push({ ...t, text: t.text.slice(cut1, cut2), bug: true });
    if (cut2 < t.text.length) out.push({ ...t, text: t.text.slice(cut2) });
  }
  return out;
}

function RawCode({ snippet }: { snippet: HeroSnippet }) {
  const lines = snippet.code.split("\n");
  return (
    <div className={s.code}>
      {lines.map((line, i) => {
        const no = i + 1;
        let tokens = tokenize(line, snippet.lang);
        const issue = snippet.issue?.line === no ? snippet.issue : null;
        if (issue) {
          const at = line.indexOf(issue.match);
          if (at >= 0) tokens = markBug(tokens, at, at + issue.match.length);
        }
        return (
          <div key={no} className={s.line}>
            {tokens.map((t, ti) => (
              <span key={ti} className={`${s[t.kind]} ${t.bug ? s.bug : ""}`}>
                {t.text}
              </span>
            ))}
            {line === "" && " "}
          </div>
        );
      })}
    </div>
  );
}

/*
 * Dove sta ogni file. Le posizioni sono ai lati del contenuto della hero;
 * la maschera in CSS li sfuma dietro titolo e pulsanti, così il testo resta pulito.
 * `tier`: 1 e 2 da 1280 px, 3 da 1600 px. Sotto i 1440 px i pannelli si
 * stringono e si avvicinano al bordo (vedi il CSS).
 */
const SLOTS: { file: string; side: "l" | "r"; top: string; inset: string; tier: 1 | 2 | 3 }[] = [
  { file: "useDebounce.ts", side: "l", top: "7%", inset: "1vw", tier: 1 },
  { file: "media.py", side: "l", top: "33%", inset: "2.5vw", tier: 1 },
  { file: "fetch.go", side: "l", top: "57%", inset: "1.5vw", tier: 2 },
  { file: "slug.php", side: "l", top: "86%", inset: "4vw", tier: 3 },
  // all'altezza del titolo: esce dal bordo destro, così si tagliano le fine riga
  { file: "report.sql", side: "r", top: "9%", inset: "-72px", tier: 1 },
  { file: "port.rs", side: "r", top: "35%", inset: "2vw", tier: 1 },
  { file: "Carrello.java", side: "r", top: "59%", inset: "1.5vw", tier: 2 },
  { file: "Retry.cs", side: "r", top: "80%", inset: "3.5vw", tier: 3 },
];

const BY_FILE = new Map(HERO_SNIPPETS.map((sn) => [sn.file, sn]));

/** Sfondo della hero: codice vero in più linguaggi che galleggia ai lati del titolo. */
export default function HeroCodeBackground() {
  return (
    <div aria-hidden="true" className={s.root}>
      {SLOTS.map((slot, i) => {
        const snippet = BY_FILE.get(slot.file);
        if (!snippet) return null;
        // Ritmo diverso per ogni blocco, così non si muovono all'unisono.
        const style = {
          top: slot.top,
          "--inset": slot.inset,
          "--i": i % 4,
          "--float-dur": `${16 + ((i * 5) % 9)}s`,
          "--float-delay": `${-((i * 3.7) % 12)}s`,
          "--float-y": `${10 + ((i * 7) % 8)}px`,
        } as CSSProperties;
        return (
          <div
            key={slot.file}
            className={`${s.slot} ${slot.side === "l" ? s.left : s.right} ${s[`tier${slot.tier}`] ?? ""}`}
            style={style}
          >
            <div className={s.float}>
              <RawCode snippet={snippet} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
