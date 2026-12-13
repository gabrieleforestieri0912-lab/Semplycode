import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Tutte le versioni di Semplycode: cosa è stato aggiunto, modificato e corretto.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
