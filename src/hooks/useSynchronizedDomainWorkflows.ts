import { useEffect, useRef, useState } from "react";

export type StageStatus = "pending" | "active" | "complete";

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

interface UseSynchronizedDomainWorkflowsOptions {
  domainSteps: Record<string, string[]>;
  enabled?: boolean;
  reducedMotion?: boolean;
  totalDuration?: number;
  runKey: string;
}

export function useSynchronizedDomainWorkflows({
  domainSteps,
  enabled = true,
  reducedMotion = false,
  totalDuration = 6000,
  runKey,
}: UseSynchronizedDomainWorkflowsOptions) {
  const [statusesByDomain, setStatusesByDomain] = useState<Record<string, StageStatus[]>>({});
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };

    clearTimers();

    const domains = Object.keys(domainSteps);
    if (!enabled || domains.length === 0) {
      return clearTimers;
    }

    const buildAll = (elapsed: number) =>
      Object.fromEntries(
        domains.map((d) => [d, buildStatuses(domainSteps[d], elapsed, totalDuration)]),
      );

    if (reducedMotion) {
      setStatusesByDomain(
        Object.fromEntries(domains.map((d) => [d, domainSteps[d].map(() => "complete" as StageStatus)])),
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
      const timer = setTimeout(() => {
        setStatusesByDomain(buildAll(t >= totalDuration ? totalDuration : t + 1));
      }, t);
      timersRef.current.push(timer);
    }

    setStatusesByDomain(buildAll(0));

    return clearTimers;
  }, [domainSteps, enabled, reducedMotion, totalDuration, runKey]);

  return { statusesByDomain };
}
