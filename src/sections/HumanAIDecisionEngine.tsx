import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, User, Users } from "lucide-react";
import { DECISION_BRANCHES } from "../data/industryWorkflows";
import { ScrollReveal } from "../components/ScrollReveal";

const branchIcons = { human: User, "ai-agent": Bot, hybrid: Users };

export function HumanAIDecisionEngine() {
  const [activeBranch, setActiveBranch] = useState<string | null>(null);

  const handleKeyDown = (id: string, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveBranch((prev) => (prev === id ? null : id));
    }
  };

  return (
    <section
      id="decision-engine"
      className="section-padding"
      aria-labelledby="decision-engine-heading"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Decision Engine
          </p>
          <h2
            id="decision-engine-heading"
            className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl"
          >
            Who Should Do the Work?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600 dark:text-gray-300">
            APDM determines whether work is best performed by a human, an AI agent, or a hybrid
            approach — based on the nature of the task.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12">
            {/* Task node */}
            <div className="flex flex-col items-center">
              <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 px-8 py-4 font-heading text-lg font-bold text-primary dark:border-primary/40 dark:bg-primary/10">
                TASK
              </div>
              <div className="my-4 h-8 w-0.5 bg-gradient-to-b from-primary to-accent" aria-hidden="true" />
              <p className="mb-6 font-heading text-sm font-semibold text-gray-500 dark:text-gray-400">
                Who should execute?
              </p>
            </div>

            {/* Branches */}
            <div className="grid gap-4 md:grid-cols-3">
              {DECISION_BRANCHES.map((branch) => {
                const Icon = branchIcons[branch.id as keyof typeof branchIcons];
                const isActive = activeBranch === branch.id;

                return (
                  <button
                    key={branch.id}
                    onClick={() => setActiveBranch(isActive ? null : branch.id)}
                    onKeyDown={(e) => handleKeyDown(branch.id, e)}
                    onMouseEnter={() => setActiveBranch(branch.id)}
                    onMouseLeave={() => setActiveBranch(null)}
                    className={`group rounded-2xl border-2 p-6 text-left transition-all duration-300 focus:ring-2 focus:ring-primary/40 focus:outline-none ${
                      isActive
                        ? "border-primary bg-white shadow-lg dark:border-accent/50 dark:bg-gray-800"
                        : "border-gray-200 bg-white/60 hover:border-primary/30 dark:border-gray-700 dark:bg-gray-800/60"
                    }`}
                    aria-expanded={isActive}
                    aria-controls={`branch-detail-${branch.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                          branch.id === "human"
                            ? "bg-primary/10 text-primary"
                            : branch.id === "ai-agent"
                              ? "bg-accent/20 text-primary"
                              : "bg-gradient-to-br from-primary/10 to-accent/20 text-primary"
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-secondary">{branch.label}</h3>
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          id={`branch-detail-${branch.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 text-sm font-semibold text-primary">Best for:</p>
                          <ul className="mt-2 space-y-1.5">
                            {branch.bestFor.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                              >
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
