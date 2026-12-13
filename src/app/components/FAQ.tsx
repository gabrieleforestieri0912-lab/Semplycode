"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { faqsIt, faqsEn } from "@/lib/faq";
import { useLanguage } from "@/context/LanguageContext";

const COPY = {
  it: { title: "Domande frequenti", more: "Non trovi la risposta?", guide: "Leggi la guida d'uso" },
  en: { title: "Frequently asked questions", more: "Can't find the answer?", guide: "Read the user guide" },
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { language } = useLanguage();
  const lang = language === "en" ? "en" : "it";
  const t = COPY[lang];
  const faqs = lang === "en" ? faqsEn : faqsIt;

  return (
    <section id="faq" className="scroll-mt-16 bg-page py-20 md:py-28">
      <div className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 className="mb-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            {t.title}
          </h2>
          <p className="text-base text-ink-2">
            {t.more}{" "}
            <Link href="/docs" className="text-brand-ink underline decoration-brand-rule underline-offset-4 hover:decoration-current">
              {t.guide}
            </Link>
          </p>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-ink hover:text-brand-ink transition-colors"
                  >
                    {faq.question}
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      className={`shrink-0 text-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div id={`faq-answer-${index}`} hidden={!isOpen} className="pb-5 pr-8">
                  <p className="text-[15px] leading-relaxed text-ink-2">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
