import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prezzi",
  description: "Piani di Semplycode: Free, Starter, Pro e Team. Crediti al mese, limiti di file e supporto per piano.",
  alternates: { canonical: "/pricing" },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
