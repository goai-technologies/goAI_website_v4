import { Check } from "lucide-react";
import { motion } from "framer-motion";
import type { StageStatus } from "../../hooks/useWorkflowAnimation";

interface StageIndicatorProps {
  label: string;
  status: StageStatus;
  isHorizontal?: boolean;
  compact?: boolean;
}

export function StageIndicator({
  label,
  status,
  isHorizontal = true,
  compact = false,
}: StageIndicatorProps) {
  const isActive = status === "active";
  const isComplete = status === "complete";

  return (
    <div
      className={`flex items-center gap-2 ${isHorizontal ? "flex-col" : "flex-row"}`}
      aria-current={isActive ? "step" : undefined}
    >
      <div
        className={`relative flex items-center justify-center rounded-full transition-all duration-500 ${
          compact ? "h-7 w-7" : "h-9 w-9"
        } ${
          isComplete
            ? "bg-primary text-white"
            : isActive
              ? "animate-orchestration-pulse bg-accent text-primary"
              : "border-2 border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800"
        }`}
      >
        {isComplete ? (
          <Check size={compact ? 14 : 16} strokeWidth={3} />
        ) : isActive ? (
          <span className={`rounded-full bg-primary ${compact ? "h-2.5 w-2.5" : "h-3 w-3"}`} />
        ) : (
          <span className={`rounded-full bg-gray-300 dark:bg-gray-600 ${compact ? "h-2 w-2" : "h-2.5 w-2.5"}`} />
        )}
      </div>
      <span
        className={`font-heading text-center font-bold tracking-wide transition-colors ${
          compact ? "text-[10px] md:text-xs" : "text-xs md:text-sm"
        } ${
          isComplete
            ? "text-primary"
            : isActive
              ? "text-accent dark:text-accent"
              : "text-gray-400 dark:text-gray-500"
        }`}
      >
        {isComplete && "✓ "}
        {label}
      </span>
    </div>
  );
}

interface WorkflowTokenProps {
  stageIndex: number;
  totalStages: number;
  isHorizontal?: boolean;
}

export function WorkflowToken({ stageIndex, totalStages, isHorizontal = true }: WorkflowTokenProps) {
  const position = totalStages > 1 ? (stageIndex / (totalStages - 1)) * 100 : 0;

  return (
    <motion.div
      className="pointer-events-none absolute z-20 h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_4px_rgba(247,209,7,0.45)]"
      style={
        isHorizontal
          ? { left: `${position}%`, top: "50%", transform: "translate(-50%, -50%)" }
          : { top: `${position}%`, left: "50%", transform: "translate(-50%, -50%)" }
      }
      layout
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      aria-hidden="true"
    />
  );
}

interface ProcessingStatusProps {
  message: string;
  dotCount: number;
  isComplete: boolean;
  completeMessage?: string;
}

export function ProcessingStatus({
  message,
  dotCount,
  isComplete,
  completeMessage = "Delivered Successfully",
}: ProcessingStatusProps) {
  const dots = ".".repeat(dotCount);

  return (
    <div
      className="min-h-[3.5rem] rounded-xl border border-primary/15 bg-white/80 px-5 py-4 backdrop-blur-sm dark:border-primary/25 dark:bg-gray-800/80"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {isComplete ? (
        <p className="flex items-center gap-2 font-heading text-sm font-semibold text-primary md:text-base">
          <Check size={18} className="text-accent" />
          {completeMessage}
        </p>
      ) : (
        <>
          <p className="font-heading text-sm font-medium text-secondary md:text-base">{message}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Processing{dots}
          </p>
        </>
      )}
    </div>
  );
}

interface APDMEngineBarProps {
  compact?: boolean;
}

export function APDMEngineBar({ compact = false }: APDMEngineBarProps) {
  const stages = ["PLAN", "ORCHESTRATE", "EXECUTE", "REVIEW", "GOVERN", "DEPLOY"];

  return (
    <div
      className={`rounded-xl border border-primary/10 bg-primary/5 px-4 py-3 dark:border-primary/20 dark:bg-primary/10 ${
        compact ? "text-[10px]" : "text-xs"
      }`}
      aria-label="Common APDM orchestration engine"
    >
      <p className="mb-2 text-center font-heading font-semibold tracking-wide text-primary uppercase">
        APDM Engine
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {stages.map((stage, i) => (
          <span key={stage} className="flex items-center gap-1">
            <span className="font-heading font-bold text-primary/80">{stage}</span>
            {i < stages.length - 1 && (
              <span className="text-accent" aria-hidden="true">
                →
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
