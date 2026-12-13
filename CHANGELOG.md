# Changelog

Tutte le modifiche rilevanti di Semplycode. Il formato segue [Keep a Changelog](https://keepachangelog.com/it/1.1.0/) e il progetto usa il [versionamento semantico](https://semver.org/lang/it/).

Le versioni fino alla 0.9.0 sono state ricostruite a posteriori dalla cronologia git, raggruppando i commit per data e tema. La stessa cronologia, in italiano e inglese, è visibile su [/changelog](https://semplycode.vercel.app/changelog); la fonte è `src/lib/docs/changelog.ts`.

## [Non rilasciato]

Home rinnovata, tema chiaro di default

### Aggiunto

- Dashboard nuova, costruita sulle tue chat: errori più frequenti con un consiglio per ciascuno, gravità, linguaggi, modalità, orari, attività dell’ultimo anno e andamento degli errori rispetto al mese scorso
- Pagina /pricing con i piani, raggiungibile anche dopo l’accesso
- Barra dei crediti nella chat: una minimappa in cui ogni riga è un’analisi, con il dettaglio di crediti, analisi rimaste e azzeramento
- Tutto il sito in inglese: privacy, termini, pagine 404 ed errore, titolo della scheda, messaggi della chat e degli errori, testi dell’export
- Supporto per piano: le richieste da Starter arrivano con l’email dell’account per la risposta, quelle da Pro marcate come prioritarie
- Link “Contatta il supporto” nelle Impostazioni e sezione Supporto nella guida
- Estensione Chrome in italiano e inglese: pannello, menu del tasto destro e tour seguono la lingua scelta nella webapp o, in mancanza, quella di Chrome; il pulsante IT/EN del pannello la cambia

### Modificato

- Dopo l’accesso si resta nel workspace: home, login e registrazione portano alla chat, e la barra mostra i link del workspace
- Nuovo avatar della chat demo: le graffe del marchio, con un cursore che lampeggia mentre l’AI scrive
- Il codice sullo sfondo della home è tutto corretto: niente bug, import o funzioni mancanti
- Privacy policy riscritta: cosa salviamo e per quanto, quali fornitori trattano i dati, e l’impegno a non vendere il codice né usarlo per addestrare modelli
- Barra di navigazione fissa in alto, senza animazioni
- Sezioni della home riscritte: testi concreti, niente sfumature, bagliori o etichette in maiuscolo, contrasto leggibile sia in chiaro sia in scuro
- Lo sfondo della hero mostra codice completo in otto linguaggi, senza riquadri, che galleggia lentamente ai lati del titolo
- Uno dei file ha un bug segnalato come in un editor, con la spiegazione sotto la riga

### Corretto

- I titoli delle chat seguono la lingua del primo messaggio invece di essere sempre in italiano
- I messaggi sui limiti della chat riportano i crediti reali (prima promettevano 10 analisi al giorno)
- La home si apre sempre in tema chiaro, a meno che tu non abbia scelto lo scuro nelle impostazioni: prima, dopo aver usato la chat, restava scura
- Prezzi, FAQ e sezioni della home riportano i limiti reali dei piani (ospiti: circa 6 analisi al giorno, non 3; file e ZIP per piano)
- Il menu account non mostra più il badge Pro a chi non ha il piano Pro

## [0.10.2] - 2026-12-13

Reset password funzionante

### Modificato

- Lo schema del database include tutte le tabelle, con le regole di accesso

### Corretto

- Il reset password ora cambia davvero la password usata per accedere
- Il link di reset che non è più valido porta a richiederne uno nuovo

### Sicurezza

- Le richieste di reset password hanno un limite per email e per indirizzo IP, e il link non finisce più nei log del server

## [0.10.1] - 2026-12-13

Link di condivisione, codici email e ZIP più sicuri

### Corretto

- I link di condivisione scadono davvero dopo 7 giorni
- Se Redis non risponde, le richieste non restano più in attesa per secondi

### Sicurezza

- I link di condivisione accettano solo un’analisi, con limiti di lunghezza e di numero per ora; il proprietario viene dalla sessione
- Il limite sui codici di accesso via email viene controllato prima dell’invio, anche per indirizzo IP
- L’account viene creato solo dopo la verifica del codice email
- Gli ZIP vengono decompressi a pezzi con un tetto di dimensione: un archivio piccolo non può più esaurire la memoria del server

## [0.10.0] - 2026-12-13

Guida d’uso, changelog e sicurezza

### Aggiunto

- Pagina /docs con la guida completa: chat, file, report, Applica, cassetto, estensione, piani e scorciatoie
- Pagina /changelog e file CHANGELOG.md con la cronologia delle versioni

### Modificato

- La sezione “Perché sceglierci” parla di “AI generiche” invece di nominare prodotti concorrenti

### Sicurezza

- Le API verificano la sessione con il server di autenticazione invece di fidarsi del cookie
- La chiave del provider AI non è più nel codice sorgente
- Il codice di collegamento dell’estensione non vale più come accesso alle API
- Il limite giornaliero degli ospiti conta anche per indirizzo IP e il modello AI lo sceglie solo il server
- Il piano Team non si può più acquistare dal checkout

## [0.9.0] - 2026-10-14

Applica più preciso, streaming stabile

### Modificato

- Applica inserisce la modifica nel punto giusto del file invece di sostituire tutto il contenuto

### Corretto

- Le risposte in streaming non perdono più pezzi di testo quando un pacchetto arriva spezzato
- La chat segue la risposta mentre arriva; se scorri in su compare il pulsante per tornare in fondo

## [0.8.0] - 2026-09-28

Chat scura, tour iniziale, IT/EN ovunque

### Aggiunto

- Tour guidato al primo accesso, con evidenziazione dei punti chiave della chat
- Selettore di modalità unico, uguale nella demo della home e nella chat
- Tutta l’interfaccia è disponibile in italiano e inglese; l’AI risponde nella lingua del messaggio
- Report più dettagliati e invito all’upgrade quando i crediti finiscono
- Demo in home con messaggi in stile chat, streaming e caricamento di file, cartelle, ZIP e GitHub
- Pagina Feedback: i messaggi arrivano via email al team
- Favicon in più formati e web manifest

### Modificato

- La chat usa solo il tema scuro; il tema chiaro resta sul resto del sito
- Intestazioni più compatte, sidebar della chat larga 280 px, avatar visibile anche a sidebar chiusa
- Titolo e descrizione del sito riscritti per i motori di ricerca; la sitemap include le guide

### Corretto

- Applica modifica solo il file aperto; durante l’elaborazione compare un timer
- Il ragionamento interno del modello (tag <think>) non compare più nelle risposte
- In Impostazioni il pulsante Salva si attiva solo se hai cambiato qualcosa
- Nella demo cambiare modalità non rigenera la risposta e lo scroll resta fluido durante lo streaming
- Colori scuri rimasti nel tema chiaro della chat

## [0.7.0] - 2026-09-26

Crediti al posto dei token

### Aggiunto

- Le card di “Come funziona” portano alle pagine guida
- Modalità Correzione, Revisione e Creazione anche nella demo
- Sidebar dell’editor larga 320 px che puoi fissare aperta; la scelta resta salvata

### Modificato

- Prezzi espressi in crediti: 1 credito = 1.000 token. Free 30, Starter 1.500, Pro 3.000 al mese
- Il campo della chat parte al centro e scende in fondo al primo invio; modalità e upload sono dentro il campo
- Le guide hanno indirizzi in inglese; i vecchi indirizzi italiani reindirizzano
- Il logout avviene subito, senza finestra di conferma

### Corretto

- Evidenziazione corretta per Java, C, C++, C#, Kotlin, Swift, Fortran, COBOL e Shell, che prima venivano trattati come JavaScript
- Editor e risposte lunghe mostrano la barra di scorrimento dopo 30 righe invece di allungare la pagina
- Immagine di anteprima per i social rigenerata a 1200 × 630

## [0.6.0] - 2026-09-25

Revisione della home

### Aggiunto

- Una pagina guida per ogni passaggio di “Come funziona”
- Link alla Dashboard accanto a Chat per chi ha fatto l’accesso
- Estensione: “Spiega il codice” si attiva solo quando la selezione è davvero codice

### Modificato

- Hero con un solo pulsante principale e un esempio reale di analisi
- Prezzi in crediti, piano Team su lista d’attesa, estensione indicata come “In arrivo”
- Navbar ridotta all’essenziale, menu utente con due voci, font Inter

### Corretto

- Dopo il login in produzione non si finisce più su localhost
- Le risposte dell’AI occupano tutta la larghezza; Applica non chiede più conferma

### Rimosso

- Emoji dall’interfaccia

## [0.5.0] - 2026-09-24

Modalità di analisi e limiti per piano

### Aggiunto

- Modalità Correzione, Revisione e Creazione nella webapp e nell’estensione
- Progetti nella sidebar della chat per organizzare le conversazioni
- Esportazione della chat in Markdown o del solo codice, con l’estensione del file giusta
- Cartella e prefisso di esportazione configurabili in Impostazioni
- Risposte in streaming anche nell’estensione
- Limiti per piano applicati dal server: numero di file, caratteri, ZIP, GitHub, cronologia, note e modalità

### Modificato

- Nuovo provider AI compatibile con le API OpenAI
- Profilo e impostazioni riuniti in una pagina
- Layout adattato a telefoni e schermi ultra-wide

### Corretto

- Redirect sbagliato dopo l’autenticazione

## [0.4.0] - 2026-09-03

Cambio di provider AI

### Modificato

- Gemini sostituisce Ollama e OpenAI come motore delle analisi
- Il sito risponde su semplycode.vercel.app; le variabili d’ambiente stanno in un solo file .env

## [0.3.0] - 2026-08-28

Pagamenti e prestazioni

### Aggiunto

- Un unico schema SQL per configurare Supabase

### Modificato

- Tema scuro e lingua italiana come impostazioni iniziali
- Le sezioni sotto la prima schermata si caricano dopo; immagini in AVIF e WebP; animazioni ridotte se il sistema lo chiede
- Pagina prezzi ridisegnata

### Corretto

- La build su Vercel non fallisce più quando mancano le chiavi Stripe

## [0.2.0] - 2026-08-13

Cassetto delle note ed estensione collegata

### Aggiunto

- Cassetto delle note: salvi una spiegazione dalla chat, l’AI la mette in categoria e la collega alle note simili
- Percorsi di apprendimento e ripasso a intervalli con mini-quiz
- Estensione Chrome collegata all’account: login con codice email, salvataggio nel cassetto, apertura della nota nella webapp
- Collegamento dell’estensione dalla webapp con un codice temporaneo, senza ridigitare la password
- Budget mensile per piano con azzeramento automatico e budget giornaliero per gli ospiti
- Tema chiaro e scuro, FAQ, sitemap e dati strutturati per i motori di ricerca

### Modificato

- Il login con codice email resta solo nell’estensione; la webapp usa password, Google o GitHub
- I link della navbar e del footer funzionano da qualsiasi pagina

### Rimosso

- I test automatici (Jest e Testing Library) e i relativi script

## [0.1.0] - 2026-05-14

Primo playground

### Aggiunto

- Editor CodeMirror, caricato solo quando serve, con un campo di testo semplice sui telefoni
- Bozza salvata in automatico nel browser e con Ctrl/Cmd + S
- Analisi con Ctrl/Cmd + Invio
- Pulsante Applica sotto i suggerimenti dell’AI
- Link di condivisione di un’analisi
- Indicatore del piano e delle analisi rimaste
- Finestre di dialogo che tengono il focus e si chiudono con Esc
