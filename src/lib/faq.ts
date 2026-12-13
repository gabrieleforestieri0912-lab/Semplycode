export interface FAQItem {
  question: string;
  answer: string;
}

// Numeri allineati a src/lib/tokenBudget.ts e src/lib/planLimits.ts.
export const faqsIt: FAQItem[] = [
  {
    question: "Come funziona Semplycode?",
    answer:
      "Apri la chat, incolla il codice o carica un file e scegli la modalità. Il report elenca gli errori con la riga, spiega perché succedono e propone il codice corretto. Puoi continuare a chiedere nella stessa chat, esportare il report o condividerlo con un link.",
  },
  {
    question: "Devo registrarmi subito?",
    answer:
      "No. Da ospite hai 30 crediti al giorno, circa 6 analisi, in modalità Correzione. Con un account gratuito hai 30 crediti al mese, la Revisione, la cronologia delle chat e il cassetto delle note.",
  },
  {
    question: "Quali linguaggi sono supportati?",
    answer:
      "JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust, PHP, SQL, CSS, HTML, JSON e altri. Il linguaggio viene riconosciuto da solo.",
  },
  {
    question: "Come vengono trattati i miei dati?",
    answer:
      "Il codice viene inviato al motore AI solo per generare l'analisi. Da ospite non lo salviamo; con un account le chat restano nella tua cronologia e puoi cancellarle quando vuoi. Non vendiamo il tuo codice e non lo usiamo per addestrare modelli: è scritto nella privacy policy, con l'elenco dei fornitori che lo trattano.",
  },
  {
    question: "Posso caricare più file o uno ZIP?",
    answer:
      "Dipende dal piano: 1 file su Free, 3 file e import da GitHub su Starter, 5 file e archivi ZIP su Pro. Ogni file può pesare fino a 100 KB.",
  },
  {
    question: "Qual è la differenza tra i piani?",
    answer:
      "Free: 30 crediti al mese, circa 6 analisi. Starter: 1.500 crediti al mese, più file e GitHub. Pro: 3.000 crediti al mese, ZIP e la modalità Creazione. Team è su lista d'attesa, con una sola fattura per più persone.",
  },
  {
    question: "L'estensione Chrome è disponibile?",
    answer:
      "Non ancora sul Chrome Web Store. Puoi già provarla caricandola a mano: i passaggi sono nella guida d'uso. Permette di analizzare il codice di qualsiasi pagina dal pannello laterale di Chrome.",
  },
  {
    question: "Serve una connessione a internet?",
    answer:
      "Sì, per l'analisi. Puoi scrivere nell'editor anche offline: la bozza resta salvata nel browser e la analizzi quando torni online.",
  },
];

export const faqsEn: FAQItem[] = [
  {
    question: "How does Semplycode work?",
    answer:
      "Open the chat, paste your code or upload a file and pick a mode. The report lists each error with its line, explains why it happens and suggests the corrected code. You can keep asking in the same chat, export the report or share it with a link.",
  },
  {
    question: "Do I need to sign up right away?",
    answer:
      "No. As a guest you get 30 credits a day, about 6 analyses, in Correction mode. A free account gives you 30 credits a month, Revision mode, chat history and the notes drawer.",
  },
  {
    question: "Which languages are supported?",
    answer:
      "JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust, PHP, SQL, CSS, HTML, JSON and more. The language is detected for you.",
  },
  {
    question: "How is my data handled?",
    answer:
      "Your code is sent to the AI engine only to generate the analysis. As a guest we don't store it; with an account your chats stay in your history and you can delete them any time. We don't sell your code and don't use it to train models: it's written in the privacy policy, along with the list of providers that process it.",
  },
  {
    question: "Can I upload multiple files or a ZIP?",
    answer:
      "It depends on your plan: 1 file on Free, 3 files and GitHub import on Starter, 5 files and ZIP archives on Pro. Each file can be up to 100 KB.",
  },
  {
    question: "What's the difference between plans?",
    answer:
      "Free: 30 credits a month, about 6 analyses. Starter: 1,500 credits a month, more files and GitHub. Pro: 3,000 credits a month, ZIP and Creation mode. Team is on a waitlist, with one invoice for several people.",
  },
  {
    question: "Is the Chrome extension available?",
    answer:
      "Not on the Chrome Web Store yet. You can already try it by loading it manually: the steps are in the user guide. It lets you analyze code on any page from Chrome's side panel.",
  },
  {
    question: "Do I need an internet connection?",
    answer:
      "Yes, for the analysis. You can write in the editor offline: the draft stays saved in your browser and you can analyze it once you're back online.",
  },
];

// Alias IT per SEO JSON-LD (StructuredData.tsx importa `faqs`).
export const faqs: FAQItem[] = faqsIt;
