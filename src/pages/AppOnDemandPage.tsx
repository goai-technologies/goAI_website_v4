import { useCallback, useEffect, useState } from "react";
import { AINetworkBackground } from "../components/AINetworkBackground";
import { BackToTop } from "../components/BackToTop";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { APP_ON_DEMAND_META } from "../lib/navigation";
import { usePageMeta } from "../hooks/usePageMeta";
import { HOME_META } from "../lib/navigation";
import { AppOnDemandApdmLink } from "../sections/appOnDemand/AppOnDemandApdmLink";
import { AppOnDemandComparison } from "../sections/appOnDemand/AppOnDemandComparison";
import { AppOnDemandCTA } from "../sections/appOnDemand/AppOnDemandCTA";
import { AppOnDemandFAQ } from "../sections/appOnDemand/AppOnDemandFAQ";
import { AppOnDemandFeatures } from "../sections/appOnDemand/AppOnDemandFeatures";
import { AppOnDemandHero } from "../sections/appOnDemand/AppOnDemandHero";
import { AppOnDemandHowItWorks } from "../sections/appOnDemand/AppOnDemandHowItWorks";
import { AppOnDemandMetrics } from "../sections/appOnDemand/AppOnDemandMetrics";
import { AppOnDemandProblem } from "../sections/appOnDemand/AppOnDemandProblem";
import { AppOnDemandWhyGoAI } from "../sections/appOnDemand/AppOnDemandWhyGoAI";

export function AppOnDemandPage() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  usePageMeta(APP_ON_DEMAND_META.title, APP_ON_DEMAND_META.description, HOME_META);

  const scrollTo = useCallback((id: string) => {
    if (id === "app-on-demand") return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="relative">
      <AINetworkBackground />
      <Navbar activeSection="app-on-demand" />
      <main className="relative z-10">
        <AppOnDemandHero />
        <AppOnDemandMetrics />
        <AppOnDemandProblem />
        <AppOnDemandHowItWorks />
        <AppOnDemandComparison />
        <AppOnDemandFeatures />
        <AppOnDemandWhyGoAI />
        <AppOnDemandApdmLink />
        <AppOnDemandFAQ />
        <AppOnDemandCTA />
      </main>
      <Footer activeSection="app-on-demand" onNavigate={scrollTo} />
      <BackToTop visible={showBackToTop} />
    </div>
  );
}
