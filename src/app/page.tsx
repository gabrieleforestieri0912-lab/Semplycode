'use client';

import dynamic from "next/dynamic";
import { Suspense } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import FAQ from "./components/FAQ";
import ImportCodeSection from "./components/ImportCodeSection";
import ExtensionSection from "./components/ExtensionSection";

const belowFoldLoaders = {
  HowItWorks: dynamic(() => import("./components/HowItWorks"), { ssr: true }),
  Features: dynamic(() => import("./components/Features"), { ssr: true }),
  ImportCodeSection: dynamic(() => import("./components/ImportCodeSection"), { ssr: true }),
  Pricing: dynamic(() => import("./components/Pricing"), { ssr: true }),
  ExtensionSection: dynamic(() => import("./components/ExtensionSection"), { ssr: true }),
  FAQ: dynamic(() => import("./components/FAQ"), { ssr: true }),
  Footer: dynamic(() => import("./components/Footer"), { ssr: true }),
};

const { HowItWorks: HowItWorksLazy, Features: FeaturesLazy, ImportCodeSection: ImportCodeSectionLazy, Pricing: PricingLazy, ExtensionSection: ExtensionSectionLazy, FAQ: FaqLazy, Footer: FooterLazy } = belowFoldLoaders;

const DemoSection = dynamic(() => import("./components/Demo"), {
  ssr: false,
  // Spazio riservato della stessa altezza, così la pagina non salta quando la demo arriva.
  loading: () => <div className="h-[400px] xs:h-[500px] md:h-[600px] w-full rounded-2xl border border-rule bg-raised" />,
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-page text-ink overflow-x-hidden">
      <Navbar />

      <div className="grow">
        <Hero />

        <Suspense fallback={null}>
          <div
            id="demo"
            className="container mx-auto max-w-7xl 2xl:max-w-screen-2xl 3xl:max-w-[1720px] 4xl:max-w-[1920px] pt-4 sm:pt-8 pb-4 md:pt-12 md:pb-6"
          >
            <DemoSection />
          </div>
        </Suspense>

        <HowItWorksLazy />

        <FeaturesLazy />

        <ImportCodeSectionLazy />
        <PricingLazy />
        <ExtensionSectionLazy />
        <FaqLazy />
      </div>

      <FooterLazy />
    </div>
  );
}


