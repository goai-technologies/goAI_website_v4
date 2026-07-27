import { useCallback, useEffect, useRef, useState } from "react";

export type StageStatus = "pending" | "active" | "complete";

export interface WorkflowStageConfig {
  id: string;
  messages: string[];
}

interface UseWorkflowAnimationOptions {
  stages: WorkflowStageConfig[];
  enabled?: boolean;
  reducedMotion?: boolean;
  stageDuration?: number;
  messageInterval?: number;
  pauseAfterComplete?: number;
}

export function useWorkflowAnimation({
  stages,
  enabled = true,
  reducedMotion = false,
  stageDuration = 2800,
  messageInterval = 700,
  pauseAfterComplete = 2500,
}: UseWorkflowAnimationOptions) {
  const [stageIndex, setStageIndex] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [statuses, setStatuses] = useState<StageStatus[]>(() =>
    stages.map((_, i) => (i === 0 ? "active" : "pending")),
  );
  const [isComplete, setIsComplete] = useState(false);
  const [dotCount, setDotCount] = useState(1);
  const [runId, setRunId] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const reset = useCallback(() => {
    clearTimers();
    setStageIndex(0);
    setMessageIndex(0);
    setStatuses(stages.map((_, i) => (i === 0 ? "active" : "pending")));
    setIsComplete(false);
    setDotCount(1);
    setRunId((n) => n + 1);
  }, [clearTimers, stages]);

  const replay = useCallback(() => reset(), [reset]);

  useEffect(() => {
    if (!enabled) {
      clearTimers();
      return;
    }

    clearTimers();

    if (reducedMotion) {
      setStatuses(stages.map(() => "complete"));
      setIsComplete(true);
      setStageIndex(stages.length - 1);
      return;
    }

    let cancelled = false;
    let currentMessage = 0;
    let dots = 1;

    const updateStatuses = (active: number, completeUpTo: number) => {
      setStatuses(
        stages.map((_, i) => {
          if (i <= completeUpTo) return "complete";
          if (i === active) return "active";
          return "pending";
        }),
      );
    };

    const dotInterval = setInterval(() => {
      if (cancelled) return;
      dots = (dots % 3) + 1;
      setDotCount(dots);
    }, 400);
    timersRef.current.push(dotInterval as unknown as ReturnType<typeof setTimeout>);

    const runStage = (idx: number) => {
      if (cancelled) return;

      currentMessage = 0;
      setStageIndex(idx);
      setMessageIndex(0);
      updateStatuses(idx, idx - 1);

      const stage = stages[idx];
      const msgs = stage.messages;

      const advanceMessage = () => {
        if (cancelled) return;
        currentMessage++;
        if (currentMessage < msgs.length) {
          setMessageIndex(currentMessage);
          schedule(advanceMessage, messageInterval);
        }
      };

      schedule(advanceMessage, messageInterval);

      schedule(() => {
        if (cancelled) return;
        updateStatuses(idx, idx);

        if (idx < stages.length - 1) {
          schedule(() => runStage(idx + 1), 400);
        } else {
          setIsComplete(true);
          schedule(() => {
            if (!cancelled) reset();
          }, pauseAfterComplete);
        }
      }, stageDuration);
    };

    runStage(0);

    return () => {
      cancelled = true;
      clearTimers();
    };
  }, [
    enabled,
    reducedMotion,
    stages,
    stageDuration,
    messageInterval,
    pauseAfterComplete,
    clearTimers,
    schedule,
    reset,
    runId,
  ]);

  const currentMessage =
    stages[stageIndex]?.messages[messageIndex] ?? stages[stageIndex]?.messages[0] ?? "";

  return {
    stageIndex,
    messageIndex,
    statuses,
    isComplete,
    dotCount,
    currentMessage,
    replay,
  };
}
