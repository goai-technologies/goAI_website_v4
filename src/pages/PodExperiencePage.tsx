import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { BackToTop } from "../components/BackToTop";
import { PodNavbar } from "../components/pod/PodNavbar";
import { PodAudience } from "../sections/pod/PodAudience";
import { PodBlogs } from "../sections/pod/PodBlogs";
import { PodCapabilities } from "../sections/pod/PodCapabilities";
import { PodClients } from "../sections/pod/PodClients";
import { PodContact } from "../sections/pod/PodContact";
import { PodEnterprise } from "../sections/pod/PodEnterprise";
import { PodFounders } from "../sections/pod/PodFounders";
import { PodHero } from "../sections/pod/PodHero";
import { PodHowItWorks } from "../sections/pod/PodHowItWorks";
import { PodIndustries } from "../sections/pod/PodIndustries";
import { PodModel } from "../sections/pod/PodModel";
import { PodOrigin } from "../sections/pod/PodOrigin";
import { PodPilot } from "../sections/pod/PodPilot";
import { PodPlatform } from "../sections/pod/PodPlatform";
import { PodProblem } from "../sections/pod/PodProblem";
import { PodProofMarquee } from "../sections/pod/PodProofMarquee";
import { PodTestimonials } from "../sections/pod/PodTestimonials";
import { PodValue } from "../sections/pod/PodValue";
import { PodWork } from "../sections/pod/PodWork";
import { POD_SECTION_IDS } from "../data/podExperience";
import { usePageMeta } from "../hooks/usePageMeta";
import { HOME_META, POD_EXPERIENCE_META } from "../lib/navigation";
import { POD } from "../lib/podTheme";

const POD_STYLES = `
  .pod-hero { height: 100vh; height: 100svh; }

  .pod-root ::selection { background: ${POD.blue}; color: #ffffff; }

  .pod-root a:focus-visible,
  .pod-root button:focus-visible,
  .pod-root input:focus-visible,
  .pod-root select:focus-visible {
    outline: 2px solid ${POD.sky};
    outline-offset: 3px;
    border-radius: 4px;
  }

  .pod-root input::placeholder { color: ${POD.fg}; opacity: 0.4; }
  .pod-root option { background: #08111F; color: ${POD.fg}; }

  /* Native select arrows render dark-on-dark, so draw our own. */
  .pod-root select {
    appearance: none;
    padding-right: 2.5rem;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='8' viewBox='0 0 14 8' fill='none'%3E%3Cpath d='M1 1L7 7L13 1' stroke='%237DC4F0' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 1rem center;
  }

  @keyframes pod-spin { to { transform: rotate(360deg); } }
  @keyframes pod-spin-reverse { to { transform: rotate(-360deg); } }
  @keyframes pod-pulse {
    0%, 100% { opacity: 0.55; transform: scale(1); }
    50%      { opacity: 1;    transform: scale(1.06); }
  }
  @keyframes pod-rail {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }

  .pod-rail { animation: pod-rail 52s linear infinite; }
  .pod-rail:hover { animation-play-state: paused; }
  .pod-rail-reverse { animation-direction: reverse; }

  @media (prefers-reduced-motion: reduce) {
    .pod-root *,
    .pod-root *::before,
    .pod-root *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }
  }
`;

/**
 * This page is dark by design and ignores the site theme toggle, so it paints
 * the document background itself and restores it on the way out.
 */
function usePodChrome() {
  useLayoutEffect(() => {
    const style = document.createElement("style");
    style.dataset.podExperience = "true";
    style.textContent = POD_STYLES;
    document.head.appendChild(style);

    const previousBackground = document.body.style.background;
    document.body.style.background = POD.bg;

    return () => {
      style.remove();
      document.body.style.background = previousBackground;
    };
  }, []);
}

/** Highlights the nav item for whichever section is nearest the viewport middle. */
function useScrollSpy() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    POD_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return active;
}

export function PodExperiencePage() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const activeSection = useScrollSpy();

  usePodChrome();
  usePageMeta(POD_EXPERIENCE_META.title, POD_EXPERIENCE_META.description, HOME_META);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="pod-root relative"
      style={{ background: POD.bg, overflowX: "clip", minHeight: "100vh" }}
    >
      <PodNavbar activeSection={activeSection} onNavigate={scrollTo} />

      <main>
        <PodHero />
        <PodProofMarquee />
        <PodAudience />
        <PodProblem />
        <PodModel />
        <PodPlatform />
        <PodHowItWorks />
        <PodIndustries />
        <PodEnterprise />
        <PodValue />
        <PodCapabilities />
        <PodWork />
        <PodTestimonials />
        <PodClients />
        <PodBlogs />
        <PodPilot />
        <PodFounders />
        <PodOrigin />
        <PodContact />
      </main>

      <BackToTop visible={showBackToTop} />
    </div>
  );
}
