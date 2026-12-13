"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from "@/context/LanguageContext";
import { useSupabaseSession } from "@/lib/auth";

const Footer = () => {
  const { language } = useLanguage();
  const t = {
    it: {
      tagline: "Corregge e spiega il codice in italiano, riga per riga.",
      product: "Prodotto",
      howItWorks: "Come funziona",
      features: "Funzionalità",
      liveDemo: "Demo",
      pricing: "Prezzi",
      chromeExtension: "Estensione Chrome",
      support: "Supporto",
      sendFeedback: "Invia un feedback",
      docs: "Guida d’uso",
      changelog: "Changelog",
      legal: "Legale",
      privacy: "Privacy",
      terms: "Termini di servizio",
      rights: "Tutti i diritti riservati.",
    },
    en: {
      tagline: "Finds and explains the errors in your code, line by line.",
      product: "Product",
      howItWorks: "How it works",
      features: "Features",
      liveDemo: "Demo",
      pricing: "Pricing",
      chromeExtension: "Chrome Extension",
      support: "Support",
      sendFeedback: "Send feedback",
      docs: "User guide",
      changelog: "Changelog",
      legal: "Legal",
      privacy: "Privacy",
      terms: "Terms of service",
      rights: "All rights reserved.",
    },
  }[language];

  const { user } = useSupabaseSession();
  const link = "text-ink-2 hover:text-ink transition-colors";
  // Chi ha fatto l'accesso non vede la home: link del workspace al posto delle sezioni.
  const productLinks: [string, string][] = user
    ? [
        ["/chat", "Chat AI"],
        ["/dashboard", "Dashboard"],
        ["/pricing", t.pricing],
        ["/docs#estensione", t.chromeExtension],
      ]
    : [
        ["/#come-funziona", t.howItWorks],
        ["/#funzionalita", t.features],
        ["/#demo", t.liveDemo],
        ["/#prezzi", t.pricing],
        ["/#estensione", t.chromeExtension],
      ];
  const groups: { title: string; links: [string, string][] }[] = [
    {
      title: t.product,
      links: productLinks,
    },
    {
      title: t.support,
      links: [
        ["/docs", t.docs],
        ["/changelog", t.changelog],
        ["/feedback", t.sendFeedback],
      ],
    },
    {
      title: t.legal,
      links: [
        ["/privacy", t.privacy],
        ["/terms", t.terms],
      ],
    },
  ];

  return (
    <footer className="border-t border-rule bg-raised py-14 sm:py-16">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-10 lg:flex-row lg:gap-16">
          <div className="max-w-xs">
            <div className="mb-3 flex items-center gap-2">
              <Image src="/semplycode.png" alt="" width={28} height={28} className="rounded-lg" />
              <span className="text-[17px] font-semibold tracking-tight text-ink">semplycode</span>
            </div>
            <p className="text-sm leading-relaxed text-ink-2">{t.tagline}</p>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 sm:gap-x-16" aria-label="Footer">
            {groups.map((g) => (
              <div key={g.title}>
                <h4 className="mb-3 text-sm font-medium text-ink">{g.title}</h4>
                <ul className="space-y-2.5 text-sm">
                  {g.links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className={link}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="border-t border-rule pt-6 text-sm text-muted">
          © {new Date().getFullYear()} Semplycode. {t.rights}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
