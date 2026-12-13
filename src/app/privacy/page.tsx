'use client';

import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CONTACT = 'gabriele.forestieri0912@gmail.com';

const h2 = 'mt-12 mb-4 text-xl font-semibold text-ink';
const p = 'mb-4 leading-relaxed text-ink-2';
const ul = 'mb-4 list-disc space-y-2 pl-6 leading-relaxed text-ink-2 marker:text-muted';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <Navbar />

      <main className="container mx-auto max-w-3xl pb-24 pt-28 sm:pt-32">
        <h1 className="mb-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">Privacy policy</h1>
        <p className="mb-10 text-sm text-muted">Ultimo aggiornamento: 13 dicembre 2026</p>

        <p className={p}>
          Questa pagina spiega quali dati tratta Semplycode, perché, con quali fornitori e per quanto tempo. Per
          qualsiasi domanda scrivi a <a className="text-brand-ink underline underline-offset-4" href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>

        <h2 className={h2}>Il tuo codice: i nostri impegni</h2>
        <ul className={ul}>
          <li><strong className="font-medium text-ink">Non vendiamo il tuo codice</strong> né i tuoi dati personali, a nessuno.</li>
          <li><strong className="font-medium text-ink">Non usiamo il tuo codice per addestrare modelli</strong> di intelligenza artificiale.</li>
          <li>Non mostriamo il tuo codice ad altri utenti. L&apos;unica eccezione sono i link di condivisione che crei tu.</li>
          <li>Usiamo il codice solo per fare l&apos;analisi che ci chiedi e, se hai un account, per salvarla nella tua cronologia.</li>
        </ul>

        <h2 className={h2}>Quali dati trattiamo</h2>
        <ul className={ul}>
          <li>
            <strong className="font-medium text-ink">Account</strong>: email, nome e cognome, immagine del profilo se accedi
            con Google o GitHub, piano attivo e crediti usati nel mese.
          </li>
          <li>
            <strong className="font-medium text-ink">Codice e messaggi</strong>: quello che incolli o carichi viene inviato
            al motore AI per generare la risposta.
            <ul className="mt-2 list-[circle] space-y-1 pl-6">
              <li>Da ospite non salviamo né il codice né le risposte nel nostro database.</li>
              <li>Con un account, le chat vengono salvate nella tua cronologia e le note nel tuo cassetto.</li>
              <li>Se crei un link di condivisione, l&apos;analisi condivisa resta leggibile da chi ha il link per 7 giorni.</li>
            </ul>
          </li>
          <li>
            <strong className="font-medium text-ink">Pagamenti</strong>: li gestisce Stripe. Noi conserviamo solo l&apos;ID
            cliente e lo stato dell&apos;abbonamento, mai i dati della carta.
          </li>
          <li>
            <strong className="font-medium text-ink">Richieste di supporto</strong>: nome, email e messaggio che ci invii dal
            modulo, insieme al tuo piano, per risponderti.
          </li>
          <li>
            <strong className="font-medium text-ink">Dati tecnici</strong>: l&apos;indirizzo IP e un cookie da ospite servono a
            contare l&apos;uso per i limiti di frequenza; i contatori si azzerano al massimo dopo 24 ore. Raccogliamo statistiche di visita
            aggregate, senza profilazione.
          </li>
        </ul>

        <h2 className={h2}>Fornitori che trattano i dati per nostro conto</h2>
        <ul className={ul}>
          <li><strong className="font-medium text-ink">Supabase</strong>: database e autenticazione.</li>
          <li><strong className="font-medium text-ink">Vercel</strong>: hosting del sito e statistiche di visita aggregate.</li>
          <li>
            <strong className="font-medium text-ink">Fornitore del modello AI</strong> (API compatibile OpenAI): riceve il
            codice e i messaggi solo per generare la risposta e li tratta secondo le proprie condizioni d&apos;uso.
          </li>
          <li><strong className="font-medium text-ink">Stripe</strong>: pagamenti e abbonamenti.</li>
          <li><strong className="font-medium text-ink">Resend</strong>: invio delle email del modulo di supporto.</li>
        </ul>
        <p className={p}>Non condividiamo i tuoi dati con nessun altro, e mai per pubblicità o marketing.</p>

        <h2 className={h2}>Per quanto tempo</h2>
        <ul className={ul}>
          <li>Chat e note: finché non le cancelli tu dall&apos;app o non chiedi di cancellare l&apos;account.</li>
          <li>Link di condivisione: 7 giorni dalla creazione.</li>
          <li>Contatori per i limiti di uso: al massimo 24 ore.</li>
          <li>Dati di fatturazione: per il tempo richiesto dagli obblighi fiscali.</li>
        </ul>

        <h2 className={h2}>Cookie e memoria del browser</h2>
        <p className={p}>
          Usiamo solo cookie necessari: quelli della sessione di accesso e il cookie da ospite per i limiti giornalieri. Nella
          memoria del browser salviamo lingua, tema e la bozza dell&apos;editor. Nessun cookie pubblicitario.
        </p>

        <h2 className={h2}>I tuoi diritti</h2>
        <ul className={ul}>
          <li>Puoi cancellare chat e note in qualsiasi momento dall&apos;app.</li>
          <li>Puoi esportare le tue chat in Markdown.</li>
          <li>
            Per accedere ai tuoi dati, correggerli o cancellare l&apos;account, scrivi a{' '}
            <a className="text-brand-ink underline underline-offset-4" href={`mailto:${CONTACT}`}>{CONTACT}</a> o usa il{' '}
            <Link className="text-brand-ink underline underline-offset-4" href="/feedback?topic=support">modulo di supporto</Link>.
          </li>
        </ul>
      </main>

      <Footer />
    </div>
  );
}
