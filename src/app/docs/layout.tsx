import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guida d’uso",
  description:
    "Come usare Semplycode: analizzare codice nella chat, caricare file, ZIP e GitHub, leggere il report, applicare i fix, il cassetto delle note, l’estensione Chrome, piani e crediti.",
  alternates: { canonical: "/docs" },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
