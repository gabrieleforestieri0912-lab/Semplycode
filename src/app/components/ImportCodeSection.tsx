"use client";

import React, { useState, useCallback, DragEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, X, Play, AlertTriangle, Check, Copy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Toast, { useToast } from "./Toast";

interface FileData {
  name: string;
  content: string | ArrayBuffer | null;
  language: string;
}

const MAX_FILES = 5;
const MAX_FILE_SIZE = 100 * 1024;

type ExampleId = "off-by-one" | "sql-injection" | "py-efficiency";

interface PrecomputedExample {
  id: ExampleId;
  label: string;
  fileName: string;
  language: string;
  code: string;
  highlightLine: number;
  report: {
    errorTitle: string;
    errorDesc: string;
    explanation: string;
    diffMinus: string;
    diffPlus: string;
    note: string;
  };
}

const PRECOMPUTED_EXAMPLES: PrecomputedExample[] = [
  {
    id: "off-by-one",
    label: "Off-by-one JS",
    fileName: "calcolaTotale.js",
    language: "JavaScript",
    code: `function calcolaTotale(carrello) {\n  let totale = 0;\n  for (let i = 0; i <= carrello.length; i++) {\n    totale += carrello[i].prezzo;\n  }\n  return totale;\n}`,
    highlightLine: 3,
    report: {
      errorTitle: "Off-by-one — riga 3",
      errorDesc: "i <= carrello.length legge carrello[carrello.length] → undefined",
      explanation: "L’ultima iterazione esce dai limiti dell’array; undefined.prezzo lancia TypeError e il totale diventa NaN.",
      diffMinus: "for (let i = 0; i <= carrello.length; i++) {",
      diffPlus: "for (let i = 0; i < carrello.length; i++) {",
      note: "Fix minimo, struttura invariata.",
    },
  },
  {
    id: "sql-injection",
    label: "SQL injection",
    fileName: "login.py",
    language: "Python",
    code: `def login(username, password):\n    query = f"SELECT * FROM users WHERE name='{username}' AND pwd='{password}'"\n    cursor.execute(query)\n    return cursor.fetchone()`,
    highlightLine: 2,
    report: {
      errorTitle: "Injection — riga 2",
      errorDesc: "Interpolazione f-string nella query → SQL injection",
      explanation: "Un valore con apice chiude la stringa SQL e inietta comandi. Usa parametri ? / placeholder.",
      diffMinus: `query = f"SELECT * FROM users WHERE name='{username}'..."`,
      diffPlus: `query = "SELECT * FROM users WHERE name=? AND pwd=?"\ncursor.execute(query, (username, password))`,
      note: "Sicurezza: query parametrizzata.",
    },
  },
  {
    id: "py-efficiency",
    label: "Loop inefficiente",
    fileName: "somma.py",
    language: "Python",
    code: `def somma_quadrati(n):\n    result = []\n    for i in range(n):\n        result.append(i*i)\n    return sum(result)`,
    highlightLine: 3,
    report: {
      errorTitle: "Stile / Performance — riga 3",
      errorDesc: "Loop + append poi sum: allocazione intermedia inutile",
      explanation: "Si crea una lista temporanea solo per sommarla. Una generator expression evita l’allocazione.",
      diffMinus: "for i in range(n):\n        result.append(i*i)\n    return sum(result)",
      diffPlus: "return sum(i*i for i in range(n))",
      note: "Niente lista intermedia, O(1) memoria extra.",
    },
  },
];

export default function ImportCodeSection() {
  const [files, setFiles] = useState<FileData[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const { toast, showToast } = useToast();
  const router = useRouter();
  const [selected, setSelected] = useState<ExampleId>("off-by-one");
  const { language } = useLanguage();
  const t = {
    it: {
      title: "Prova con un esempio o con i tuoi file",
      subtitle: "Scegli un esempio già analizzato per vedere com'è un report, oppure carica i tuoi file e aprili nella chat.",
      examplesTitle: "Esempi",
      labels: {
        "off-by-one": "Indice fuori dall'array",
        "sql-injection": "SQL injection",
        "py-efficiency": "Lista inutile",
      } as Record<ExampleId, string>,
      reports: {
        "off-by-one": {
          errorTitle: "riga 3",
          errorDesc: "i <= carrello.length legge carrello[carrello.length], che è undefined",
          explanation: "L'ultimo giro del ciclo esce dall'array: undefined.prezzo genera un TypeError e il totale non viene calcolato.",
          note: "Correzione minima, la struttura resta uguale.",
        },
        "sql-injection": {
          errorTitle: "riga 2",
          errorDesc: "I valori sono inseriti nella query con una f-string: è una SQL injection",
          explanation: "Un nome che contiene un apice chiude la stringa SQL e permette di aggiungere comandi. Passa i valori come parametri.",
          note: "La query diventa parametrizzata.",
        },
        "py-efficiency": {
          errorTitle: "riga 3",
          errorDesc: "Il ciclo riempie una lista solo per sommarla subito dopo",
          explanation: "La lista temporanea occupa memoria senza motivo. Un'espressione generatrice fa la stessa somma senza crearla.",
          note: "Nessuna lista intermedia.",
        },
      } as Record<ExampleId, { errorTitle: string; errorDesc: string; explanation: string; note: string }>,
      errorsTitle: "Errore",
      tryInChat: "Apri questo esempio nella chat",
      explanationTitle: "Spiegazione",
      fixTitle: "Correzione",
      staticNoteSuffix: "Esempio già calcolato: non consuma crediti.",
      orUpload: "oppure carica i tuoi file",
      dropTitle: "Trascina qui i file",
      dropOr: "oppure",
      chooseFiles: "Scegli dal computer",
      limitsLine: "Fino a 5 file da 100 KB: JS, TS, Python, Java, Go, Rust, PHP, SQL e altri",
      uploadedFiles: "File caricati",
      removeAll: "Rimuovi tutti",
      analyzeA: "Analizza",
      analyzeB: "nella chat",
      realLimits: "Quanti file vengono analizzati dipende dal piano: 1 su Free, 3 su Starter, 5 su Pro.",
      redirectNote: "Si apre la chat con i file caricati.",
      fileTooBigA: "Il file ",
      fileTooBigB: " è troppo grande (max 100 KB)",
      unsupportedFormat: "Formato non supportato: ",
    },
    en: {
      title: "Try an example or your own files",
      subtitle: "Pick an example that's already been analyzed to see what a report looks like, or upload your files and open them in the chat.",
      examplesTitle: "Examples",
      labels: {
        "off-by-one": "Index out of the array",
        "sql-injection": "SQL injection",
        "py-efficiency": "Needless list",
      } as Record<ExampleId, string>,
      reports: {
        "off-by-one": {
          errorTitle: "line 3",
          errorDesc: "i <= carrello.length reads carrello[carrello.length], which is undefined",
          explanation: "The last pass of the loop goes past the array: undefined.prezzo throws a TypeError and the total is never computed.",
          note: "Minimal fix, structure unchanged.",
        },
        "sql-injection": {
          errorTitle: "line 2",
          errorDesc: "Values are put into the query with an f-string: that's SQL injection",
          explanation: "A name containing a quote closes the SQL string and lets someone add commands. Pass the values as parameters.",
          note: "The query becomes parameterized.",
        },
        "py-efficiency": {
          errorTitle: "line 3",
          errorDesc: "The loop fills a list only to sum it right after",
          explanation: "The temporary list uses memory for nothing. A generator expression computes the same sum without creating it.",
          note: "No intermediate list.",
        },
      } as Record<ExampleId, { errorTitle: string; errorDesc: string; explanation: string; note: string }>,
      errorsTitle: "Error",
      tryInChat: "Open this example in the chat",
      explanationTitle: "Explanation",
      fixTitle: "Fix",
      staticNoteSuffix: "Pre-computed example: uses no credits.",
      orUpload: "or upload your files",
      dropTitle: "Drop your files here",
      dropOr: "or",
      chooseFiles: "Choose from your computer",
      limitsLine: "Up to 5 files of 100 KB: JS, TS, Python, Java, Go, Rust, PHP, SQL and more",
      uploadedFiles: "Uploaded files",
      removeAll: "Remove all",
      analyzeA: "Analyze",
      analyzeB: "in the chat",
      realLimits: "How many files get analyzed depends on your plan: 1 on Free, 3 on Starter, 5 on Pro.",
      redirectNote: "The chat opens with your files loaded.",
      fileTooBigA: "File ",
      fileTooBigB: " is too large (max 100 KB)",
      unsupportedFormat: "Unsupported format: ",
    },
  }[language];

  const activeExample = PRECOMPUTED_EXAMPLES.find((e) => e.id === selected)!;
  const activeReport = t.reports[selected];

  const detectLanguageFromExt = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase() || '';
    const map: Record<string, string> = {
      js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript',
      py: 'python', java: 'java', cpp: 'cpp', c: 'c', go: 'go', rs: 'rust',
      php: 'php', sql: 'sql', css: 'css', html: 'html', json: 'json'
    };
    return map[ext] || 'javascript';
  };

  const handleFiles = useCallback((newFiles: File[]) => {
    const validFiles: File[] = [];

    for (const file of newFiles) {
      if (files.length + validFiles.length >= MAX_FILES) break;

      if (file.size > MAX_FILE_SIZE) {
        showToast(`${t.fileTooBigA}${file.name}${t.fileTooBigB}`, "error");
        continue;
      }

      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      const allowed = ['js', 'jsx', 'ts', 'tsx', 'py', 'java', 'cpp', 'c', 'go', 'rs', 'php', 'sql', 'css', 'html', 'json'];
      if (!allowed.includes(ext)) {
        showToast(`${t.unsupportedFormat}${file.name}`, "error");
        continue;
      }

      validFiles.push(file);
    }

    if (validFiles.length === 0) return;

    Promise.all<FileData>(
      validFiles.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e: ProgressEvent<FileReader>) => {
              resolve({
                name: file.name,
                content: e.target?.result ?? null,
                language: detectLanguageFromExt(file.name),
              });
            };
            reader.readAsText(file);
          })
      )
    ).then((fileData) => {
      setFiles((prev) => [...prev, ...fileData].slice(0, MAX_FILES));
    });
  }, [files, showToast, t.fileTooBigA, t.fileTooBigB, t.unsupportedFormat]);

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files ?? []);
    handleFiles(selectedFiles);
    e.target.value = '';
  };

  const handleAnalyze = () => {
    if (files.length === 0) return;

    try {
      localStorage.setItem(
        'semplycode:imported-files',
        JSON.stringify(files)
      );
    } catch (e) {
      console.error('Failed to store imported files', e);
    }

    router.push('/chat?import=true');
  };

  const handleUseExample = () => {
    const ex = activeExample;
    const fileData: FileData = {
      name: ex.fileName,
      content: ex.code,
      language: ex.language.toLowerCase() === 'javascript' ? 'javascript' : ex.language.toLowerCase(),
    };
    try {
      localStorage.setItem('semplycode:imported-files', JSON.stringify([fileData]));
    } catch {}
    router.push('/chat?import=true');
  };

  return (
    <section id="importa-file" className="scroll-mt-16 bg-page py-20 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl md:mb-12">
          <h2 className="mb-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            {t.title}
          </h2>
          <p className="text-base leading-relaxed text-ink-2 sm:text-lg">{t.subtitle}</p>
        </div>

        {/* Esempi già analizzati */}
        <div className="overflow-hidden rounded-2xl border border-rule bg-surface">
          <div className="flex flex-col gap-3 border-b border-rule bg-raised px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm font-medium text-ink">{t.examplesTitle}</p>
            <div className="inline-flex flex-wrap gap-1 rounded-lg border border-rule bg-page p-1" role="group">
              {PRECOMPUTED_EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelected(ex.id)}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    selected === ex.id
                      ? "bg-surface font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                      : "text-ink-2 hover:text-ink"
                  }`}
                  aria-pressed={selected === ex.id}
                >
                  {t.labels[ex.id]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2">
            {/* Codice: scuro in entrambi i temi, come nella chat */}
            <div className="bg-[#0f172a] p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-slate-300">{activeExample.fileName}</span>
                <span className="text-xs text-slate-400">{activeExample.language}</span>
              </div>
              <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[12px] leading-[1.7] sm:text-[13px]">
                <code>
                  {activeExample.code.split("\n").map((line, idx) => {
                    const n = idx + 1;
                    const isHighlight = n === activeExample.highlightLine;
                    return (
                      <span
                        key={n}
                        className={
                          isHighlight
                            ? "-mx-4 flex items-center border-l-[3px] border-red-500 bg-red-500/15 px-4 sm:-mx-5 sm:px-5"
                            : "block"
                        }
                      >
                        <span className="mr-3 inline-block w-6 shrink-0 select-none text-right text-slate-500">{n}</span>
                        <span className={isHighlight ? "text-red-100" : "text-slate-300"}>{line || " "}</span>
                        {isHighlight && (
                          <span className="ml-auto flex shrink-0 items-center gap-1 pl-3 font-sans text-[11px] text-red-300">
                            <AlertTriangle size={11} strokeWidth={1.75} /> bug
                          </span>
                        )}
                      </span>
                    );
                  })}
                </code>
              </pre>
              <button
                type="button"
                onClick={handleUseExample}
                className="mt-4 inline-flex items-center gap-1.5 rounded text-sm text-emerald-300 hover:text-emerald-200 transition-colors"
              >
                <Copy size={14} strokeWidth={1.5} /> {t.tryInChat}
              </button>
            </div>

            {/* Report */}
            <div className="flex flex-col gap-4 p-4 text-sm sm:p-5">
              <div className="border-l-2 border-red-500 pl-3">
                <p className="mb-1 flex items-center gap-2 font-medium text-ink">
                  <AlertTriangle size={14} strokeWidth={1.75} className="text-red-500" /> {t.errorsTitle}
                  <span className="rounded bg-red-500/10 px-1.5 py-0.5 font-mono text-xs text-red-600 dark:text-red-400">
                    {activeReport.errorTitle}
                  </span>
                </p>
                <p className="leading-relaxed text-ink-2">{activeReport.errorDesc}</p>
              </div>
              <div className="border-l-2 border-amber-500 pl-3">
                <p className="mb-1 font-medium text-ink">{t.explanationTitle}</p>
                <p className="leading-relaxed text-ink-2">{activeReport.explanation}</p>
              </div>
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 font-medium text-ink">
                  <Check size={14} strokeWidth={1.75} className="text-brand-ink" /> {t.fixTitle}
                </p>
                <pre className="overflow-x-auto rounded-lg bg-[#0f172a] font-mono text-xs leading-[1.7]">
                  <span className="block whitespace-pre border-l-[3px] border-red-400 bg-red-500/10 px-3 py-1 text-red-200">
                    <span className="mr-2 select-none text-red-400">−</span>
                    {activeExample.report.diffMinus}
                  </span>
                  <span className="block whitespace-pre border-l-[3px] border-emerald-400 bg-emerald-500/10 px-3 py-1 text-emerald-200">
                    <span className="mr-2 select-none text-emerald-400">+</span>
                    {activeExample.report.diffPlus}
                  </span>
                </pre>
              </div>
              <p className="mt-auto text-sm text-muted">
                {activeReport.note} {t.staticNoteSuffix}
              </p>
            </div>
          </div>
        </div>

        <div className="my-10 flex items-center gap-3">
          <div className="h-px flex-1 bg-rule" />
          <span className="text-sm text-muted">{t.orUpload}</span>
          <div className="h-px flex-1 bg-rule" />
        </div>

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors sm:p-10 ${
            isDragging ? "border-brand bg-brand-wash" : "border-rule-strong bg-raised"
          }`}
        >
          <Upload className="mx-auto mb-4 h-7 w-7 text-muted" strokeWidth={1.5} />
          <p className="mb-1 text-lg font-medium text-ink">{t.dropTitle}</p>
          <p className="mb-5 text-sm text-muted">{t.dropOr}</p>

          <label className="inline-flex h-11 max-w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-rule-strong bg-surface px-5 text-sm font-medium text-ink hover:bg-page transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-brand">
            <FileText size={16} strokeWidth={1.5} />
            {t.chooseFiles}
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              className="sr-only"
              accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.go,.rs,.php,.sql,.css,.html,.json"
            />
          </label>

          <p className="mt-4 px-2 text-sm text-muted">{t.limitsLine}</p>
        </div>

        {files.length > 0 && (
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-sm font-medium text-ink-2">
                {t.uploadedFiles} ({files.length}/{MAX_FILES})
              </span>
              <button
                type="button"
                onClick={() => setFiles([])}
                className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 dark:text-red-400 transition-colors"
              >
                <X size={14} /> {t.removeAll}
              </button>
            </div>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {files.map((file, index) => (
                <li
                  key={index}
                  className="group flex items-center justify-between rounded-lg border border-rule bg-surface px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <FileText className="h-5 w-5 shrink-0 text-muted" strokeWidth={1.5} />
                    <div className="min-w-0">
                      <div className="truncate font-mono text-sm text-ink">{file.name}</div>
                      <div className="text-xs text-muted">{file.language}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    aria-label={`${t.removeAll}: ${file.name}`}
                    className="rounded p-1 text-muted hover:text-red-500 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={files.length === 0}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 text-base font-medium text-on-brand hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] disabled:cursor-not-allowed disabled:opacity-40 xs:w-auto"
          >
            <Play className="h-4 w-4" strokeWidth={1.75} />
            {t.analyzeA} {files.length > 0 ? `${files.length} file` : ""} {t.analyzeB}
          </button>
          <p className="px-2 text-center text-sm text-muted">{t.realLimits}</p>
          <p className="text-center text-sm text-muted">{t.redirectNote}</p>
        </div>
      </div>
      <Toast toast={toast} />
    </section>
  );
}
