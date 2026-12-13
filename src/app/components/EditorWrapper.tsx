"use client";

import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export interface EditorWrapperHandle {
  scrollToLine: (lineNumber: number) => void;
  getLineCount: () => number;
}
interface EditorWrapperProps {
  value?: string;
  onChange?: (value: string) => void;
  detectedLang?: string;
  onLineChange?: (lineNumber: number, text: string) => void;
}

export default forwardRef<EditorWrapperHandle, EditorWrapperProps>(function EditorWrapper(
  { value, onChange, detectedLang, onLineChange },
  ref,
) {
  const [CM, setCM] = useState<React.ComponentType<Record<string, unknown>> | null>(null);
  const [baseExtensions, setBaseExtensions] = useState<unknown[]>([]);
  const [langExtension, setLangExtension] = useState<unknown>(null);
  const [themeObj, setThemeObj] = useState<unknown>(null);
  const { theme } = useTheme();
  const { language } = useLanguage();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const editorViewRef = React.useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [
        { default: CodeMirror },
        langJs,
        langPy,
        langCss,
        langHtml,
        langJson,
        langRust,
        langGo,
        langPhp,
        langSql,
        themeModule,
        viewModule,
      ] = await Promise.all([
        import("@uiw/react-codemirror"),
        import("@codemirror/lang-javascript"),
        import("@codemirror/lang-python"),
        import("@codemirror/lang-css"),
        import("@codemirror/lang-html"),
        import("@codemirror/lang-json"),
        import("@codemirror/lang-rust"),
        import("@codemirror/lang-go"),
        import("@codemirror/lang-php"),
        import("@codemirror/lang-sql"),
        import("@codemirror/theme-one-dark"),
        import("@codemirror/view"),
      ]);

      if (!mounted) return;

      const makeLang = (lang: string): unknown => {
        switch (lang) {
          case "python":
            return langPy.python();
          case "css":
            return langCss.css();
          case "markup":
            return langHtml.html();
          case "json":
            return langJson.json();
          case "rust":
            return langRust.rust();
          case "go":
            return langGo.go();
          case "php":
            return langPhp.php();
          case "sql":
            return langSql.sql();
          case "typescript":
            return langJs.javascript({ typescript: true });
          default:
            return langJs.javascript();
        }
      };

      const resolvedTheme = (themeModule as Record<string, unknown>).oneDark || (themeModule as Record<string, unknown>).default || themeModule;
      const EditorView = (viewModule as Record<string, unknown>).EditorView || viewModule;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setCM(() => (CodeMirror as any).default || CodeMirror);
      setThemeObj(resolvedTheme);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setBaseExtensions([
        (EditorView as any).lineWrapping,
        (EditorView as any).theme({
          "&": { height: "100%" },
          ".cm-scroller": { overflow: "auto" },
          ".cm-content": { minHeight: "100%" },
        }),
      ]);
      setLangExtension(makeLang(detectedLang ?? "javascript"));
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!CM) return;
    let cancelled = false;
    (async () => {
      try {
        const langMap: Record<string, () => Promise<unknown>> = {
          javascript: () => import("@codemirror/lang-javascript").then(m => m.javascript()),
          typescript: () => import("@codemirror/lang-javascript").then(m => m.javascript({ typescript: true })),
          python: () => import("@codemirror/lang-python").then(m => m.python()),
          css: () => import("@codemirror/lang-css").then(m => m.css()),
          markup: () => import("@codemirror/lang-html").then(m => m.html()),
          json: () => import("@codemirror/lang-json").then(m => m.json()),
          rust: () => import("@codemirror/lang-rust").then(m => m.rust()),
          go: () => import("@codemirror/lang-go").then(m => m.go()),
          php: () => import("@codemirror/lang-php").then(m => m.php()),
          sql: () => import("@codemirror/lang-sql").then(m => m.sql()),
        };

        const loader = langMap[detectedLang ?? ""] || langMap.javascript;
        const ext = await loader();
        if (!cancelled) setLangExtension(ext);
      } catch {
        // ignore; keep previous extension
      }
    })();
    return () => { cancelled = true; };
  }, [detectedLang, CM]);

  useImperativeHandle(ref, () => ({
    scrollToLine: (lineNumber: number) => {
      const view = editorViewRef.current;
      if (!view) return;
      try {
        const line = view.state.doc.line(Math.max(1, lineNumber));
        view.dispatch({
          selection: { anchor: line.from },
          scrollIntoView: true,
        });
        const editorEl = view.dom.closest(".cm-editor");
        if (editorEl) {
          const scroller = editorEl.querySelector(".cm-scroller");
          const lineEl = editorEl.querySelectorAll(".cm-line")[lineNumber - 1];
          if (scroller && lineEl) {
            const target =
              lineEl.getBoundingClientRect().top -
              scroller.getBoundingClientRect().top -
              scroller.clientHeight / 2 +
              lineEl.clientHeight / 2;
            scroller.scrollTop += target;
          }
        }
      } catch {
        // line out of range
      }
    },
    getLineCount: () => {
      return editorViewRef.current?.state.doc.lines ?? 0;
    },
  }));

  if (!CM) {
    return <div className="h-full w-full flex items-center justify-center text-sm text-gray-500">{language === "en" ? "Loading editor…" : "Caricamento editor…"}</div>;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CodeMirrorComp: any = CM;

  return (
    <CodeMirrorComp
      value={value}
      onChange={onChange}
      onUpdate={(update: { selectionSet?: boolean; docChanged?: boolean; state: { selection: { main: { head: number } }; doc: { lineAt: (pos: number) => { number: number; text: string } } }; view?: unknown }) => {
        if (update.view) editorViewRef.current = update.view;
        if (onLineChange && (update.selectionSet || update.docChanged)) {
          try {
            const pos = update.state.selection.main.head;
            const line = update.state.doc.lineAt(pos);
            onLineChange(line.number, line.text);
          } catch {
            // ignore range errors
          }
        }
      }}
      extensions={langExtension ? [langExtension, ...baseExtensions] : baseExtensions}
      theme={theme === "dark" ? themeObj : "light"}
      placeholder={language === "en" ? "// Write your code here…" : "// Scrivi il codice qui…"}
      style={{ fontSize: 13, height: "100%" }}
      className="h-full"
    />
  );
});
