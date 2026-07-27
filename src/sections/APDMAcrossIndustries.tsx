import { useCallback, useMemo, useState } from "react";
import {
  DOMAIN_LABELS,
  INDUSTRY_PATTERNS,
  type DomainKey,
} from "../data/industryWorkflows";
import { useInViewPause } from "../hooks/useInViewPause";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useWorkflowAnimation } from "../hooks/useWorkflowAnimation";
import { ScrollReveal } from "../components/ScrollReveal";
import { APDMEngineBar, StageIndicator } from "../components/workflow/WorkflowVisuals";

function DomainWorkflowAnimator({
  steps,
  enabled,
}: {
  steps: string[];
  enabled: boolean;
}) {
  const reducedMotion = useReducedMotion();

  const stages = useMemo(
    () => steps.map((step) => ({ id: step, messages: [`Processing ${step}...`] })),
    [steps],
  );

  const { stageIndex, statuses, isComplete } = useWorkflowAnimation({
    stages,
    enabled,
    reducedMotion,
    stageDuration: 1400,
    messageInterval: 600,
    pauseAfterComplete: 1800,
  });

  return (
    <div className="mt-4" role="list" aria-label="Workflow steps">
      <div className="flex flex-col gap-3">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-3" role="listitem">
            <StageIndicator
              label={step}
              status={statuses[i]}
              isHorizontal={false}
              compact
            />
            {statuses[i] === "active" && !isComplete && (
              <span className="text-xs text-gray-400 animate-pulse">Processing...</span>
            )}
          </div>
        ))}
      </div>
      <p className="sr-only">
        Workflow step {stageIndex + 1} of {steps.length}: {steps[stageIndex]}
      </p>
    </div>
  );
}

export function APDMAcrossIndustries() {
  const [selectedPattern, setSelectedPattern] = useState(INDUSTRY_PATTERNS[0].id);
  const [selectedDomain, setSelectedDomain] = useState<DomainKey>("softwareDelivery");
  const { ref, isInView } = useInViewPause<HTMLElement>(0.15);

  const pattern = INDUSTRY_PATTERNS.find((p) => p.id === selectedPattern) ?? INDUSTRY_PATTERNS[0];
  const workflow = pattern.domains[selectedDomain];
  const domainKeys = Object.keys(DOMAIN_LABELS) as DomainKey[];

  const handlePatternKey = useCallback((id: string, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedPattern(id);
    }
  }, []);

  const handleDomainKey = useCallback((key: DomainKey, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedDomain(key);
    }
  }, []);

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

        {/* Pattern selector */}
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
                className={`rounded-xl border px-3 py-2 text-left transition focus:ring-2 focus:ring-primary/40 focus:outline-none ${
                  selectedPattern === p.id
                    ? "border-primary bg-primary/10 text-primary dark:bg-primary/20"
                    : "border-gray-200 bg-white text-gray-600 hover:border-primary/30 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
                }`}
              >
                <span className="block font-heading text-xs font-bold">{p.label}</span>
                <span className="block font-mono text-[10px] text-gray-400">{p.id}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Common APDM engine */}
        <ScrollReveal delay={0.15}>
          <div className="mt-8">
            <APDMEngineBar />
            <p className="mt-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
              Different Work. Different Domains.{" "}
              <span className="font-semibold text-primary">One APDM Engine.</span>
            </p>
          </div>
        </ScrollReveal>

        {/* Desktop: 4-domain grid */}
        <div className="mt-8 hidden gap-4 lg:grid lg:grid-cols-4">
          {domainKeys.map((key) => {
            const domainWorkflow = pattern.domains[key];
            const isSelected = selectedDomain === key;

            return (
              <button
                key={key}
                onClick={() => setSelectedDomain(key)}
                onKeyDown={(e) => handleDomainKey(key, e)}
                className={`rounded-2xl border p-5 text-left transition focus:ring-2 focus:ring-primary/40 focus:outline-none ${
                  isSelected
                    ? "border-primary bg-white shadow-md dark:border-accent/40 dark:bg-gray-800"
                    : "border-gray-200 bg-white/60 hover:border-primary/20 dark:border-gray-700 dark:bg-gray-800/60"
                }`}
                aria-pressed={isSelected}
              >
                <h3 className="font-heading text-sm font-bold text-secondary">
                  {DOMAIN_LABELS[key]}
                </h3>
                <p className="mt-1 font-mono text-[10px] text-primary">{domainWorkflow.workflowId}</p>
                {isSelected && (
                  <DomainWorkflowAnimator
                    steps={domainWorkflow.steps}
                    enabled={isInView && isSelected}
                  />
                )}
                {!isSelected && (
                  <p className="mt-3 text-xs text-gray-400">
                    {domainWorkflow.steps.length} steps — click to view
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile: domain tabs + single workflow */}
        <div className="mt-8 lg:hidden">
          <div
            className="flex gap-1 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Domain selection"
          >
            {domainKeys.map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={selectedDomain === key}
                onClick={() => setSelectedDomain(key)}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition focus:ring-2 focus:ring-primary/40 focus:outline-none ${
                  selectedDomain === key
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                }`}
              >
                {DOMAIN_LABELS[key]}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-primary/15 bg-white p-5 dark:border-primary/25 dark:bg-gray-800">
            <h3 className="font-heading text-lg font-bold text-secondary">
              {DOMAIN_LABELS[selectedDomain]}
            </h3>
            <p className="mt-1 font-mono text-xs text-primary">{workflow.workflowId}</p>
            <DomainWorkflowAnimator
              steps={workflow.steps}
              enabled={isInView}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
