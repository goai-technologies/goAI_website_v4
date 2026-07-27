import { RotateCcw } from "lucide-react";
import { useMemo } from "react";
import { APDM_EXECUTION_STAGES } from "../data/industryWorkflows";
import { useInViewPause } from "../hooks/useInViewPause";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useWorkflowAnimation } from "../hooks/useWorkflowAnimation";
import { ScrollReveal } from "../components/ScrollReveal";
import {
  ProcessingStatus,
  StageIndicator,
  WorkflowToken,
} from "../components/workflow/WorkflowVisuals";

export function WatchAPDMExecute() {
  const reducedMotion = useReducedMotion();
  const { ref, isInView } = useInViewPause<HTMLElement>(0.2);

  const stages = useMemo(
    () => APDM_EXECUTION_STAGES.map((s) => ({ id: s.id, messages: [...s.messages] })),
    [],
  );

  const { stageIndex, statuses, isComplete, dotCount, currentMessage, replay } =
    useWorkflowAnimation({
      stages,
      enabled: isInView,
      reducedMotion,
      stageDuration: 3000,
      messageInterval: 750,
      pauseAfterComplete: 2800,
    });

  return (
    <section
      id="watch-apdm"
      ref={ref}
      className="section-padding bg-surface"
      aria-labelledby="watch-apdm-heading"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Live Orchestration
          </p>
          <h2
            id="watch-apdm-heading"
            className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl"
          >
            Watch APDM Execute
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600 dark:text-gray-300">
            See how work moves from an incoming request to a governed business outcome.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative mt-12 rounded-3xl border border-primary/10 bg-white p-6 shadow-sm md:p-10 dark:border-primary/20 dark:bg-gray-800">
            {/* Desktop horizontal pipeline */}
            <div className="relative hidden lg:block">
              <div className="relative flex items-start justify-between px-4">
                <div className="absolute top-[18px] right-[5%] left-[5%] h-0.5 bg-gray-200 dark:bg-gray-700" />
                {stages.map((stage, i) => (
                  <div key={stage.id} className="relative z-10 flex-1">
                    <StageIndicator label={stage.id} status={statuses[i]} />
                  </div>
                ))}
                {!isComplete && !reducedMotion && (
                  <WorkflowToken
                    stageIndex={stageIndex}
                    totalStages={stages.length}
                    isHorizontal
                  />
                )}
              </div>
            </div>

            {/* Mobile vertical pipeline */}
            <div className="relative flex flex-col items-center gap-4 lg:hidden">
              <div className="absolute top-4 bottom-4 left-[18px] w-0.5 bg-gray-200 dark:bg-gray-700" />
              {stages.map((stage, i) => (
                <div key={stage.id} className="relative z-10 flex w-full items-center gap-4 pl-1">
                  <StageIndicator label={stage.id} status={statuses[i]} isHorizontal={false} />
                </div>
              ))}
            </div>

            {/* Execute stage parallel indicators */}
            {statuses[2] === "active" && !reducedMotion && (
              <div className="mt-6 flex justify-center gap-3" aria-hidden="true">
                {[0, 1, 2].map((n) => (
                  <span
                    key={n}
                    className="h-1.5 w-8 animate-pulse rounded-full bg-accent/60"
                    style={{ animationDelay: `${n * 200}ms` }}
                  />
                ))}
              </div>
            )}

            <div className="mt-8">
              <ProcessingStatus
                message={currentMessage}
                dotCount={dotCount}
                isComplete={isComplete}
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                onClick={replay}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 transition hover:bg-gray-100 hover:text-primary focus:ring-2 focus:ring-primary/30 focus:outline-none dark:hover:bg-gray-700 dark:hover:text-accent"
                aria-label="Replay APDM execution animation"
              >
                <RotateCcw size={14} />
                Replay
              </button>
            </div>

            <p className="sr-only">
              APDM workflow animation showing stages: Plan, Orchestrate, Execute, Review, Govern,
              Deploy. Current stage: {stages[stageIndex]?.id ?? "complete"}.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
