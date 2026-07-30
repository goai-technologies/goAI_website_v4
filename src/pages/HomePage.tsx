import { useCallback, useEffect, useState } from "react";
import { AINetworkBackground } from "../components/AINetworkBackground";
import { BackToTop } from "../components/BackToTop";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { APDMAcrossIndustries } from "../sections/APDMAcrossIndustries";
import { Blogs } from "../sections/Blogs";
import { Founders } from "../sections/Founders";
import { OriginStory } from "../sections/OriginStory";
import { TheProblem } from "../sections/TheProblem";
import { AudienceV2 } from "../sections/home/AudienceV2";
import { HeroV2 } from "../sections/home/HeroV2";
import {
  EnterpriseReadyV2,
  HowItWorksV2,
  PlatformV2,
} from "../sections/home/PlatformSections";
import { StartPilotV2 } from "../sections/home/StartPilotV2";
import { TestimonialsV2 } from "../sections/home/TestimonialsV2";
import { ValueV2 } from "../sections/home/ValueV2";
import { HOME_META } from "../lib/navigation";
import { usePageMeta } from "../hooks/usePageMeta";
import { HOME_SECTION_IDS } from "../data/content";
import { useLocation } from "react-router-dom";

const SECTION_IDS = HOME_SECTION_IDS;

export function HomePage() {
  const [activeSection, setActiveSection] = useState("landing");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();

  usePageMeta(HOME_META.title, HOME_META.description);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="relative">
      <AINetworkBackground />
      <Navbar activeSection={activeSection} />
      <main className="relative z-10">
        <HeroV2 />
        <AudienceV2 />
        <TheProblem />
        <PlatformV2 />
        <HowItWorksV2 />
        <APDMAcrossIndustries />
        <EnterpriseReadyV2 />
        <ValueV2 />
        <TestimonialsV2 />
        <Blogs />
        <StartPilotV2 />
        <Founders />
        <OriginStory />
      </main>
      <Footer activeSection={activeSection} onNavigate={scrollTo} />
      <BackToTop visible={showBackToTop} />
    </div>
  );
}
