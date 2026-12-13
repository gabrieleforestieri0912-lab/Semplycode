"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { Inline } from "@/app/components/docs/Inline";
import { LeitnerFigure, ReportFigure } from "@/app/components/docs/DocFigures";
import s from "@/app/components/docs/docs.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { DOCS, type DocBlock, type DocsCopy } from "@/lib/docs/guide";

function Block({ block, copy, lang }: { block: DocBlock; copy: DocsCopy; lang: "it" | "en" }) {
  switch (block.type) {
    case "p":
      return <p className={s.p}><Inline text={block.text} /></p>;
    case "h3":
      return <h3 className={s.h3}>{block.text}</h3>;
    case "steps":
      return (
        <ol className={s.steps}>
          {block.items.map((item) => (
            <li key={item} className={s.step}><span><Inline text={item} /></span></li>
          ))}
        </ol>
      );
    case "list":
      return (
        <ul className={s.list}>
          {block.items.map((item) => (
            <li key={item} className={s.li}><Inline text={item} /></li>
          ))}
        </ul>
      );
    case "note":
      return <p className={s.note}><Inline text={block.text} /></p>;
    case "table":
      return (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>{block.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, i) => <td key={i}><Inline text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "figure":
      return block.name === "report"
        ? <ReportFigure f={copy.figures} lang={lang} />
        : <LeitnerFigure f={copy.figures} />;
  }
}

/** Sezione visibile più in alto nella finestra, per evidenziarla nell'indice. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        const first = ids.find((id) => visible.get(id));
        if (first) setActive(first);
      },
      { rootMargin: "-96px 0px -60% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const SECTION_IDS = DOCS.it.sections.map((section) => section.id);

export default function DocsPage() {
  const { language } = useLanguage();
  const lang = language === "en" ? "en" : "it";
  const copy = DOCS[lang];
  const active = useActiveSection(SECTION_IDS);

  return (
    <>
      <Navbar />
      <main className={s.root}>
        <div className={`${s.wrap} ${s.layout}`}>
          <nav className={s.toc} aria-label={copy.tocLabel}>
            <div className={s.tocLabel}>{copy.tocLabel}</div>
            <ol className={s.tocList}>
              {copy.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={`${s.tocLink} ${active === section.id ? s.tocLinkActive : ""}`}
                    aria-current={active === section.id ? "location" : undefined}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className={s.article}>
            <h1 className={s.title}>{copy.title}</h1>
            <p className={s.intro}>{copy.intro}</p>
            <div className={s.meta}>
              <span>{copy.updated}</span>
              <Link href="/changelog" className={s.metaLink}>{copy.changelogLink}</Link>
            </div>

            <details className={s.tocMobile}>
              <summary>{copy.tocLabel}</summary>
              <ol>
                {copy.sections.map((section) => (
                  <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                ))}
              </ol>
            </details>

            {copy.sections.map((section) => (
              <section key={section.id} id={section.id} className={s.section} aria-labelledby={`${section.id}-h`}>
                <h2 id={`${section.id}-h`} className={s.h2}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} copy={copy} lang={lang} />
                ))}
              </section>
            ))}

            <p className={s.end}>
              {copy.feedbackLead}{" "}
              <Link href="/feedback" className={s.metaLink}>{copy.feedbackLink}</Link>
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
