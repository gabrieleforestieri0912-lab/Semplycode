'use client';

import LegalPage, { type LegalDoc } from '../components/LegalPage';

const CONTACT = 'gabriele.forestieri0912@gmail.com';
const MAIL = `[${CONTACT}](mailto:${CONTACT})`;

const it: LegalDoc = {
  title: 'Termini di servizio',
  updated: 'Ultimo aggiornamento: 13 dicembre 2026',
  sections: [
    {
      title: '1. Accettazione dei termini',
      paragraphs: ['Usando Semplycode accetti questi termini. Se non accetti uno qualsiasi di questi termini, non usare il servizio.'],
    },
    {
      title: '2. Descrizione del servizio',
      paragraphs: [
        'Semplycode è un servizio di analisi del codice basato su AI. Fornisce suggerimenti, spiegazioni e miglioramenti per il codice che inserisci. È uno strumento di supporto e non sostituisce il giudizio umano.',
      ],
    },
    {
      title: '3. Uso consentito',
      paragraphs: ['Accetti di:'],
      list: [
        'non usare il servizio per attività illegali;',
        'non tentare il reverse engineering del servizio;',
        'non usare il servizio per generare codice dannoso;',
        'non violare diritti di terzi.',
      ],
    },
    {
      title: '4. Proprietà intellettuale',
      paragraphs: [
        'Il servizio Semplycode e il suo codice sono di proprietà di Semplycode. I diritti sul codice che scrivi o generi restano tuoi. Accetti che possiamo usare statistiche di utilizzo anonime per migliorare il servizio.',
      ],
    },
    {
      title: '5. Esclusione di garanzie',
      paragraphs: [
        '**Il servizio è fornito "così com\'è".** Non garantiamo che il servizio sia sempre disponibile, privo di errori o sicuro al 100%.',
      ],
    },
    {
      title: '6. Limitazione di responsabilità',
      paragraphs: [
        'Semplycode non è responsabile per decisioni prese sulla base delle nostre analisi. Sei tu il responsabile finale del codice che scrivi e distribuisci.',
      ],
    },
    {
      title: '7. Abbonamenti e pagamenti',
      paragraphs: [
        'I piani a pagamento si rinnovano automaticamente alla fine di ogni periodo, mensile o annuale secondo il piano scelto. Puoi disdire in qualsiasi momento. Non rimborsiamo periodi parziali.',
      ],
    },
    {
      title: '8. Modifiche al servizio',
      paragraphs: [
        'Possiamo modificare, sospendere o interrompere il servizio in qualsiasi momento. Per i servizi gratuiti non abbiamo obblighi di continuità.',
      ],
    },
    {
      title: '9. Legge applicabile',
      paragraphs: ['Questi termini sono regolati dalla legge italiana. Per le controversie è competente il foro di Milano.'],
    },
    {
      title: '10. Contatti',
      paragraphs: [`Per domande sui termini: ${MAIL}`],
    },
  ],
};

const en: LegalDoc = {
  title: 'Terms of service',
  updated: 'Last updated: 13 December 2026',
  sections: [
    {
      title: '1. Acceptance of terms',
      paragraphs: ["By using Semplycode you accept these terms. If you don't accept any of them, don't use the service."],
    },
    {
      title: '2. Description of the service',
      paragraphs: [
        "Semplycode is an AI-based code analysis service. It provides suggestions, explanations and improvements for the code you enter. It's a support tool and doesn't replace human judgment.",
      ],
    },
    {
      title: '3. Acceptable use',
      paragraphs: ['You agree:'],
      list: [
        'not to use the service for illegal activities;',
        'not to attempt to reverse engineer the service;',
        'not to use the service to generate malicious code;',
        "not to infringe other people's rights.",
      ],
    },
    {
      title: '4. Intellectual property',
      paragraphs: [
        'The Semplycode service and its code belong to Semplycode. The rights to the code you write or generate remain yours. You agree that we may use anonymous usage statistics to improve the service.',
      ],
    },
    {
      title: '5. Disclaimer of warranties',
      paragraphs: [
        '**The service is provided "as is".** We don\'t guarantee that the service will always be available, error-free or 100% secure.',
      ],
    },
    {
      title: '6. Limitation of liability',
      paragraphs: [
        'Semplycode is not liable for decisions made based on our analyses. You remain responsible for the code you write and distribute.',
      ],
    },
    {
      title: '7. Subscriptions and payments',
      paragraphs: [
        "Paid plans renew automatically at the end of each period, monthly or yearly depending on the plan you chose. You can cancel at any time. We don't refund partial periods.",
      ],
    },
    {
      title: '8. Changes to the service',
      paragraphs: [
        'We may modify, suspend or discontinue the service at any time. For free services we have no obligation of continuity.',
      ],
    },
    {
      title: '9. Governing law',
      paragraphs: ['These terms are governed by Italian law. Disputes fall under the jurisdiction of the courts of Milan.'],
    },
    {
      title: '10. Contact',
      paragraphs: [`For questions about these terms: ${MAIL}`],
    },
  ],
};

export default function Terms() {
  return <LegalPage copy={{ it, en }} />;
}
