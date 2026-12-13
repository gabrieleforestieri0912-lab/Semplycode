/**
 * Contenuti della guida d'uso (/docs), in italiano e inglese.
 *
 * Markup inline supportato nei testi:
 *   `codice`     → <code>
 *   [[Ctrl]]     → tasto (keycap)
 *   **testo**    → <strong>
 *
 * I numeri (crediti, limiti) vengono da src/lib/tokenBudget.ts e
 * src/lib/planLimits.ts: se cambi quei file, aggiorna anche qui.
 */

export type DocBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'steps'; items: string[] }
  | { type: 'list'; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'figure'; name: 'report' | 'leitner' };

export type DocSection = {
  id: string;
  title: string;
  blocks: DocBlock[];
};

export type DocsCopy = {
  metaTitle: string;
  title: string;
  intro: string;
  tocLabel: string;
  updated: string;
  changelogLink: string;
  feedbackLead: string;
  feedbackLink: string;
  sections: DocSection[];
  figures: {
    reportCaption: string;
    reportFile: string;
    reportHeadings: { errors: string; why: string; fix: string };
    reportError: string;
    reportWhy: string;
    leitnerCaption: string;
    leitnerBox: string;
    leitnerDays: (d: number) => string;
    leitnerNew: string;
    leitnerWrong: string;
  };
};

const it: DocsCopy = {
  metaTitle: 'Guida d’uso',
  title: 'Come usare Semplycode',
  intro:
    'Semplycode legge il tuo codice, trova gli errori e te li spiega in italiano, citando la riga. Questa guida copre la chat, il caricamento dei file, il report, il cassetto delle note, l’estensione Chrome e i piani.',
  tocLabel: 'In questa pagina',
  updated: 'Aggiornata alla versione 0.10.2',
  changelogLink: 'Cosa è cambiato',
  feedbackLead: 'Manca qualcosa o una risposta non torna?',
  feedbackLink: 'Scrivici dal Feedback',
  sections: [
    {
      id: 'primi-passi',
      title: 'Primi passi',
      blocks: [
        {
          type: 'p',
          text: 'Puoi provare Semplycode senza account dalla demo in home o dalla Chat. Con un account gratuito le chat restano salvate e puoi usare il cassetto delle note.',
        },
        {
          type: 'steps',
          items: [
            'Apri **Chat AI** dalla barra in alto.',
            'Incolla il codice nell’editor, oppure trascina un file nella finestra.',
            'Scegli la modalità nel campo in basso: **Correzione** se vuoi solo i fix, **Revisione** se vuoi anche consigli su struttura e stile.',
            'Premi [[Invio]] nel campo, oppure [[Ctrl]] + [[Invio]] dall’editor.',
            'Leggi il report e premi **Applica** sul blocco di codice corretto per portarlo nel file.',
          ],
        },
        {
          type: 'p',
          text: 'Per creare un account vai su `/register`. Puoi accedere con email e password, con Google o con GitHub.',
        },
      ],
    },
    {
      id: 'chat',
      title: 'Analizzare il codice nella chat',
      blocks: [
        {
          type: 'p',
          text: 'La chat ha due parti: l’editor con il codice e la conversazione con l’AI. L’AI vede sempre il codice del file aperto, quindi puoi fare domande come “perché qui va in errore?” senza incollarlo di nuovo.',
        },
        { type: 'h3', text: 'Le tre modalità' },
        {
          type: 'table',
          head: ['Modalità', 'Cosa fa', 'Piani'],
          rows: [
            ['Correzione', 'Corregge errori di sintassi, logica e runtime. Lascia la struttura com’è.', 'Tutti, anche senza account'],
            ['Revisione', 'Oltre ai fix: nomi, duplicazioni, leggibilità, prestazioni e sicurezza.', 'Free, Starter, Pro'],
            ['Creazione', 'Scrive codice nuovo a partire dalla tua richiesta.', 'Pro'],
          ],
        },
        {
          type: 'p',
          text: 'Sotto il campo trovi alcune domande pronte: “Trova bug”, “Ottimizza”, “Spiega codice”, “Suggerisci fix”. Un clic le invia con il codice corrente.',
        },
        { type: 'h3', text: 'Errori e stack trace' },
        {
          type: 'p',
          text: 'Se hai un messaggio d’errore dal terminale, incollalo insieme al codice. L’AI collega l’errore alle righe del tuo file e parte da lì.',
        },
        {
          type: 'p',
          text: 'L’AI risponde nella lingua in cui scrivi: una domanda in inglese riceve una risposta in inglese.',
        },
      ],
    },
    {
      id: 'file',
      title: 'File, cartelle, ZIP e GitHub',
      blocks: [
        {
          type: 'p',
          text: 'Oltre a incollare, puoi trascinare file o un’intera cartella nella chat. Ogni file si apre come scheda nell’editor. Le cartelle `node_modules` e `.git` vengono saltate.',
        },
        {
          type: 'list',
          items: [
            '**File e cartelle**: trascinali nella finestra o usa **Allega file** nel campo.',
            '**ZIP**: viene estratto sul server e i file si aprono come schede. Disponibile su Pro.',
            '**GitHub**: incolla l’indirizzo di un file su `github.com` o `raw.githubusercontent.com`. Un file per volta, da Starter in su.',
          ],
        },
        {
          type: 'table',
          head: ['Piano', 'File insieme', 'Caratteri per file', 'Caratteri in totale', 'ZIP', 'GitHub'],
          rows: [
            ['Ospite', '1', '8.000', '8.000', 'No', 'No'],
            ['Free', '1', '10.000', '12.000', 'No', 'No'],
            ['Starter', '3', '30.000', '40.000', 'No', 'Sì'],
            ['Pro', '5', '80.000', '120.000', 'Sì', 'Sì'],
          ],
        },
        {
          type: 'note',
          text: 'Se un file supera il limite, togli le parti che non c’entrano con il problema (dati di esempio, codice generato) oppure dividilo in più file.',
        },
      ],
    },
    {
      id: 'report',
      title: 'Leggere il report',
      blocks: [
        {
          type: 'p',
          text: 'Ogni risposta segue la stessa struttura, così sai dove guardare: gli errori trovati con la riga, la spiegazione di causa ed effetto, il codice corretto da copiare o applicare.',
        },
        { type: 'figure', name: 'report' },
        {
          type: 'p',
          text: 'Quando il codice supera le 50 righe, l’AI cita sempre il numero di riga. Controlla che corrisponda: se hai modificato il file dopo l’analisi, i numeri possono essere sfasati.',
        },
        {
          type: 'p',
          text: 'Puoi continuare la conversazione per chiedere il perché di un fix o una variante. Ogni messaggio dell’AI ha le azioni **Copia**, **Salva nel cassetto** e, sui blocchi di codice, **Applica**.',
        },
      ],
    },
    {
      id: 'applica',
      title: 'Applicare le modifiche',
      blocks: [
        {
          type: 'p',
          text: '**Applica** porta il blocco di codice dell’AI nel file aperto nell’editor. Semplycode cerca la funzione o il blocco corrispondente e sostituisce solo quello, lasciando intatto il resto del file.',
        },
        {
          type: 'list',
          items: [
            'Applica agisce solo sulla scheda attiva: se hai più file aperti, seleziona prima quello giusto.',
            'Nei file molto corti, o quando il suggerimento copre quasi tutto il file, il contenuto viene sostituito per intero.',
            'Dopo aver applicato, rileggi il punto modificato prima di copiare il file nel tuo progetto.',
          ],
        },
        {
          type: 'note',
          text: 'La bozza dell’editor resta salvata nel browser. Premi [[Ctrl]] + [[S]] ([[Cmd]] + [[S]] su Mac) per salvarla subito.',
        },
      ],
    },
    {
      id: 'chat-salvate',
      title: 'Cronologia, progetti, esportazione e condivisione',
      blocks: [
        {
          type: 'p',
          text: 'Con un account ogni chat viene salvata nella barra laterale. Il titolo viene scelto in automatico e puoi rinominarlo.',
        },
        {
          type: 'list',
          items: [
            '**Progetti**: crea un progetto con nome e colore e sposta lì le chat che riguardano lo stesso lavoro. Se elimini il progetto, le chat tornano in “Senza progetto”.',
            '**Esporta chat**: scarica tutta la conversazione in Markdown (`.md`).',
            '**Esporta solo codice**: scarica il codice con l’estensione giusta per il linguaggio, per esempio `.py` o `.ts`.',
            '**Condividi analisi**: crea un link che chiunque può aprire anche senza account.',
          ],
        },
        {
          type: 'p',
          text: 'In **Impostazioni → Esportazione** puoi indicare una cartella preferita e aggiungere il nome della cartella come prefisso dei file scaricati.',
        },
        {
          type: 'table',
          head: ['Piano', 'Chat salvate', 'Note nel cassetto'],
          rows: [
            ['Ospite', 'Nessuna', 'Nessuna'],
            ['Free', '10', '20'],
            ['Starter', '50', '100'],
            ['Pro', '200', '500'],
          ],
        },
      ],
    },
    {
      id: 'cassetto',
      title: 'Il cassetto delle note',
      blocks: [
        {
          type: 'p',
          text: 'Il cassetto raccoglie le spiegazioni che vuoi ricordare. Premi **Salva nel cassetto** sotto una risposta: la nota viene salvata subito con il codice e la spiegazione, poi l’AI le assegna le categorie in background.',
        },
        {
          type: 'list',
          items: [
            '**Categorie**: compaiono nella colonna a sinistra. Una nota appena salvata resta “In attesa di categorie” per qualche secondo.',
            '**Ricerca**: cerca nel titolo e nel testo delle note.',
            '**Note correlate**: nel dettaglio di una nota trovi quelle sullo stesso argomento.',
            '**Percorsi**: quando hai più note sullo stesso tema, Semplycode ti propone di raggrupparle in un percorso da ripassare insieme.',
          ],
        },
        { type: 'h3', text: 'Ripasso' },
        {
          type: 'p',
          text: 'Apri una nota e premi **Ripassa ora**: l’AI prepara un mini-quiz sul contenuto. Se rispondi bene, la nota sale di uno scomparto e torna da ripassare più avanti. Se sbagli, scende di uno e torna domani.',
        },
        { type: 'figure', name: 'leitner' },
        {
          type: 'p',
          text: 'Le note da ripassare oggi sono nella vista **Da ripassare**. Il cassetto è lo stesso nella webapp e nell’estensione: una nota salvata da una parte compare anche nell’altra.',
        },
      ],
    },
    {
      id: 'estensione',
      title: 'Estensione Chrome',
      blocks: [
        {
          type: 'p',
          text: 'L’estensione apre Semplycode nel pannello laterale di Chrome, così puoi analizzare codice trovato su una pagina (documentazione, Stack Overflow, una pull request) senza copiarlo altrove.',
        },
        {
          type: 'note',
          text: 'L’estensione non è ancora sul Chrome Web Store. Per provarla adesso devi caricarla a mano dalla cartella `extension` del progetto.',
        },
        { type: 'h3', text: 'Installazione manuale' },
        {
          type: 'steps',
          items: [
            'Apri `chrome://extensions` in Chrome.',
            'Attiva **Modalità sviluppatore** in alto a destra.',
            'Premi **Carica estensione non pacchettizzata** e scegli la cartella `extension`.',
            'Fissa l’icona di Semplycode nella barra delle estensioni e cliccala per aprire il pannello.',
          ],
        },
        { type: 'h3', text: 'Accesso' },
        {
          type: 'p',
          text: 'Nel pannello inserisci la tua email e premi **Invia codice di accesso**. Ti arriva un codice di 6 cifre: scrivilo e premi **Verifica codice**. L’accesso dura 30 giorni.',
        },
        { type: 'h3', text: 'Lingua' },
        {
          type: 'p',
          text: 'L’estensione è in italiano e in inglese. Usa la lingua che hai scelto nella webapp; se non hai ancora aperto la webapp, quella di Chrome. Il pulsante **IT**/**EN** nella barra laterale del pannello la cambia solo per l’estensione, finché non scegli un’altra lingua nella webapp.',
        },
        { type: 'h3', text: 'Uso' },
        {
          type: 'list',
          items: [
            'Seleziona del codice su una pagina, clic destro, **Spiega con Semplycode AI**. Il pannello si apre con il codice già nell’editor.',
            'Nel pannello hai le stesse modalità della webapp; sotto la risposta trovi **Salva nel cassetto** e **Copia**. Da una nota puoi aprirla nella webapp.',
            'La scheda Cassetto mostra le tue note; il pulsante [[?]] fa ripartire il tour guidato.',
          ],
        },
      ],
    },
    {
      id: 'piani',
      title: 'Piani e crediti',
      blocks: [
        {
          type: 'p',
          text: 'Ogni analisi consuma crediti in base alla lunghezza del codice e della risposta. Un credito vale 1.000 token, cioè circa 4.000 caratteri tra domanda e risposta. Un’analisi tipica costa circa 5 crediti.',
        },
        {
          type: 'table',
          head: ['Piano', 'Prezzo', 'Crediti', 'Circa'],
          rows: [
            ['Ospite', 'Gratis, senza account', '30 al giorno', '6 analisi al giorno'],
            ['Free', '0 €', '30 al mese', '6 analisi al mese'],
            ['Starter', '4,99 € al mese, 3,99 € con il piano annuale', '1.500 al mese', '300 analisi'],
            ['Pro', '7,99 € al mese, 6,39 € con il piano annuale', '3.000 al mese', '600 analisi'],
            ['Team', 'Lista d’attesa', 'Da concordare', ''],
          ],
        },
        {
          type: 'list',
          items: [
            'I crediti mensili si azzerano all’inizio di ogni mese di calendario.',
            'Il saldo è nella Dashboard e nel badge accanto alla chat.',
            'Quando i crediti finiscono, la chat te lo dice e ti propone l’upgrade. Le chat e le note restano disponibili.',
            'Per cambiare piano vai su **Prezzi** in home: il pagamento passa da Stripe.',
          ],
        },
      ],
    },
    {
      id: 'scorciatoie',
      title: 'Scorciatoie da tastiera',
      blocks: [
        {
          type: 'table',
          head: ['Tasti', 'Dove', 'Cosa fa'],
          rows: [
            ['[[Invio]]', 'Campo della chat', 'Invia il messaggio'],
            ['[[Maiusc]] + [[Invio]]', 'Campo della chat', 'Va a capo'],
            ['[[Ctrl]] + [[Invio]]', 'Ovunque nella chat', 'Analizza il codice nell’editor'],
            ['[[Ctrl]] + [[S]]', 'Ovunque nella chat', 'Salva la bozza nel browser'],
            ['[[Esc]]', 'Menu, pannelli e finestre', 'Chiude'],
          ],
        },
        { type: 'p', text: 'Su Mac usa [[Cmd]] al posto di [[Ctrl]].' },
      ],
    },
    {
      id: 'account',
      title: 'Account e impostazioni',
      blocks: [
        {
          type: 'list',
          items: [
            '**Impostazioni**: nome e cognome, cartella di esportazione, lingua e tema. L’email non si può cambiare.',
            '**Dashboard**: piano attivo, crediti usati nel mese e attività recente.',
            '**Lingua**: italiano o inglese. Al primo accesso viene scelta in base al browser.',
            '**Tema**: chiaro o scuro per il sito; la chat usa sempre il tema scuro.',
          ],
        },
      ],
    },
    {
      id: 'supporto',
      title: 'Supporto',
      blocks: [
        {
          type: 'p',
          text: 'Per un problema o una domanda apri **Impostazioni → Contatta il supporto**, oppure vai su `/feedback?topic=support`. Se hai fatto l’accesso, la richiesta porta con sé l’email del tuo account e il tuo piano.',
        },
        {
          type: 'table',
          head: ['Piano', 'Supporto'],
          rows: [
            ['Ospite e Free', 'Modulo di contatto: rispondiamo appena possibile'],
            ['Starter', 'Via email: rispondiamo all’indirizzo del tuo account'],
            ['Pro', 'Prioritario: le richieste arrivano marcate come prioritarie e si leggono per prime'],
          ],
        },
      ],
    },
    {
      id: 'problemi',
      title: 'Problemi comuni',
      blocks: [
        { type: 'h3', text: '“Limite raggiunto”' },
        {
          type: 'p',
          text: 'Hai finito i crediti del giorno (ospite) o del mese (account). Da ospite puoi creare un account gratuito; con un account puoi aspettare il mese successivo o passare a Starter o Pro.',
        },
        { type: 'h3', text: 'Il file non viene caricato' },
        {
          type: 'p',
          text: 'Controlla il limite di caratteri del tuo piano nella tabella della sezione File. Per ZIP e GitHub serve il piano indicato.',
        },
        { type: 'h3', text: 'Applica ha modificato il punto sbagliato' },
        {
          type: 'p',
          text: 'Controlla di essere sulla scheda giusta. Se il risultato non va, copia il blocco dal report e incollalo a mano: il report resta disponibile nella chat.',
        },
        { type: 'h3', text: 'La risposta si interrompe a metà' },
        {
          type: 'p',
          text: 'Può succedere se la connessione cade durante lo streaming. Chiedi all’AI di continuare o invia di nuovo la domanda.',
        },
        { type: 'h3', text: 'L’estensione dice che la sessione è scaduta' },
        {
          type: 'p',
          text: 'L’accesso dall’estensione dura 30 giorni. Richiedi un nuovo codice dal pannello.',
        },
      ],
    },
  ],
  figures: {
    reportCaption: 'Struttura di un report: errori con la riga, causa, codice corretto',
    reportFile: 'carrello.js',
    reportHeadings: { errors: 'Errori trovati', why: 'Spiegazione', fix: 'Codice corretto' },
    reportError: 'Il ciclo usa `<=` e legge un elemento oltre la fine dell’array',
    reportWhy: 'Gli indici vanno da 0 a `length - 1`. All’ultimo giro `carrello[i]` è `undefined` e leggere `.prezzo` genera un `TypeError`.',
    leitnerCaption: 'Dopo quanto torna da ripassare una nota, in base allo scomparto',
    leitnerBox: 'Scomparto',
    leitnerDays: (d) => (d === 1 ? '1 giorno' : `${d} giorni`),
    leitnerNew: 'Nota nuova: primo ripasso quando premi Ripassa ora',
    leitnerWrong: 'Risposta sbagliata: scende di uno scomparto e torna domani',
  },
};

const en: DocsCopy = {
  metaTitle: 'User guide',
  title: 'How to use Semplycode',
  intro:
    'Semplycode reads your code, finds the errors and explains them in plain language, citing the line. This guide covers the chat, uploading files, the report, the notes drawer, the Chrome extension and the plans.',
  tocLabel: 'On this page',
  updated: 'Up to date with version 0.10.2',
  changelogLink: 'What changed',
  feedbackLead: 'Something missing, or an answer that doesn’t add up?',
  feedbackLink: 'Tell us via Feedback',
  sections: [
    {
      id: 'primi-passi',
      title: 'Getting started',
      blocks: [
        {
          type: 'p',
          text: 'You can try Semplycode without an account from the home page demo or from the Chat. With a free account your chats are saved and you can use the notes drawer.',
        },
        {
          type: 'steps',
          items: [
            'Open **Chat AI** from the top bar.',
            'Paste code into the editor, or drop a file onto the window.',
            'Pick the mode in the input at the bottom: **Correction** for fixes only, **Revision** for advice on structure and style as well.',
            'Press [[Enter]] in the input, or [[Ctrl]] + [[Enter]] from the editor.',
            'Read the report and press **Apply** on the corrected code block to bring it into the file.',
          ],
        },
        {
          type: 'p',
          text: 'To create an account go to `/register`. You can sign in with email and password, Google or GitHub.',
        },
      ],
    },
    {
      id: 'chat',
      title: 'Analyzing code in the chat',
      blocks: [
        {
          type: 'p',
          text: 'The chat has two parts: the editor with your code and the conversation with the AI. The AI always sees the code of the open file, so you can ask “why does this fail?” without pasting it again.',
        },
        { type: 'h3', text: 'The three modes' },
        {
          type: 'table',
          head: ['Mode', 'What it does', 'Plans'],
          rows: [
            ['Correction', 'Fixes syntax, logic and runtime errors. Keeps the structure as it is.', 'All, even without an account'],
            ['Revision', 'Fixes plus naming, duplication, readability, performance and security.', 'Free, Starter, Pro'],
            ['Creation', 'Writes new code from your request.', 'Pro'],
          ],
        },
        {
          type: 'p',
          text: 'Below the input there are ready-made questions: “Find bugs”, “Optimize”, “Explain code”, “Suggest fixes”. One click sends them with the current code.',
        },
        { type: 'h3', text: 'Errors and stack traces' },
        {
          type: 'p',
          text: 'If you have an error message from the terminal, paste it together with the code. The AI maps the error to the lines of your file and starts from there.',
        },
        {
          type: 'p',
          text: 'The AI replies in the language you write in: a question in Italian gets an answer in Italian.',
        },
      ],
    },
    {
      id: 'file',
      title: 'Files, folders, ZIP and GitHub',
      blocks: [
        {
          type: 'p',
          text: 'Besides pasting, you can drop files or a whole folder onto the chat. Each file opens as a tab in the editor. The `node_modules` and `.git` folders are skipped.',
        },
        {
          type: 'list',
          items: [
            '**Files and folders**: drop them on the window or use **Attach file** in the input.',
            '**ZIP**: extracted on the server, files open as tabs. Available on Pro.',
            '**GitHub**: paste the address of a file on `github.com` or `raw.githubusercontent.com`. One file at a time, from Starter up.',
          ],
        },
        {
          type: 'table',
          head: ['Plan', 'Files at once', 'Characters per file', 'Characters in total', 'ZIP', 'GitHub'],
          rows: [
            ['Guest', '1', '8,000', '8,000', 'No', 'No'],
            ['Free', '1', '10,000', '12,000', 'No', 'No'],
            ['Starter', '3', '30,000', '40,000', 'No', 'Yes'],
            ['Pro', '5', '80,000', '120,000', 'Yes', 'Yes'],
          ],
        },
        {
          type: 'note',
          text: 'If a file is over the limit, remove the parts unrelated to the problem (sample data, generated code) or split it into several files.',
        },
      ],
    },
    {
      id: 'report',
      title: 'Reading the report',
      blocks: [
        {
          type: 'p',
          text: 'Every answer follows the same structure, so you know where to look: the errors found with their line, the cause-and-effect explanation, the corrected code to copy or apply.',
        },
        { type: 'figure', name: 'report' },
        {
          type: 'p',
          text: 'When the code is longer than 50 lines, the AI always cites the line number. Check that it matches: if you edited the file after the analysis, the numbers may be off.',
        },
        {
          type: 'p',
          text: 'You can keep the conversation going to ask why a fix works or for a variant. Every AI message has **Copy** and **Save to drawer**, and code blocks have **Apply**.',
        },
      ],
    },
    {
      id: 'applica',
      title: 'Applying changes',
      blocks: [
        {
          type: 'p',
          text: '**Apply** brings the AI’s code block into the file open in the editor. Semplycode looks for the matching function or block and replaces only that, leaving the rest of the file untouched.',
        },
        {
          type: 'list',
          items: [
            'Apply works on the active tab only: with several files open, select the right one first.',
            'In very short files, or when the suggestion covers almost the whole file, the content is replaced entirely.',
            'After applying, reread the changed spot before copying the file into your project.',
          ],
        },
        {
          type: 'note',
          text: 'The editor draft stays saved in the browser. Press [[Ctrl]] + [[S]] ([[Cmd]] + [[S]] on Mac) to save it right away.',
        },
      ],
    },
    {
      id: 'chat-salvate',
      title: 'History, projects, export and sharing',
      blocks: [
        {
          type: 'p',
          text: 'With an account every chat is saved in the sidebar. The title is picked automatically and you can rename it.',
        },
        {
          type: 'list',
          items: [
            '**Projects**: create a project with a name and a color and move chats about the same work there. If you delete the project, its chats go back to “No project”.',
            '**Export chat**: download the whole conversation as Markdown (`.md`).',
            '**Export code only**: download the code with the right extension for its language, for example `.py` or `.ts`.',
            '**Share analysis**: create a link anyone can open, even without an account.',
          ],
        },
        {
          type: 'p',
          text: 'In **Settings → Export** you can set a preferred folder and add the folder name as a prefix to downloaded files.',
        },
        {
          type: 'table',
          head: ['Plan', 'Saved chats', 'Notes in the drawer'],
          rows: [
            ['Guest', 'None', 'None'],
            ['Free', '10', '20'],
            ['Starter', '50', '100'],
            ['Pro', '200', '500'],
          ],
        },
      ],
    },
    {
      id: 'cassetto',
      title: 'The notes drawer',
      blocks: [
        {
          type: 'p',
          text: 'The drawer collects the explanations you want to remember. Press **Save to drawer** under an answer: the note is saved right away with the code and the explanation, then the AI assigns its categories in the background.',
        },
        {
          type: 'list',
          items: [
            '**Categories**: they appear in the left column. A freshly saved note stays “Pending categories” for a few seconds.',
            '**Search**: looks through note titles and text.',
            '**Related notes**: a note’s detail view lists the ones on the same topic.',
            '**Paths**: when you have several notes on the same topic, Semplycode suggests grouping them into a path to review together.',
          ],
        },
        { type: 'h3', text: 'Review' },
        {
          type: 'p',
          text: 'Open a note and press **Review now**: the AI prepares a mini-quiz on its content. If you answer correctly, the note moves up one box and comes back for review later. If you get it wrong, it moves down one box and comes back tomorrow.',
        },
        { type: 'figure', name: 'leitner' },
        {
          type: 'p',
          text: 'Notes due today are in the **To review** view. The drawer is the same in the web app and the extension: a note saved in one shows up in the other.',
        },
      ],
    },
    {
      id: 'estensione',
      title: 'Chrome extension',
      blocks: [
        {
          type: 'p',
          text: 'The extension opens Semplycode in Chrome’s side panel, so you can analyze code found on a page (documentation, Stack Overflow, a pull request) without copying it elsewhere.',
        },
        {
          type: 'note',
          text: 'The extension is not on the Chrome Web Store yet. To try it now, load it manually from the project’s `extension` folder.',
        },
        { type: 'h3', text: 'Manual install' },
        {
          type: 'steps',
          items: [
            'Open `chrome://extensions` in Chrome.',
            'Turn on **Developer mode** in the top right corner.',
            'Press **Load unpacked** and pick the `extension` folder.',
            'Pin the Semplycode icon in the extensions bar and click it to open the panel.',
          ],
        },
        { type: 'h3', text: 'Signing in' },
        {
          type: 'p',
          text: 'In the panel enter your email and press **Send sign-in code**. You get a 6-digit code: type it and press **Verify code**. The session lasts 30 days.',
        },
        { type: 'h3', text: 'Language' },
        {
          type: 'p',
          text: 'The extension is in Italian and English. It uses the language you picked in the web app or, if you haven’t opened the web app yet, Chrome’s. The **IT**/**EN** button in the panel’s sidebar changes it for the extension only, until you pick another language in the web app.',
        },
        { type: 'h3', text: 'Using it' },
        {
          type: 'list',
          items: [
            'Select code on a page, right-click, **Explain with Semplycode AI**. The panel opens with the code already in the editor.',
            'The panel has the same modes as the web app; under the answer you find **Save to drawer** and **Copy**. From a note you can open it in the web app.',
            'The Drawer tab shows your notes; the [[?]] button replays the guided tour.',
          ],
        },
      ],
    },
    {
      id: 'piani',
      title: 'Plans and credits',
      blocks: [
        {
          type: 'p',
          text: 'Each analysis uses credits based on the length of the code and the answer. One credit is 1,000 tokens, about 4,000 characters of question and answer. A typical analysis costs about 5 credits.',
        },
        {
          type: 'table',
          head: ['Plan', 'Price', 'Credits', 'Roughly'],
          rows: [
            ['Guest', 'Free, no account', '30 per day', '6 analyses per day'],
            ['Free', '€0', '30 per month', '6 analyses per month'],
            ['Starter', '€4.99 per month, €3.99 on the yearly plan', '1,500 per month', '300 analyses'],
            ['Pro', '€7.99 per month, €6.39 on the yearly plan', '3,000 per month', '600 analyses'],
            ['Team', 'Waitlist', 'By agreement', ''],
          ],
        },
        {
          type: 'list',
          items: [
            'Monthly credits reset at the start of each calendar month.',
            'Your balance is in the Dashboard and in the badge next to the chat.',
            'When credits run out, the chat tells you and offers an upgrade. Chats and notes stay available.',
            'To change plan go to **Pricing** on the home page: payment goes through Stripe.',
          ],
        },
      ],
    },
    {
      id: 'scorciatoie',
      title: 'Keyboard shortcuts',
      blocks: [
        {
          type: 'table',
          head: ['Keys', 'Where', 'What it does'],
          rows: [
            ['[[Enter]]', 'Chat input', 'Sends the message'],
            ['[[Shift]] + [[Enter]]', 'Chat input', 'New line'],
            ['[[Ctrl]] + [[Enter]]', 'Anywhere in the chat', 'Analyzes the code in the editor'],
            ['[[Ctrl]] + [[S]]', 'Anywhere in the chat', 'Saves the draft in the browser'],
            ['[[Esc]]', 'Menus, panels and dialogs', 'Closes'],
          ],
        },
        { type: 'p', text: 'On Mac use [[Cmd]] instead of [[Ctrl]].' },
      ],
    },
    {
      id: 'account',
      title: 'Account and settings',
      blocks: [
        {
          type: 'list',
          items: [
            '**Settings**: first and last name, export folder, language and theme. The email can’t be changed.',
            '**Dashboard**: active plan, credits used this month and recent activity.',
            '**Language**: Italian or English. On your first visit it follows the browser.',
            '**Theme**: light or dark for the site; the chat always uses the dark theme.',
          ],
        },
      ],
    },
    {
      id: 'supporto',
      title: 'Support',
      blocks: [
        {
          type: 'p',
          text: 'For a problem or a question open **Settings → Contact support**, or go to `/feedback?topic=support`. If you are signed in, the request carries your account email and your plan.',
        },
        {
          type: 'table',
          head: ['Plan', 'Support'],
          rows: [
            ['Guest and Free', 'Contact form: we reply as soon as we can'],
            ['Starter', 'By email: we reply to your account address'],
            ['Pro', 'Priority: requests arrive marked as priority and are read first'],
          ],
        },
      ],
    },
    {
      id: 'problemi',
      title: 'Common problems',
      blocks: [
        { type: 'h3', text: '“Limit reached”' },
        {
          type: 'p',
          text: 'You used up the credits for the day (guest) or the month (account). As a guest you can create a free account; with an account you can wait for next month or move to Starter or Pro.',
        },
        { type: 'h3', text: 'The file won’t upload' },
        {
          type: 'p',
          text: 'Check your plan’s character limit in the table in the Files section. ZIP and GitHub need the plan shown there.',
        },
        { type: 'h3', text: 'Apply changed the wrong spot' },
        {
          type: 'p',
          text: 'Make sure you are on the right tab. If the result is off, copy the block from the report and paste it by hand: the report stays in the chat.',
        },
        { type: 'h3', text: 'The answer stops halfway' },
        {
          type: 'p',
          text: 'This can happen if the connection drops during streaming. Ask the AI to continue or send the question again.',
        },
        { type: 'h3', text: 'The extension says the session expired' },
        {
          type: 'p',
          text: 'Extension sessions last 30 days. Request a new code from the panel.',
        },
      ],
    },
  ],
  figures: {
    reportCaption: 'Structure of a report: errors with their line, cause, corrected code',
    reportFile: 'cart.js',
    reportHeadings: { errors: 'Errors found', why: 'Explanation', fix: 'Corrected code' },
    reportError: 'The loop uses `<=` and reads one element past the end of the array',
    reportWhy: 'Indexes go from 0 to `length - 1`. On the last pass `cart[i]` is `undefined` and reading `.price` throws a `TypeError`.',
    leitnerCaption: 'How long until a note comes back for review, by box',
    leitnerBox: 'Box',
    leitnerDays: (d) => (d === 1 ? '1 day' : `${d} days`),
    leitnerNew: 'New note: first review when you press Review now',
    leitnerWrong: 'Wrong answer: down one box, back tomorrow',
  },
};

export const DOCS: Record<'it' | 'en', DocsCopy> = { it, en };
