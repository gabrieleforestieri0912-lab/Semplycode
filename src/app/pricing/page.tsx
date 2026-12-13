"use client";

import Navbar from "@/app/components/Navbar";
import Pricing from "@/app/components/Pricing";
import Footer from "@/app/components/Footer";

/** Prezzi in una pagina a sé: raggiungibile anche da chi ha fatto l'accesso, che non vede più la home. */
export default function PricingPage() {
  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <Navbar />
      <main className="pt-16">
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
