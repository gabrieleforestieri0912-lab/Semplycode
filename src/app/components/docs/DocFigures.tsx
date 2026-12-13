import type { ReactNode } from "react";
import type { DocsCopy } from "@/lib/docs/guide";
import { Inline } from "./Inline";
import s from "./docs.module.css";

type Figures = DocsCopy["figures"];

const k = (t: string) => <span className={s.tokKey}>{t}</span>;
const n = (t: string) => <span className={s.tokNum}>{t}</span>;

function Line({ no, kind, children }: { no: number; kind?: "bad" | "good"; children: ReactNode }) {
  const cls = kind === "bad" ? s.codeLineBad : kind === "good" ? s.codeLineGood : "";
  return (
    <div className={`${s.codeLine} ${cls}`}>
      <span>{no}</span>
      <span>{children}</span>
    </div>
  );
}

/** Un report come appare nella chat: errore con la riga, causa, codice corretto. */
export function ReportFigure({ f, lang }: { f: Figures; lang: "it" | "en" }) {
  const arr = lang === "it" ? "carrello" : "cart";
  const price = lang === "it" ? "prezzo" : "price";
  const total = lang === "it" ? "totale" : "total";
  const fn = lang === "it" ? "calcolaTotale" : "calculateTotal";
  const lineWord = lang === "it" ? "riga" : "line";

  return (
    <figure className={s.figure}>
      <div className={s.report} role="img" aria-label={f.reportCaption}>
        <div className={s.reportBar}>
          <span>{f.reportFile}</span>
        </div>
        <div className={s.reportBody}>
          <div className={s.codeBlock} style={{ marginTop: 12 }}>
            <Line no={1}>{k("function")} {fn}({arr}) {"{"}</Line>
            <Line no={2}>  {k("let")} {total} = {n("0")};</Line>
            <Line no={3} kind="bad">  {k("for")} ({k("let")} i = {n("0")}; i {"<="} {arr}.length; i++) {"{"}</Line>
            <Line no={4}>    {total} += {arr}[i].{price};</Line>
            <Line no={5}>  {"}"}</Line>
          </div>

          <div className={s.reportHead}>{f.reportHeadings.errors}</div>
          <div className={s.reportError}>
            <span className={s.lineRef}>{lineWord} 3</span>
            <span><Inline text={f.reportError} /></span>
          </div>

          <div className={s.reportHead}>{f.reportHeadings.why}</div>
          <div className={s.reportText}><Inline text={f.reportWhy} /></div>

          <div className={s.reportHead}>{f.reportHeadings.fix}</div>
          <div className={s.codeBlock}>
            <Line no={3} kind="good">  {k("for")} ({k("let")} i = {n("0")}; i {"<"} {arr}.length; i++) {"{"}</Line>
          </div>
          <div className={s.applyRow}>
            <span className={s.applyBtn}>{lang === "it" ? "Applica" : "Apply"}</span>
          </div>
        </div>
      </div>
      <figcaption className={s.caption}>{f.reportCaption}</figcaption>
    </figure>
  );
}

// Intervalli reali: src/lib/notesDb.ts (computeNextReview), scomparti 1–4.
const INTERVALS = [3, 7, 14, 30];

/** Lo schedario del ripasso: quattro scomparti, intervallo crescente. */
export function LeitnerFigure({ f }: { f: Figures }) {
  return (
    <figure className={s.figure}>
      <div className={s.boxes}>
        {INTERVALS.map((days, i) => (
          <div key={days} className={s.box}>
            <div className={s.cards} aria-hidden="true">
              {Array.from({ length: 4 - i }, (_, c) => (
                <span key={c} className={s.card} />
              ))}
            </div>
            <div className={s.boxLabel}>
              {f.leitnerBox} {i + 1}
            </div>
            <div className={s.boxDays}>{f.leitnerDays(days)}</div>
          </div>
        ))}
      </div>
      <div className={s.boxRules}>
        <div className={s.boxRule}>
          <span className={s.dot} style={{ background: "var(--ink-3)" }} />
          {f.leitnerNew}
        </div>
        <div className={s.boxRule}>
          <span className={s.dot} style={{ background: "var(--error)" }} />
          {f.leitnerWrong}
        </div>
      </div>
      <figcaption className={s.caption}>{f.leitnerCaption}</figcaption>
    </figure>
  );
}
