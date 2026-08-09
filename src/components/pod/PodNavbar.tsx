import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { GoAILogo } from "../GoAILogo";
import { PodCta } from "./PodButtons";
import { POD_NAV_EXPLORE, POD_NAV_PRIMARY } from "../../data/podExperience";
import { HAIRLINE, POD } from "../../lib/podTheme";

interface PodNavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

function linkStyle(active: boolean) {
  return {
    color: active ? POD.skyPale : POD.fg,
    opacity: active ? 1 : 0.72,
    letterSpacing: "0.04em",
    background: "none",
    border: "none",
    cursor: "pointer",
  };
}

export function PodNavbar({ activeSection, onNavigate }: PodNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!exploreOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!exploreRef.current?.contains(e.target as Node)) setExploreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExploreOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [exploreOpen]);

  const go = (id: string) => {
    setExploreOpen(false);
    setMobileOpen(false);
    onNavigate(id);
  };

  const exploreActive = POD_NAV_EXPLORE.some((item) => item.id === activeSection);

  return (
    <header
      className="fixed top-0 right-0 left-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled ? "rgba(6, 11, 20, 0.82)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : undefined,
        borderBottom: scrolled ? `1px solid ${HAIRLINE}` : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4 sm:px-8 md:px-10">
        <a href="/" className="shrink-0" aria-label="goAI — Home">
          <GoAILogo className="h-8 w-auto md:h-9" />
        </a>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {POD_NAV_PRIMARY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className="rounded-lg px-3 py-2 text-sm font-medium uppercase transition-opacity duration-200 hover:opacity-100"
              style={linkStyle(activeSection === item.id)}
            >
              {item.label}
            </button>
          ))}

          <div className="relative" ref={exploreRef}>
            <button
              type="button"
              onClick={() => setExploreOpen((open) => !open)}
              aria-expanded={exploreOpen}
              aria-haspopup="true"
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium uppercase transition-opacity duration-200"
              style={linkStyle(exploreActive)}
            >
              Explore
              <ChevronDown
                size={14}
                style={{
                  transform: exploreOpen ? "rotate(180deg)" : undefined,
                  transition: "transform 0.2s",
                }}
              />
            </button>

            {exploreOpen ? (
              <div
                className="absolute right-0 mt-2 flex w-60 flex-col overflow-hidden rounded-xl py-2"
                style={{
                  background: "rgba(8, 17, 31, 0.97)",
                  border: `1px solid ${HAIRLINE}`,
                  backdropFilter: "blur(12px)",
                }}
              >
                {POD_NAV_EXPLORE.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className="px-4 py-2.5 text-left text-sm font-medium transition-colors duration-150 hover:bg-white/5"
                    style={linkStyle(activeSection === item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="ml-3">
            <PodCta label="Start a Pilot" onClick={() => go("pilot")} className="!px-6 !py-2.5 !text-xs" />
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-label="Open menu"
          className="ml-auto rounded-lg p-2 lg:hidden"
          style={{ color: POD.fg, background: "none", border: "none", cursor: "pointer" }}
        >
          <Menu size={22} />
        </button>
      </div>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex flex-col lg:hidden"
          style={{ background: "rgba(6, 11, 20, 0.98)", backdropFilter: "blur(12px)" }}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <GoAILogo className="h-8 w-auto" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="rounded-lg p-2"
              style={{ color: POD.fg, background: "none", border: "none", cursor: "pointer" }}
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col overflow-y-auto px-5 pb-8 sm:px-8">
            {[...POD_NAV_PRIMARY, ...POD_NAV_EXPLORE].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="py-3 text-left text-base font-medium uppercase"
                style={{
                  ...linkStyle(activeSection === item.id),
                  borderBottom: `1px solid ${HAIRLINE}`,
                }}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-6">
              <PodCta label="Start a Pilot" onClick={() => go("pilot")} className="w-full" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
