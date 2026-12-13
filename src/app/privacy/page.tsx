'use client';

import LegalPage, { type LegalDoc } from '../components/LegalPage';

const CONTACT = 'gabriele.forestieri0912@gmail.com';
const MAIL = `[${CONTACT}](mailto:${CONTACT})`;

const it: LegalDoc = {
  title: 'Privacy policy',
  updated: 'Ultimo aggiornamento: 13 dicembre 2026',
  intro: `Questa pagina spiega quali dati tratta Semplycode, perché, con quali fornitori e per quanto tempo. Per qualsiasi domanda scrivi a ${MAIL}.`,
  sections: [
    {
      title: 'Il tuo codice: i nostri impegni',
      list: [
        '**Non vendiamo il tuo codice** né i tuoi dati personali, a nessuno.',
        '**Non usiamo il tuo codice per addestrare modelli** di intelligenza artificiale.',
        "Non mostriamo il tuo codice ad altri utenti. L'unica eccezione sono i link di condivisione che crei tu.",
        "Usiamo il codice solo per fare l'analisi che ci chiedi e, se hai un account, per salvarla nella tua cronologia.",
      ],
    },
    {
      title: 'Quali dati trattiamo',
      list: [
        '**Account**: email, nome e cognome, immagine del profilo se accedi con Google o GitHub, piano attivo e crediti usati nel mese.',
        '**Codice e messaggi**: quello che incolli o carichi viene inviato al motore AI per generare la risposta. Da ospite non salviamo né il codice né le risposte nel nostro database. Con un account, le chat vengono salvate nella tua cronologia e le note nel tuo cassetto.',
        "**Link di condivisione**: se ne crei uno, l'analisi condivisa resta leggibile da chi ha il link per 7 giorni.",
        "**Pagamenti**: li gestisce Stripe. Noi conserviamo solo l'ID cliente e lo stato dell'abbonamento, mai i dati della carta.",
        '**Richieste di supporto**: nome, email e messaggio che ci invii dal modulo, insieme al tuo piano, per risponderti.',
        "**Dati tecnici**: l'indirizzo IP e un cookie da ospite servono a contare l'uso per i limiti di frequenza; i contatori si azzerano al massimo dopo 24 ore. Raccogliamo statistiche di visita aggregate, senza profilazione.",
      ],
    },
    {
      title: 'Fornitori che trattano i dati per nostro conto',
      list: [
        '**Supabase**: database e autenticazione.',
        '**Vercel**: hosting del sito e statistiche di visita aggregate.',
        '**Fornitore del modello AI** (API compatibile OpenAI): riceve il codice e i messaggi solo per generare la risposta e li tratta secondo le proprie condizioni d’uso.',
        '**Stripe**: pagamenti e abbonamenti.',
        '**Resend**: invio delle email del modulo di supporto.',
      ],
      after: ['Non condividiamo i tuoi dati con nessun altro, e mai per pubblicità o marketing.'],
    },
    {
      title: 'Per quanto tempo',
      list: [
        "Chat e note: finché non le cancelli tu dall'app o non chiedi di cancellare l'account.",
        'Link di condivisione: 7 giorni dalla creazione.',
        'Contatori per i limiti di uso: al massimo 24 ore.',
        'Dati di fatturazione: per il tempo richiesto dagli obblighi fiscali.',
      ],
    },
    {
      title: 'Cookie e memoria del browser',
      paragraphs: [
        "Usiamo solo cookie necessari: quelli della sessione di accesso, il cookie da ospite per i limiti giornalieri e quello con la lingua scelta. Nella memoria del browser salviamo lingua, tema e la bozza dell'editor. Nessun cookie pubblicitario.",
      ],
    },
    {
      title: 'I tuoi diritti',
      list: [
        "Puoi cancellare chat e note in qualsiasi momento dall'app.",
        'Puoi esportare le tue chat in Markdown.',
        `Per accedere ai tuoi dati, correggerli o cancellare l'account, scrivi a ${MAIL} o usa il [modulo di supporto](/feedback?topic=support).`,
      ],
    },
  ],
};

const en: LegalDoc = {
  title: 'Privacy policy',
  updated: 'Last updated: 13 December 2026',
  intro: `This page explains what data Semplycode handles, why, with which providers and for how long. For any question write to ${MAIL}.`,
  sections: [
    {
      title: 'Your code: our commitments',
      list: [
        "**We don't sell your code** or your personal data, to anyone.",
        "**We don't use your code to train** artificial intelligence models.",
        "We don't show your code to other users. The only exception is the share links you create yourself.",
        'We use your code only to run the analysis you ask for and, if you have an account, to save it to your history.',
      ],
    },
    {
      title: 'What data we handle',
      list: [
        '**Account**: email, first and last name, profile picture if you sign in with Google or GitHub, active plan and credits used this month.',
        "**Code and messages**: what you paste or upload is sent to the AI engine to generate the answer. As a guest we don't store your code or the answers in our database. With an account, chats are saved to your history and notes to your drawer.",
        '**Share links**: if you create one, the shared analysis can be read by anyone with the link for 7 days.',
        '**Payments**: handled by Stripe. We only keep the customer ID and the subscription status, never your card details.',
        '**Support requests**: the name, email and message you send through the form, along with your plan, so we can reply.',
        '**Technical data**: your IP address and a guest cookie are used to count usage for rate limits; counters reset within 24 hours. We collect aggregate visit statistics, without profiling.',
      ],
    },
    {
      title: 'Providers that process data on our behalf',
      list: [
        '**Supabase**: database and authentication.',
        '**Vercel**: site hosting and aggregate visit statistics.',
        '**AI model provider** (OpenAI-compatible API): receives your code and messages only to generate the answer and handles them under its own terms of use.',
        '**Stripe**: payments and subscriptions.',
        '**Resend**: sending the support form emails.',
      ],
      after: ["We don't share your data with anyone else, and never for advertising or marketing."],
    },
    {
      title: 'How long we keep it',
      list: [
        'Chats and notes: until you delete them in the app or ask us to delete your account.',
        'Share links: 7 days from creation.',
        'Usage limit counters: 24 hours at most.',
        'Billing data: as long as tax obligations require.',
      ],
    },
    {
      title: 'Cookies and browser storage',
      paragraphs: [
        'We only use necessary cookies: the sign-in session ones, the guest cookie for daily limits and the one storing your chosen language. In your browser storage we keep your language, theme and editor draft. No advertising cookies.',
      ],
    },
    {
      title: 'Your rights',
      list: [
        'You can delete chats and notes at any time in the app.',
        'You can export your chats as Markdown.',
        `To access your data, correct it or delete your account, write to ${MAIL} or use the [support form](/feedback?topic=support).`,
      ],
    },
  ],
};

export default function Privacy() {
  return <LegalPage copy={{ it, en }} />;
}
