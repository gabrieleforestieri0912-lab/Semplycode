import type { ReactNode } from "react";
import s from "./docs.module.css";

// `codice`, [[Tasto]], **grassetto**
const TOKEN = /(`[^`]+`|\[\[[^\]]+\]\]|\*\*[^*]+\*\*)/g;

export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const match of text.matchAll(TOKEN)) {
    const token = match[0];
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));

    if (token.startsWith("`")) {
      parts.push(<code key={key++} className={s.code}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[[")) {
      parts.push(<kbd key={key++} className={s.kbd}>{token.slice(2, -2)}</kbd>);
    } else {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    }
    last = start + token.length;
  }

  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
