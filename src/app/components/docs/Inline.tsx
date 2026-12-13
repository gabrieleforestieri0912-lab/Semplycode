import type { ReactNode } from "react";
import Link from "next/link";
import s from "./docs.module.css";

// `codice`, [[Tasto]], **grassetto**, [testo](link)
const TOKEN = /(`[^`]+`|\[\[[^\]]+\]\]|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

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
    } else if (token.startsWith("[") && !token.startsWith("[[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      const [label, href] = m ? [m[1], m[2]] : [token, "#"];
      const cls = "text-brand-ink underline decoration-brand-rule underline-offset-4 hover:decoration-current";
      parts.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href} className={cls}>{label}</Link>
        ) : (
          <a key={key++} href={href} className={cls}>{label}</a>
        ),
      );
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
