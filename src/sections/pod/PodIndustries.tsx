import { useMemo, useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";
import { PodCard, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import {
  DOMAIN_LABELS,
  INDUSTRY_PATTERNS,
  type DomainKey,
} from "../../data/industryWorkflows";
import { useDocumentVisible } from "../../hooks/useDocumentVisible";
import { useInViewPause } from "../../hooks/useInViewPause";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useSynchronizedDomainWorkflows } from "../../hooks/useSynchronizedDomainWorkflows";
import { HAIRLINE, POD } from "../../lib/podTheme";

const DOMAIN_KEYS = Object.keys(DOMAIN_LABELS) as DomainKey[];

type Status = "pending" | "active" | "complete";

function Step({ label, status }: { label: string; status: Status }) {
  const color =
    status === "complete" ? POD.gold : status === "active" ? POD.sky : POD.fg;
  const opacity = status === "pending" ? 0.38 : 1;

  return (
    <li className="flex items-center gap-2" style={{ opacity }}>
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
          status === "active" ? "animate-orchestration-pulse" : ""
        }`}
        style={{
          border: `1.5px solid ${color}`,
          background: status === "complete" ? `${POD.gold}33` : "transparent",
        }}
        aria-hidden="true"
      >
        {status === "complete" ? <Check size={9} color={POD.gold} strokeWidth={4} /> : null}
      </span>
      <span
        className="leading-tight"
        style={{ color: status === "pending" ? POD.fg : color, fontSize: "0.7rem" }}
      >
        {label}
      </span>
    </li>
  );
}

export function PodIndustries() {
  const [selected, setSelected] = useState(INDUSTRY_PATTERNS[0].id);
  const { ref, isInView } = useInViewPause<HTMLDivElement>(0.15);
  const documentVisible = useDocumentVisible();
  const reducedMotion = useReducedMotion();

  const pattern = INDUSTRY_PATTERNS.find((p) => p.id === selected) ?? INDUSTRY_PATTERNS[0];

  const domainSteps = useMemo(
    () => Object.fromEntries(DOMAIN_KEYS.map((key) => [key, pattern.domains[key].steps])),
    [pattern],
  );

  const { statusesByDomain, cycleKey } = useSynchronizedDomainWorkflows({
    domainSteps,
    enabled: isInView && documentVisible && !reducedMotion,
    reducedMotion,
    totalDuration: 6000,
    runKey: selected,
    loop: true,
  });

  const onTabKey = (id: string, e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelected(id);
    }
  };

  return (
    <PodSection id="apdm-industries">
      <PodSectionHeader
        eyebrow="Cross-domain orchestration"
        title="One operating model. Multiple domains."
        body="APDM is not limited to software development. The same orchestration model can structure and govern work across Software Delivery, HR, Finance, and IT Operations."
        align="center"
      />

      <FadeIn delay={0.1} y={24}>
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Work pattern categories"
        >
          {INDUSTRY_PATTERNS.map((p) => {
            const active = selected === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(p.id)}
                onKeyDown={(e) => onTabKey(p.id, e)}
                className="rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200"
                style={{
                  color: active ? POD.skyPale : POD.fg,
                  background: active ? "rgba(54, 95, 154, 0.35)" : "transparent",
                  border: `1px solid ${active ? POD.sky : HAIRLINE}`,
                  opacity: active ? 1 : 0.7,
                  cursor: "pointer",
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </FadeIn>

      <div ref={ref} className="mt-6 overflow-x-auto pb-2 md:overflow-visible">
        <div className="flex snap-x snap-mandatory gap-3 md:grid md:grid-cols-4 md:snap-none">
          {DOMAIN_KEYS.map((key) => {
            const workflow = pattern.domains[key];
            const statuses = statusesByDomain[key] ?? workflow.steps.map(() => "pending" as const);

            return (
              <div
                key={`${selected}-${cycleKey}-${key}`}
                className="w-[min(85vw,280px)] shrink-0 snap-center md:w-auto md:min-w-0"
              >
                <PodCard className="flex h-full flex-col p-4">
                  <h3
                    className="shrink-0 font-semibold"
                    style={{
                      color: POD.skyPale,
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.85rem",
                    }}
                  >
                    {DOMAIN_LABELS[key]}
                  </h3>
                  <ul
                    className="mt-3 flex flex-col gap-2"
                    aria-label={`${DOMAIN_LABELS[key]} workflow`}
                  >
                    {workflow.steps.map((step, i) => (
                      <Step key={`${workflow.workflowId}-${step}`} label={step} status={statuses[i] ?? "pending"} />
                    ))}
                  </ul>
                </PodCard>
              </div>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {pattern.label} workflows across all four domains executing in parallel.
      </p>
    </PodSection>
  );
}
