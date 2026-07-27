import { useMemo, useState } from "react";
import {
  DOMAIN_LABELS,
  INDUSTRY_PATTERNS,
  type DomainKey,
} from "../data/industryWorkflows";
import { useInViewPause } from "../hooks/useInViewPause";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useSynchronizedDomainWorkflows } from "../hooks/useSynchronizedDomainWorkflows";
import { ScrollReveal } from "../components/ScrollReveal";
import { APDMEngineBar, StageIndicator } from "../components/workflow/WorkflowVisuals";

const DOMAIN_KEYS = Object.keys(DOMAIN_LABELS) as DomainKey[];

function DomainWorkflowPanel({
  domainKey,
  workflowId,
  steps,
  statuses,
}: {
  domainKey: DomainKey;
  workflowId: string;
  steps: string[];
  statuses: ("pending" | "active" | "complete")[];
}) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 lg:p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="shrink-0">
        <h3 className="font-heading text-xs leading-tight font-bold text-secondary sm:text-sm">
          {DOMAIN_LABELS[domainKey]}
        </h3>
        <p className="mt-1 font-mono text-[10px] leading-tight text-primary">{workflowId}</p>
      </div>
      <div
        className="mt-3 flex flex-col gap-2"
        role="list"
        aria-label={`${DOMAIN_LABELS[domainKey]} workflow`}
      >
        {steps.map((step, i) => (
          <div key={`${workflowId}-${step}`} className="flex items-start gap-1.5" role="listitem">
            <StageIndicator
              label={step}
              status={statuses[i] ?? "pending"}
              isHorizontal={false}
              compact
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function APDMAcrossIndustries() {
  const [selectedPattern, setSelectedPattern] = useState(INDUSTRY_PATTERNS[0].id);
  const { ref, isInView } = useInViewPause<HTMLElement>(0.15);
  const reducedMotion = useReducedMotion();

  const pattern = INDUSTRY_PATTERNS.find((p) => p.id === selectedPattern) ?? INDUSTRY_PATTERNS[0];

  const domainSteps = useMemo(
    () =>
      Object.fromEntries(
        DOMAIN_KEYS.map((key) => [key, pattern.domains[key].steps]),
      ),
    [pattern],
  );

  const { statusesByDomain } = useSynchronizedDomainWorkflows({
    domainSteps,
    enabled: isInView,
    reducedMotion,
    totalDuration: 6000,
    runKey: selectedPattern,
  });

  const handlePatternKey = (id: string, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedPattern(id);
    }
  };

  return (
    <section
      id="apdm-industries"
      ref={ref}
      className="section-padding"
      aria-labelledby="apdm-industries-heading"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Cross-Domain Orchestration
          </p>
          <h2
            id="apdm-industries-heading"
            className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl"
          >
            One Operating Model. Multiple Domains.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600 dark:text-gray-300">
            APDM is not limited to software development. The same orchestration model can structure
            and govern work across Software Delivery, HR, Finance, and IT Operations.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Work pattern categories"
          >
            {INDUSTRY_PATTERNS.map((p) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={selectedPattern === p.id}
                onClick={() => setSelectedPattern(p.id)}
                onKeyDown={(e) => handlePatternKey(p.id, e)}
                className={`rounded-xl border px-4 py-2.5 text-left transition focus:ring-2 focus:ring-primary/40 focus:outline-none ${
                  selectedPattern === p.id
                    ? "border-primary bg-primary/10 text-primary dark:bg-primary/20"
                    : "border-gray-200 bg-white text-gray-600 hover:border-primary/30 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                }`}
              >
                <span className="block font-heading text-sm font-bold">{p.label}</span>
                <span className="block font-mono text-[10px] text-gray-400">{p.id}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="mt-8">
            <APDMEngineBar />
            <p className="mt-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
              Different Work. Different Domains.{" "}
              <span className="font-semibold text-primary">One APDM Engine.</span>
            </p>
          </div>
        </ScrollReveal>

        <div
          className="mt-8 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch] md:overflow-visible"
          aria-label="Domain workflows"
        >
          <div className="flex snap-x snap-mandatory gap-3 md:grid md:grid-cols-4 md:snap-none md:gap-3">
            {DOMAIN_KEYS.map((key) => {
              const domainWorkflow = pattern.domains[key];
              return (
                <div
                  key={`${selectedPattern}-${key}`}
                  className="w-[min(85vw,280px)] shrink-0 snap-center md:w-auto md:min-w-0"
                >
                  <DomainWorkflowPanel
                    domainKey={key}
                    workflowId={domainWorkflow.workflowId}
                    steps={domainWorkflow.steps}
                    statuses={
                      statusesByDomain[key] ??
                      domainWorkflow.steps.map(() => "pending" as const)
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {pattern.label} workflows across all four domains executing in parallel.
        </p>
      </div>
    </section>
  );
}
