"use client";

import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import s from "@/app/components/docs/docs.module.css";
import { useLanguage } from "@/context/LanguageContext";
import { CHANGE_KIND_LABEL, CHANGE_KIND_ORDER, RELEASES, type ChangeKind } from "@/lib/docs/changelog";

const KIND_COLOR: Record<ChangeKind, string> = {
  added: "var(--accent)",
  changed: "var(--ink-3)",
  fixed: "var(--ink-3)",
  removed: "var(--ink-3)",
  security: "var(--error)",
};

const copy = {
  it: {
    title: "Changelog",
    intro: "Le modifiche di ogni versione di Semplycode, dalla più recente.",
    reconstructed: "Le versioni fino alla 0.9.0 sono state ricostruite dalla cronologia del codice.",
    guide: "Guida d’uso",
    unreleased: "In arrivo",
    unreleasedDate: "Non ancora rilasciato",
  },
  en: {
    title: "Changelog",
    intro: "What changed in each version of Semplycode, newest first.",
    reconstructed: "Versions up to 0.9.0 were reconstructed from the code history.",
    guide: "User guide",
    unreleased: "Coming next",
    unreleasedDate: "Not released yet",
  },
};

function formatDate(iso: string, lang: "it" | "en") {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ChangelogPage() {
  const { language } = useLanguage();
  const lang = language === "en" ? "en" : "it";
  const t = copy[lang];

  return (
    <>
      <Navbar />
      <main className={s.root}>
        <div className={s.wrap}>
          <header className={s.changelogHead}>
            <h1 className={s.title}>{t.title}</h1>
            <p className={s.intro}>{t.intro}</p>
            <div className={s.meta} style={{ borderBottom: 0, paddingBottom: 16 }}>
              <span>{t.reconstructed}</span>
              <Link href="/docs" className={s.metaLink}>{t.guide}</Link>
            </div>
          </header>

          {RELEASES.map((release) => {
            const pending = release.version === "unreleased";
            const anchor = pending ? "unreleased" : `v${release.version}`;
            return (
              <section key={release.version} id={anchor} className={s.release} aria-labelledby={`${anchor}-h`}>
                <div className={s.releaseSide}>
                  <a href={`#${anchor}`} className={`${s.version} ${pending ? s.versionPending : ""}`}>
                    {pending ? t.unreleased : release.version}
                  </a>
                  <span className={s.date}>
                    {release.date ? <time dateTime={release.date}>{formatDate(release.date, lang)}</time> : t.unreleasedDate}
                  </span>
                </div>

                <div>
                  <h2 id={`${anchor}-h`} className={s.releaseTitle}>{release.title[lang]}</h2>
                  {CHANGE_KIND_ORDER.filter((kind) => release.changes[kind]?.length).map((kind) => (
                    <div key={kind}>
                      <h3 className={s.kind}>
                        <span className={s.dot} style={{ background: KIND_COLOR[kind] }} aria-hidden="true" />
                        {CHANGE_KIND_LABEL[kind][lang]}
                      </h3>
                      <ul className={s.kindList}>
                        {release.changes[kind]!.map((item) => (
                          <li key={item.it} className={s.li}>{item[lang]}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
