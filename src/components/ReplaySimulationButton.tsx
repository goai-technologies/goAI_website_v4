import { motion, useReducedMotion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type ReplayButtonState = "idle" | "resetting" | "orchestrating";

interface ReplaySimulationButtonProps {
  onReplay: () => void;
}

const STATE_LABELS: Record<ReplayButtonState, string> = {
  idle: "Replay Simulation",
  resetting: "Resetting...",
  orchestrating: "Orchestrating",
};

export function ReplaySimulationButton({ onReplay }: ReplaySimulationButtonProps) {
  const [state, setState] = useState<ReplayButtonState>("idle");
  const [clickSpin, setClickSpin] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const handleClick = useCallback(() => {
    clearTimers();
    setClickSpin((n) => n + 1);
    setState("resetting");
    onReplay();

    schedule(() => setState("orchestrating"), prefersReducedMotion ? 80 : 180);
    schedule(() => setState("idle"), prefersReducedMotion ? 200 : 700);
  }, [clearTimers, onReplay, schedule, prefersReducedMotion]);

  const label = STATE_LABELS[state];
  const showPlayIcon = state === "orchestrating";

  const hoverRotate = isHovered && state === "idle" && !prefersReducedMotion ? 180 : 0;
  const clickRotate = clickSpin * 360;

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Replay cross-domain workflow simulation"
      className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/80 px-3.5 py-2 text-xs font-semibold text-primary shadow-sm backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:shadow-[0_4px_14px_rgba(54,95,154,0.12),0_0_0_1px_rgba(247,209,7,0.12)] focus:ring-2 focus:ring-primary/35 focus:ring-offset-2 focus:outline-none dark:border-primary/35 dark:bg-gray-800/80 dark:hover:border-accent/50 dark:hover:shadow-[0_4px_14px_rgba(247,209,7,0.1)]"
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
    >
      <motion.span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-accent/15"
        animate={{ rotate: prefersReducedMotion ? 0 : hoverRotate + clickRotate }}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.4, ease: "easeInOut" }}
      >
        {showPlayIcon ? (
          <Play size={14} fill="currentColor" aria-hidden="true" />
        ) : (
          <RotateCcw size={14} aria-hidden="true" />
        )}
      </motion.span>
      <span className="whitespace-nowrap">{label}</span>
    </motion.button>
  );
}
