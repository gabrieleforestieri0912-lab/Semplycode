/**
 * Changelog di Semplycode, ricostruito dalla cronologia git.
 * Fonte unica per /changelog e per CHANGELOG.md: quando aggiungi una
 * versione qui, aggiorna anche CHANGELOG.md nella root.
 *
 * I numeri di versione prima della 0.9.0 sono stati assegnati a posteriori,
 * raggruppando i commit per data e tema.
 */

export type Localized = { it: string; en: string };

export type ChangeKind = 'added' | 'changed' | 'fixed' | 'removed' | 'security';

export type Release = {
  /** semver, oppure 'unreleased' per le modifiche non ancora rilasciate */
  version: string;
  /** ISO date (YYYY-MM-DD) dell'ultimo commit della versione; null = non rilasciato */
  date: string | null;
  title: Localized;
  changes: Partial<Record<ChangeKind, Localized[]>>;
};

export const CHANGE_KIND_ORDER: ChangeKind[] = ['added', 'changed', 'fixed', 'removed', 'security'];

export const CHANGE_KIND_LABEL: Record<ChangeKind, Localized> = {
  added: { it: 'Aggiunto', en: 'Added' },
  changed: { it: 'Modificato', en: 'Changed' },
  fixed: { it: 'Corretto', en: 'Fixed' },
  removed: { it: 'Rimosso', en: 'Removed' },
  security: { it: 'Sicurezza', en: 'Security' },
};

export const RELEASES: Release[] = [
  {
    version: 'unreleased',
    date: null,
    title: { it: 'Home rinnovata, tema chiaro di default', en: 'Refreshed home page, light theme by default' },
    changes: {
      fixed: [
        {
          it: 'I titoli delle chat seguono la lingua del primo messaggio invece di essere sempre in italiano',
          en: 'Chat titles follow the language of the first message instead of always being in Italian',
        },
        {
          it: 'I messaggi sui limiti della chat riportano i crediti reali (prima promettevano 10 analisi al giorno)',
          en: 'Chat limit messages show the real credits (they used to promise 10 analyses a day)',
        },
        {
          it: 'La home si apre sempre in tema chiaro, a meno che tu non abbia scelto lo scuro nelle impostazioni: prima, dopo aver usato la chat, restava scura',
          en: 'The home page always opens in the light theme unless you picked dark in settings: before, it stayed dark after using the chat',
        },
        {
          it: 'Prezzi, FAQ e sezioni della home riportano i limiti reali dei piani (ospiti: circa 6 analisi al giorno, non 3; file e ZIP per piano)',
          en: 'Pricing, FAQ and home page sections show the real plan limits (guests: about 6 analyses a day, not 3; files and ZIP per plan)',
        },
        {
          it: 'Il menu account non mostra più il badge Pro a chi non ha il piano Pro',
          en: 'The account menu no longer shows a Pro badge to people without the Pro plan',
        },
      ],
      added: [
        {
          it: 'Dashboard nuova, costruita sulle tue chat: errori più frequenti con un consiglio per ciascuno, gravità, linguaggi, modalità, orari, attività dell’ultimo anno e andamento degli errori rispetto al mese scorso',
          en: 'New dashboard built from your chats: most common errors with a tip for each, severity, languages, modes, hours, last year of activity and error trend vs last month',
        },
        {
          it: 'Pagina /pricing con i piani, raggiungibile anche dopo l’accesso',
          en: '/pricing page with the plans, reachable after signing in too',
        },
        {
          it: 'Barra dei crediti nella chat: una minimappa in cui ogni riga è un’analisi, con il dettaglio di crediti, analisi rimaste e azzeramento',
          en: 'Credit bar in the chat: a minimap where each line is one analysis, with details on credits, analyses left and reset date',
        },
        {
          it: 'Tutto il sito in inglese: privacy, termini, pagine 404 ed errore, titolo della scheda, messaggi della chat e degli errori, testi dell’export',
          en: 'The whole site in English: privacy, terms, 404 and error pages, tab title, chat and error messages, export text',
        },
        {
          it: 'Supporto per piano: le richieste da Starter arrivano con l’email dell’account per la risposta, quelle da Pro marcate come prioritarie',
          en: 'Support by plan: Starter requests come with the account email for replies, Pro requests arrive marked as priority',
        },
        {
          it: 'Link “Contatta il supporto” nelle Impostazioni e sezione Supporto nella guida',
          en: '“Contact support” link in Settings and a Support section in the guide',
        },
        {
          it: 'Estensione Chrome in italiano e inglese: pannello, menu del tasto destro e tour seguono la lingua scelta nella webapp o, in mancanza, quella di Chrome; il pulsante IT/EN del pannello la cambia',
          en: 'Chrome extension in Italian and English: the panel, right-click menu and tour follow the language picked in the web app or, failing that, Chrome’s; the panel’s IT/EN button switches it',
        },
      ],
      changed: [
        {
          it: 'Dopo l’accesso si resta nel workspace: home, login e registrazione portano alla chat, e la barra mostra i link del workspace',
          en: 'After signing in you stay in the workspace: home, login and sign-up lead to the chat, and the bar shows workspace links',
        },
        {
          it: 'Nuovo avatar della chat demo: le graffe del marchio, con un cursore che lampeggia mentre l’AI scrive',
          en: 'New demo chat avatar: the brand braces, with a caret that blinks while the AI is writing',
        },
        {
          it: 'Il codice sullo sfondo della home è tutto corretto: niente bug, import o funzioni mancanti',
          en: 'The code in the home background is all correct: no bugs, missing imports or functions',
        },
        {
          it: 'Privacy policy riscritta: cosa salviamo e per quanto, quali fornitori trattano i dati, e l’impegno a non vendere il codice né usarlo per addestrare modelli',
          en: 'Privacy policy rewritten: what we store and for how long, which providers process data, and the commitment not to sell your code or use it to train models',
        },
        {
          it: 'Barra di navigazione fissa in alto, senza animazioni',
          en: 'Navigation bar fixed at the top, without animations',
        },
        {
          it: 'Sezioni della home riscritte: testi concreti, niente sfumature, bagliori o etichette in maiuscolo, contrasto leggibile sia in chiaro sia in scuro',
          en: 'Home page sections rewritten: concrete copy, no gradients, glows or uppercase labels, readable contrast in both light and dark themes',
        },
        {
          it: 'Lo sfondo della hero mostra codice completo in otto linguaggi, senza riquadri, che galleggia lentamente ai lati del titolo',
          en: 'The hero background shows complete code in eight languages, without frames, slowly floating beside the headline',
        },
        {
          it: 'Uno dei file ha un bug segnalato come in un editor, con la spiegazione sotto la riga',
          en: 'One of the files has a bug flagged like in an editor, with the explanation under the line',
        },
      ],
    },
  },
  {
    version: '0.10.2',
    date: '2026-12-13',
    title: { it: 'Reset password funzionante', en: 'Working password reset' },
    changes: {
      fixed: [
        {
          it: 'Il reset password ora cambia davvero la password usata per accedere',
          en: 'Password reset now actually changes the password used to sign in',
        },
        {
          it: 'Il link di reset che non è più valido porta a richiederne uno nuovo',
          en: 'An expired reset link points you to request a new one',
        },
      ],
      changed: [
        {
          it: 'Lo schema del database include tutte le tabelle, con le regole di accesso',
          en: 'The database schema includes every table, with its access rules',
        },
      ],
      security: [
        {
          it: 'Le richieste di reset password hanno un limite per email e per indirizzo IP, e il link non finisce più nei log del server',
          en: 'Password reset requests are limited per email and per IP address, and the link no longer ends up in server logs',
        },
      ],
    },
  },
  {
    version: '0.10.1',
    date: '2026-12-13',
    title: { it: 'Link di condivisione, codici email e ZIP più sicuri', en: 'Safer share links, email codes and ZIP files' },
    changes: {
      fixed: [
        {
          it: 'I link di condivisione scadono davvero dopo 7 giorni',
          en: 'Share links now actually expire after 7 days',
        },
        {
          it: 'Se Redis non risponde, le richieste non restano più in attesa per secondi',
          en: 'When Redis is down, requests no longer hang for seconds',
        },
      ],
      security: [
        {
          it: 'I link di condivisione accettano solo un’analisi, con limiti di lunghezza e di numero per ora; il proprietario viene dalla sessione',
          en: 'Share links accept only an analysis, with length and hourly limits; the owner comes from the session',
        },
        {
          it: 'Il limite sui codici di accesso via email viene controllato prima dell’invio, anche per indirizzo IP',
          en: 'The email sign-in code limit is checked before sending, also per IP address',
        },
        {
          it: 'L’account viene creato solo dopo la verifica del codice email',
          en: 'The account is created only after the email code is verified',
        },
        {
          it: 'Gli ZIP vengono decompressi a pezzi con un tetto di dimensione: un archivio piccolo non può più esaurire la memoria del server',
          en: 'ZIP files are decompressed in chunks with a size cap: a small archive can no longer exhaust server memory',
        },
      ],
    },
  },
  {
    version: '0.10.0',
    date: '2026-12-13',
    title: { it: 'Guida d’uso, changelog e sicurezza', en: 'User guide, changelog and security' },
    changes: {
      added: [
        {
          it: 'Pagina /docs con la guida completa: chat, file, report, Applica, cassetto, estensione, piani e scorciatoie',
          en: '/docs page with the full guide: chat, files, report, Apply, drawer, extension, plans and shortcuts',
        },
        {
          it: 'Pagina /changelog e file CHANGELOG.md con la cronologia delle versioni',
          en: '/changelog page and CHANGELOG.md file with the version history',
        },
      ],
      changed: [
        {
          it: 'La sezione “Perché sceglierci” parla di “AI generiche” invece di nominare prodotti concorrenti',
          en: 'The “Why choose us” section says “generic AI tools” instead of naming competing products',
        },
      ],
      security: [
        {
          it: 'Le API verificano la sessione con il server di autenticazione invece di fidarsi del cookie',
          en: 'APIs verify the session with the authentication server instead of trusting the cookie',
        },
        {
          it: 'La chiave del provider AI non è più nel codice sorgente',
          en: 'The AI provider key is no longer in the source code',
        },
        {
          it: 'Il codice di collegamento dell’estensione non vale più come accesso alle API',
          en: 'The extension link code no longer works as API access',
        },
        {
          it: 'Il limite giornaliero degli ospiti conta anche per indirizzo IP e il modello AI lo sceglie solo il server',
          en: 'The daily guest limit also counts per IP address, and only the server picks the AI model',
        },
        {
          it: 'Il piano Team non si può più acquistare dal checkout',
          en: 'The Team plan can no longer be bought through checkout',
        },
      ],
    },
  },
  {
    version: '0.9.0',
    date: '2026-10-14',
    title: { it: 'Applica più preciso, streaming stabile', en: 'More precise Apply, stable streaming' },
    changes: {
      changed: [
        {
          it: 'Applica inserisce la modifica nel punto giusto del file invece di sostituire tutto il contenuto',
          en: 'Apply merges the change into the right spot of the file instead of replacing the whole content',
        },
      ],
      fixed: [
        {
          it: 'Le risposte in streaming non perdono più pezzi di testo quando un pacchetto arriva spezzato',
          en: 'Streamed answers no longer drop text when a network chunk arrives split',
        },
        {
          it: 'La chat segue la risposta mentre arriva; se scorri in su compare il pulsante per tornare in fondo',
          en: 'The chat follows the answer as it arrives; scrolling up shows a button to jump back to the bottom',
        },
      ],
    },
  },
  {
    version: '0.8.0',
    date: '2026-09-28',
    title: { it: 'Chat scura, tour iniziale, IT/EN ovunque', en: 'Dark chat, first-run tour, IT/EN everywhere' },
    changes: {
      added: [
        {
          it: 'Tour guidato al primo accesso, con evidenziazione dei punti chiave della chat',
          en: 'Guided tour on first visit, highlighting the key parts of the chat',
        },
        {
          it: 'Selettore di modalità unico, uguale nella demo della home e nella chat',
          en: 'A single mode picker, the same in the home page demo and in the chat',
        },
        {
          it: 'Tutta l’interfaccia è disponibile in italiano e inglese; l’AI risponde nella lingua del messaggio',
          en: 'The whole interface is available in Italian and English; the AI replies in the language of the message',
        },
        {
          it: 'Report più dettagliati e invito all’upgrade quando i crediti finiscono',
          en: 'More detailed reports and an upgrade prompt when credits run out',
        },
        {
          it: 'Demo in home con messaggi in stile chat, streaming e caricamento di file, cartelle, ZIP e GitHub',
          en: 'Home page demo with chat-style messages, streaming and upload of files, folders, ZIP and GitHub',
        },
        {
          it: 'Pagina Feedback: i messaggi arrivano via email al team',
          en: 'Feedback page: messages reach the team by email',
        },
        {
          it: 'Favicon in più formati e web manifest',
          en: 'Favicons in several sizes and a web manifest',
        },
      ],
      changed: [
        {
          it: 'La chat usa solo il tema scuro; il tema chiaro resta sul resto del sito',
          en: 'The chat uses the dark theme only; the light theme stays on the rest of the site',
        },
        {
          it: 'Intestazioni più compatte, sidebar della chat larga 280 px, avatar visibile anche a sidebar chiusa',
          en: 'More compact headers, 280 px chat sidebar, avatar visible with the sidebar closed',
        },
        {
          it: 'Titolo e descrizione del sito riscritti per i motori di ricerca; la sitemap include le guide',
          en: 'Site title and description rewritten for search engines; the sitemap includes the guides',
        },
      ],
      fixed: [
        {
          it: 'Applica modifica solo il file aperto; durante l’elaborazione compare un timer',
          en: 'Apply changes only the open file; a timer shows while the answer is being generated',
        },
        {
          it: 'Il ragionamento interno del modello (tag <think>) non compare più nelle risposte',
          en: 'The model’s internal reasoning (<think> tags) no longer shows in answers',
        },
        {
          it: 'In Impostazioni il pulsante Salva si attiva solo se hai cambiato qualcosa',
          en: 'In Settings the Save button is enabled only when something changed',
        },
        {
          it: 'Nella demo cambiare modalità non rigenera la risposta e lo scroll resta fluido durante lo streaming',
          en: 'In the demo, switching mode no longer regenerates the answer and scrolling stays smooth while streaming',
        },
        {
          it: 'Colori scuri rimasti nel tema chiaro della chat',
          en: 'Leftover dark colors in the chat light theme',
        },
      ],
    },
  },
  {
    version: '0.7.0',
    date: '2026-09-26',
    title: { it: 'Crediti al posto dei token', en: 'Credits instead of tokens' },
    changes: {
      added: [
        {
          it: 'Le card di “Come funziona” portano alle pagine guida',
          en: 'The “How it works” cards link to the guide pages',
        },
        {
          it: 'Modalità Correzione, Revisione e Creazione anche nella demo',
          en: 'Correction, Revision and Creation modes in the demo too',
        },
        {
          it: 'Sidebar dell’editor larga 320 px che puoi fissare aperta; la scelta resta salvata',
          en: '320 px editor sidebar that can be pinned open; the choice is remembered',
        },
      ],
      changed: [
        {
          it: 'Prezzi espressi in crediti: 1 credito = 1.000 token. Free 30, Starter 1.500, Pro 3.000 al mese',
          en: 'Prices expressed in credits: 1 credit = 1,000 tokens. Free 30, Starter 1,500, Pro 3,000 per month',
        },
        {
          it: 'Il campo della chat parte al centro e scende in fondo al primo invio; modalità e upload sono dentro il campo',
          en: 'The chat input starts in the center and moves to the bottom after the first message; modes and uploads live inside it',
        },
        {
          it: 'Le guide hanno indirizzi in inglese; i vecchi indirizzi italiani reindirizzano',
          en: 'Guides have English URLs; the old Italian URLs redirect',
        },
        {
          it: 'Il logout avviene subito, senza finestra di conferma',
          en: 'Logging out happens immediately, without a confirmation dialog',
        },
      ],
      fixed: [
        {
          it: 'Evidenziazione corretta per Java, C, C++, C#, Kotlin, Swift, Fortran, COBOL e Shell, che prima venivano trattati come JavaScript',
          en: 'Correct highlighting for Java, C, C++, C#, Kotlin, Swift, Fortran, COBOL and Shell, previously treated as JavaScript',
        },
        {
          it: 'Editor e risposte lunghe mostrano la barra di scorrimento dopo 30 righe invece di allungare la pagina',
          en: 'Long editors and answers scroll after 30 lines instead of stretching the page',
        },
        {
          it: 'Immagine di anteprima per i social rigenerata a 1200 × 630',
          en: 'Social preview image regenerated at 1200 × 630',
        },
      ],
    },
  },
  {
    version: '0.6.0',
    date: '2026-09-25',
    title: { it: 'Revisione della home', en: 'Home page overhaul' },
    changes: {
      added: [
        {
          it: 'Una pagina guida per ogni passaggio di “Come funziona”',
          en: 'A guide page for each step of “How it works”',
        },
        {
          it: 'Link alla Dashboard accanto a Chat per chi ha fatto l’accesso',
          en: 'Dashboard link next to Chat for signed-in users',
        },
        {
          it: 'Estensione: “Spiega il codice” si attiva solo quando la selezione è davvero codice',
          en: 'Extension: “Explain the code” is enabled only when the selection is actually code',
        },
      ],
      changed: [
        {
          it: 'Hero con un solo pulsante principale e un esempio reale di analisi',
          en: 'Hero with a single primary button and a real analysis example',
        },
        {
          it: 'Prezzi in crediti, piano Team su lista d’attesa, estensione indicata come “In arrivo”',
          en: 'Credit-based pricing, Team plan on a waitlist, extension marked as “Coming soon”',
        },
        {
          it: 'Navbar ridotta all’essenziale, menu utente con due voci, font Inter',
          en: 'Stripped-down navbar, two-item user menu, Inter typeface',
        },
      ],
      fixed: [
        {
          it: 'Dopo il login in produzione non si finisce più su localhost',
          en: 'Signing in on production no longer redirects to localhost',
        },
        {
          it: 'Le risposte dell’AI occupano tutta la larghezza; Applica non chiede più conferma',
          en: 'AI answers use the full width; Apply no longer asks for confirmation',
        },
      ],
      removed: [
        {
          it: 'Emoji dall’interfaccia',
          en: 'Emoji from the interface',
        },
      ],
    },
  },
  {
    version: '0.5.0',
    date: '2026-09-24',
    title: { it: 'Modalità di analisi e limiti per piano', en: 'Analysis modes and plan limits' },
    changes: {
      added: [
        {
          it: 'Modalità Correzione, Revisione e Creazione nella webapp e nell’estensione',
          en: 'Correction, Revision and Creation modes in the web app and the extension',
        },
        {
          it: 'Progetti nella sidebar della chat per organizzare le conversazioni',
          en: 'Projects in the chat sidebar to organize conversations',
        },
        {
          it: 'Esportazione della chat in Markdown o del solo codice, con l’estensione del file giusta',
          en: 'Export the chat as Markdown or only the code, with the right file extension',
        },
        {
          it: 'Cartella e prefisso di esportazione configurabili in Impostazioni',
          en: 'Export folder and prefix configurable in Settings',
        },
        {
          it: 'Risposte in streaming anche nell’estensione',
          en: 'Streaming answers in the extension too',
        },
        {
          it: 'Limiti per piano applicati dal server: numero di file, caratteri, ZIP, GitHub, cronologia, note e modalità',
          en: 'Plan limits enforced by the server: number of files, characters, ZIP, GitHub, history, notes and modes',
        },
      ],
      changed: [
        {
          it: 'Nuovo provider AI compatibile con le API OpenAI',
          en: 'New OpenAI-compatible AI provider',
        },
        {
          it: 'Profilo e impostazioni riuniti in una pagina',
          en: 'Profile and settings merged into one page',
        },
        {
          it: 'Layout adattato a telefoni e schermi ultra-wide',
          en: 'Layout adapted to phones and ultra-wide screens',
        },
      ],
      fixed: [
        {
          it: 'Redirect sbagliato dopo l’autenticazione',
          en: 'Wrong redirect after authentication',
        },
      ],
    },
  },
  {
    version: '0.4.0',
    date: '2026-09-03',
    title: { it: 'Cambio di provider AI', en: 'AI provider switch' },
    changes: {
      changed: [
        {
          it: 'Gemini sostituisce Ollama e OpenAI come motore delle analisi',
          en: 'Gemini replaces Ollama and OpenAI as the analysis engine',
        },
        {
          it: 'Il sito risponde su semplycode.vercel.app; le variabili d’ambiente stanno in un solo file .env',
          en: 'The site is served from semplycode.vercel.app; environment variables live in a single .env file',
        },
      ],
    },
  },
  {
    version: '0.3.0',
    date: '2026-08-28',
    title: { it: 'Pagamenti e prestazioni', en: 'Payments and performance' },
    changes: {
      added: [
        {
          it: 'Un unico schema SQL per configurare Supabase',
          en: 'A single SQL schema to set up Supabase',
        },
      ],
      changed: [
        {
          it: 'Tema scuro e lingua italiana come impostazioni iniziali',
          en: 'Dark theme and Italian as the initial settings',
        },
        {
          it: 'Le sezioni sotto la prima schermata si caricano dopo; immagini in AVIF e WebP; animazioni ridotte se il sistema lo chiede',
          en: 'Sections below the first screen load later; AVIF and WebP images; reduced animations when the system asks for it',
        },
        {
          it: 'Pagina prezzi ridisegnata',
          en: 'Redesigned pricing section',
        },
      ],
      fixed: [
        {
          it: 'La build su Vercel non fallisce più quando mancano le chiavi Stripe',
          en: 'The Vercel build no longer fails when Stripe keys are missing',
        },
      ],
    },
  },
  {
    version: '0.2.0',
    date: '2026-08-13',
    title: { it: 'Cassetto delle note ed estensione collegata', en: 'Notes drawer and linked extension' },
    changes: {
      added: [
        {
          it: 'Cassetto delle note: salvi una spiegazione dalla chat, l’AI la mette in categoria e la collega alle note simili',
          en: 'Notes drawer: save an explanation from the chat, the AI files it in a category and links similar notes',
        },
        {
          it: 'Percorsi di apprendimento e ripasso a intervalli con mini-quiz',
          en: 'Learning paths and spaced review with mini-quizzes',
        },
        {
          it: 'Estensione Chrome collegata all’account: login con codice email, salvataggio nel cassetto, apertura della nota nella webapp',
          en: 'Chrome extension linked to the account: email code sign-in, saving to the drawer, opening the note in the web app',
        },
        {
          it: 'Collegamento dell’estensione dalla webapp con un codice temporaneo, senza ridigitare la password',
          en: 'Link the extension from the web app with a temporary code, without retyping the password',
        },
        {
          it: 'Budget mensile per piano con azzeramento automatico e budget giornaliero per gli ospiti',
          en: 'Monthly budget per plan with automatic reset and a daily budget for guests',
        },
        {
          it: 'Tema chiaro e scuro, FAQ, sitemap e dati strutturati per i motori di ricerca',
          en: 'Light and dark theme, FAQ, sitemap and structured data for search engines',
        },
      ],
      changed: [
        {
          it: 'Il login con codice email resta solo nell’estensione; la webapp usa password, Google o GitHub',
          en: 'Email code sign-in stays in the extension only; the web app uses password, Google or GitHub',
        },
        {
          it: 'I link della navbar e del footer funzionano da qualsiasi pagina',
          en: 'Navbar and footer links work from any page',
        },
      ],
      removed: [
        {
          it: 'I test automatici (Jest e Testing Library) e i relativi script',
          en: 'Automated tests (Jest and Testing Library) and their scripts',
        },
      ],
    },
  },
  {
    version: '0.1.0',
    date: '2026-05-14',
    title: { it: 'Primo playground', en: 'First playground' },
    changes: {
      added: [
        {
          it: 'Editor CodeMirror, caricato solo quando serve, con un campo di testo semplice sui telefoni',
          en: 'CodeMirror editor, loaded on demand, with a plain text field on phones',
        },
        {
          it: 'Bozza salvata in automatico nel browser e con Ctrl/Cmd + S',
          en: 'Draft saved automatically in the browser and with Ctrl/Cmd + S',
        },
        {
          it: 'Analisi con Ctrl/Cmd + Invio',
          en: 'Analyze with Ctrl/Cmd + Enter',
        },
        {
          it: 'Pulsante Applica sotto i suggerimenti dell’AI',
          en: 'Apply button under the AI suggestions',
        },
        {
          it: 'Link di condivisione di un’analisi',
          en: 'Share links for an analysis',
        },
        {
          it: 'Indicatore del piano e delle analisi rimaste',
          en: 'Indicator of the plan and remaining analyses',
        },
        {
          it: 'Finestre di dialogo che tengono il focus e si chiudono con Esc',
          en: 'Dialogs that trap focus and close with Esc',
        },
      ],
    },
  },
];
