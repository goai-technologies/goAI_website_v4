import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  ChevronRight,
  Network,
  Settings,
  User,
} from "lucide-react";
import { ORCHESTRATION_FLOW } from "../../data/homepageV2";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const iconMap = {
  user: User,
  settings: Settings,
  bot: Bot,
  network: Network,
  chart: BarChart3,
} as const;

const nodeStyles: Record<string, string> = {
  engineer:
    "border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-400",
  apdm:
    "border-primary/30 bg-primary/10 text-primary dark:border-primary/40 dark:bg-primary/15",
  agents:
    "border-blue-400/25 bg-blue-400/10 text-blue-600 dark:border-blue-300/25 dark:bg-blue-300/10 dark:text-blue-300",
  graph:
    "border-accent/30 bg-accent/10 text-primary dark:border-accent/35 dark:bg-accent/10 dark:text-accent",
  report:
    "border-green-500/25 bg-green-500/10 text-green-600 dark:border-green-400/25 dark:bg-green-400/10 dark:text-green-400",
};

function Connector({ index, reducedMotion }: { index: number; reducedMotion: boolean }) {
  return (
    <motion.div
      className="flex shrink-0 items-center justify-center px-1 pb-5 sm:px-2"
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.18 + index * 0.15 }}
      aria-hidden="true"
    >
      <div className="relative flex w-6 items-center sm:w-9">
        <div
          className={`h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent ${
            reducedMotion ? "" : "animate-orchestration-flow"
          }`}
        />
        <ChevronRight className="absolute -right-2 text-primary" size={16} />
      </div>
    </motion.div>
  );
}

export function OrchestrationFlow() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="mt-16 w-full max-w-4xl">
      <div
        className="flex flex-wrap items-center justify-center gap-y-4 sm:flex-nowrap"
        role="img"
        aria-label="Orchestration flow: Engineer → APDM → 50+ Agents → Execution Graph → AI Value Report"
      >
        {ORCHESTRATION_FLOW.map((node, i) => {
          const Icon = iconMap[node.icon];
          return (
            <div key={node.id} className="flex items-center">
              <motion.div
                className="flex flex-col items-center gap-2"
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.15 }}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border sm:h-14 sm:w-14 ${nodeStyles[node.id]}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <span className="text-[10px] font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  {node.label}
                </span>
              </motion.div>
              {i < ORCHESTRATION_FLOW.length - 1 && (
                <Connector index={i} reducedMotion={reducedMotion} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
