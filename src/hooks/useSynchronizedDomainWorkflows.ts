import { useEffect, useRef, useState } from "react";

export type StageStatus = "pending" | "active" | "complete";

const DEFAULT_HOLD_COMPLETED_MS = 1750;
const DEFAULT_GAP_BEFORE_RESTART_MS = 650;

function buildStatuses(steps: string[], elapsed: number, totalDuration: number): StageStatus[] {
  if (steps.length === 0) return [];
  const stepDuration = totalDuration / steps.length;
  return steps.map((_, i) => {
    const stepEnd = (i + 1) * stepDuration;
    const stepStart = i * stepDuration;
    if (elapsed >= stepEnd) return "complete";
    if (elapsed >= stepStart) return "active";
    return "pending";
  });
}

function buildPendingStatuses(domainSteps: Record<string, string[]>): Record<string, StageStatus[]> {
  return Object.fromEntries(
    Object.entries(domainSteps).map(([d, steps]) => [d, steps.map(() => "pending" as StageStatus)]),
  );
}

interface UseSynchronizedDomainWorkflowsOptions {
  domainSteps: Record<string, string[]>;
  enabled?: boolean;
  reducedMotion?: boolean;
  totalDuration?: number;
  runKey: string;
  loop?: boolean;
  holdCompletedMs?: number;
  gapBeforeRestartMs?: number;
}

export function useSynchronizedDomainWorkflows({
  domainSteps,
  enabled = true,
  reducedMotion = false,
  totalDuration = 6000,
  runKey,
  loop = false,
  holdCompletedMs = DEFAULT_HOLD_COMPLETED_MS,
  gapBeforeRestartMs = DEFAULT_GAP_BEFORE_RESTART_MS,
}: UseSynchronizedDomainWorkflowsOptions) {
  const [statusesByDomain, setStatusesByDomain] = useState<Record<string, StageStatus[]>>({});
  const [cycleKey, setCycleKey] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const mountedRef = useRef(true);
  const prevEnabledRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setCycleKey(0);
  }, [runKey]);

  useEffect(() => {
    if (enabled && !prevEnabledRef.current) {
      setCycleKey(0);
    }
    prevEnabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (!mountedRef.current) return;
        fn();
      }, ms);
      timersRef.current.push(id);
    };

    clearTimers();

    const domains = Object.keys(domainSteps);
    if (!enabled || domains.length === 0) {
      if (domains.length > 0) {
        setStatusesByDomain(buildPendingStatuses(domainSteps));
      }
      return clearTimers;
    }

    const buildAll = (elapsed: number) =>
      Object.fromEntries(
        domains.map((d) => [d, buildStatuses(domainSteps[d], elapsed, totalDuration)]),
      );

    if (reducedMotion) {
      setStatusesByDomain(
        Object.fromEntries(
          domains.map((d) => [d, domainSteps[d].map(() => "complete" as StageStatus)]),
        ),
      );
      return clearTimers;
    }

    const transitionTimes = new Set<number>([0]);
    for (const d of domains) {
      const count = domainSteps[d].length;
      const stepDuration = totalDuration / count;
      for (let i = 0; i <= count; i++) {
        transitionTimes.add(Math.min(i * stepDuration, totalDuration));
      }
    }

    const sorted = [...transitionTimes].sort((a, b) => a - b);

    for (const t of sorted) {
      schedule(() => {
        setStatusesByDomain(buildAll(t >= totalDuration ? totalDuration : t + 1));
      }, t);
    }

    setStatusesByDomain(buildAll(0));

    if (loop) {
      const holdEnd = totalDuration + holdCompletedMs;
      const restartAt = holdEnd + gapBeforeRestartMs;

      schedule(() => {
        setStatusesByDomain(buildPendingStatuses(domainSteps));
      }, holdEnd);

      schedule(() => {
        setCycleKey((k) => k + 1);
      }, restartAt);
    }

    return clearTimers;
  }, [
    domainSteps,
    enabled,
    reducedMotion,
    totalDuration,
    runKey,
    cycleKey,
    loop,
    holdCompletedMs,
    gapBeforeRestartMs,
  ]);

  return { statusesByDomain, cycleKey };
}
