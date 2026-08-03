import { useState } from "react";
import { motion } from "framer-motion";
import { ENTERPRISE_TIMELINE } from "../data/industryWorkflows";
import { ScrollReveal } from "../components/ScrollReveal";

export function EnterpriseWorkTimeline() {
  const [activeIndex, setActiveIndex] = useState(ENTERPRISE_TIMELINE.length - 1);

  return (
    <section
      id="enterprise-timeline"
      className="section-padding bg-surface"
      aria-labelledby="enterprise-timeline-heading"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Evolution
          </p>
          <h2
            id="enterprise-timeline-heading"
            className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl"
          >
            Every Era Had an Operating Layer
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-gray-600 dark:text-gray-300">
            As enterprises adopt AI, a new orchestration layer is emerging—one that coordinates
            people, agents, workflows, governance, and execution.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          {/* Desktop horizontal timeline */}
          <div className="mt-12 hidden md:block">
            <div className="relative flex items-start justify-between">
              <div className="absolute top-6 right-0 left-0 h-0.5 bg-gray-200 dark:bg-gray-700" />
              {ENTERPRISE_TIMELINE.map((era, i) => {
                const isActive = activeIndex === i;
                const isHighlight = "highlight" in era && era.highlight;

                return (
                  <button
                    key={era.id}
                    onClick={() => setActiveIndex(i)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className="relative z-10 flex flex-1 flex-col items-center px-2 focus:ring-2 focus:ring-primary/40 focus:outline-none"
                    aria-pressed={isActive}
                  >
                    <motion.div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-heading text-xs font-bold transition-colors ${
                        isHighlight
                          ? "border-accent bg-accent text-primary"
                          : isActive
                            ? "border-primary bg-primary text-white"
                            : "border-gray-300 bg-white text-gray-500 dark:border-gray-600 dark:bg-gray-800"
                      }`}
                      animate={isHighlight && isActive ? { scale: [1, 1.08, 1] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {i + 1}
                    </motion.div>
                    <p
                      className={`mt-3 text-center font-heading text-sm font-bold ${
                        isHighlight ? "text-primary" : "text-secondary"
                      }`}
                    >
                      {era.label}
                    </p>
                    {isHighlight && (
                      <span className="mt-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        goAI
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-8 max-w-lg rounded-2xl border border-primary/15 bg-white p-6 text-center dark:border-primary/25 dark:bg-gray-800"
            >
              <p className="font-heading text-lg font-bold text-primary">
                {ENTERPRISE_TIMELINE[activeIndex].label}
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                {ENTERPRISE_TIMELINE[activeIndex].description}
              </p>
            </motion.div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="mt-10 space-y-4 md:hidden">
            {ENTERPRISE_TIMELINE.map((era, i) => {
              const isHighlight = "highlight" in era && era.highlight;

              return (
                <button
                  key={era.id}
                  onClick={() => setActiveIndex(i)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition focus:ring-2 focus:ring-primary/40 focus:outline-none ${
                    isHighlight
                      ? "border-accent/40 bg-accent/5 dark:bg-accent/10"
                      : activeIndex === i
                        ? "border-primary/30 bg-white dark:border-primary/40 dark:bg-gray-800"
                        : "border-gray-200 bg-white/60 dark:border-gray-700 dark:bg-gray-800/60"
                  }`}
                  aria-pressed={activeIndex === i}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold ${
                      isHighlight
                        ? "bg-accent text-primary"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-heading font-bold text-secondary">
                      {era.label}
                      {isHighlight && (
                        <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                          goAI
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                      {era.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
