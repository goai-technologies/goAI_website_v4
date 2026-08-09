import { useEffect, useRef, useState } from "react";
import { INTEGRATION_ITEMS } from "../../data/integrationItems";
import { POD_PROOF_TILES } from "../../data/podExperience";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { POD, panelGradient } from "../../lib/podTheme";

function MetricTile({ value, label }: { value: string; label: string }) {
  return (
    <div
      className="flex shrink-0 flex-col justify-between rounded-2xl p-5 sm:p-6"
      style={{
        width: "clamp(220px, 26vw, 300px)",
        height: "clamp(130px, 15vw, 176px)",
        background: panelGradient,
        border: "1px solid rgba(125, 196, 240, 0.28)",
      }}
    >
      <span
        className="font-black"
        style={{
          fontFamily: "var(--font-heading)",
          color: POD.skyPale,
          fontSize: "clamp(1.9rem, 4vw, 3rem)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </span>
      <span
        className="font-light uppercase"
        style={{
          color: POD.fg,
          opacity: 0.6,
          letterSpacing: "0.18em",
          fontSize: "clamp(0.6rem, 0.9vw, 0.75rem)",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function IntegrationTile({ name, logo }: { name: string; logo: string }) {
  return (
    <div
      className="flex shrink-0 items-center gap-4 rounded-2xl px-5 sm:px-6"
      style={{
        height: "clamp(84px, 9vw, 108px)",
        background: "rgba(54, 95, 154, 0.16)",
        border: "1px solid rgba(215, 226, 234, 0.14)",
      }}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.92]">
        <img src={logo} alt="" className="h-7 w-7 object-contain" loading="lazy" decoding="async" />
      </span>
      <span
        className="whitespace-nowrap font-medium"
        style={{ color: POD.fg, fontSize: "clamp(0.8rem, 1.2vw, 1rem)" }}
      >
        {name}
      </span>
    </div>
  );
}

/**
 * Two counter-scrolling proof rails. The tracks loop on their own; scroll
 * position adds a light parallax nudge on top.
 */
export function PodProofMarquee() {
  const ref = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // 0 as the section enters the viewport, ~1 as it leaves the top.
      const travelled = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      setParallax(Math.max(-1, Math.min(1, travelled * 2 - 1)) * 120);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reducedMotion]);

  const metrics = [...POD_PROOF_TILES];
  const integrations = [...INTEGRATION_ITEMS];

  return (
    <section
      ref={ref}
      className="flex flex-col gap-3 pt-24 pb-10 sm:pt-32 md:pt-40"
      style={{ background: POD.bg, overflowX: "clip" }}
      aria-label="Delivery proof points and supported integrations"
    >
      <div style={{ transform: `translateX(${parallax}px)`, willChange: "transform" }}>
        <div className="pod-rail flex w-max gap-3">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1 || undefined}>
              {metrics.map((tile) => (
                <MetricTile key={`${copy}-${tile.label}`} {...tile} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ transform: `translateX(${-parallax}px)`, willChange: "transform" }}>
        <div className="pod-rail pod-rail-reverse flex w-max gap-3">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1 || undefined}>
              {integrations.map((item) => (
                <IntegrationTile key={`${copy}-${item.name}`} {...item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
